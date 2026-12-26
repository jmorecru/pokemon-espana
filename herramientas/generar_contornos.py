# Genera data/contornos.js: los dibujos de los mapas mudos, ya proyectados.
#
#   python herramientas/generar_contornos.py CARPETA
#
# CARPETA tiene que contener los dos ficheros de partida, que no se guardan en
# el repositorio porque solo hacen falta para esto:
#
#   provinces.json      https://cdn.jsdelivr.net/npm/es-atlas@0.6.0/es/provinces.json
#   countries-50m.json  https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json
#
# El juego no necesita esto para funcionar: solo hay que volver a pasarlo si se
# quiere cambiar un encuadre, el detalle del trazo o anadir una zona.
import json
import math
import sys
from pathlib import Path

ANCHO = 1000          # todos los mapas miden 1000 de ancho; el alto, el que salga
MARGEN = 30           # lo que se conserva por fuera del marco antes de recortar
SALIDA = Path(__file__).resolve().parent.parent / "data" / "contornos.js"


# --- Proyecciones ----------------------------------------------------------
def laea(lon0, lat0):
    """Azimutal equivalente de Lambert: respeta las superficies."""
    l0, f0 = math.radians(lon0), math.radians(lat0)

    def p(lon, lat):
        l, f = math.radians(lon) - l0, math.radians(lat)
        d = 1 + math.sin(f0) * math.sin(f) + math.cos(f0) * math.cos(f) * math.cos(l)
        k = math.sqrt(2 / max(d, 1e-4))
        return (k * math.cos(f) * math.sin(l),
                -k * (math.cos(f0) * math.sin(f) - math.sin(f0) * math.cos(f) * math.cos(l)))
    return p


def miller(lon, lat):
    """El mapamundi de siempre. Agranda el norte, y aqui conviene: Europa sale
    con tamano para acertarle con el dedo. Se corta por el estrecho de Bering,
    para que la punta de Rusia salga entera a la derecha."""
    if lon < -169:
        lon += 360
    return math.radians(lon), -1.25 * math.log(math.tan(math.pi / 4 + 0.4 * math.radians(lat)))


# --- TopoJSON --------------------------------------------------------------
def carga(ruta, objeto):
    d = json.loads(Path(ruta).read_text(encoding="utf-8"))
    (sx, sy), (tx, ty) = d["transform"]["scale"], d["transform"]["translate"]
    arcos = []
    for a in d["arcs"]:
        x = y = 0
        pts = []
        for dx, dy in a:
            x += dx
            y += dy
            pts.append((x * sx + tx, y * sy + ty))
        arcos.append(pts)
    formas = []
    for g in d["objects"][objeto]["geometries"]:
        if g["type"] == "Polygon":
            polis = [g["arcs"]]
        elif g["type"] == "MultiPolygon":
            polis = g["arcs"]
        else:
            continue
        formas.append([g.get("id"), g["properties"]["name"], polis])
    return arcos, formas


def simplifica(pts, tol):
    """Douglas-Peucker. Se aplica a los arcos, que son compartidos: asi dos
    vecinos se simplifican igual y no queda hueco entre ellos."""
    if len(pts) < 3:
        return pts
    guarda = {0, len(pts) - 1}
    pila = [(0, len(pts) - 1)]
    while pila:
        a, b = pila.pop()
        (ax, ay), (bx, by) = pts[a], pts[b]
        dx, dy = bx - ax, by - ay
        largo = math.hypot(dx, dy)
        peor, donde = tol, None
        for i in range(a + 1, b):
            px, py = pts[i][0] - ax, pts[i][1] - ay
            dist = abs(px * dy - py * dx) / largo if largo > 1e-9 else math.hypot(px, py)
            if dist > peor:
                peor, donde = dist, i
        if donde is not None:
            guarda.add(donde)
            pila += [(a, donde), (donde, b)]
    return [pts[i] for i in sorted(guarda)]


def anillo(indices, arcos):
    pts = []
    for i in indices:
        a = arcos[i] if i >= 0 else arcos[~i][::-1]
        pts += a[1:] if pts else a
    return pts


def area(p):
    return abs(sum(p[i - 1][0] * p[i][1] - p[i][0] * p[i - 1][1] for i in range(len(p)))) / 2


def recorta(pts, x0, y0, x1, y1):
    """Sutherland-Hodgman contra un rectangulo."""
    for eje, lim, signo in ((0, x0, 1), (0, x1, -1), (1, y0, 1), (1, y1, -1)):
        nuevo = []
        for i in range(len(pts)):
            a, b = pts[i - 1], pts[i]
            da, db = (a[eje] - lim) * signo, (b[eje] - lim) * signo
            if (da >= 0) != (db >= 0):
                t = da / (da - db)
                nuevo.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
            if db >= 0:
                nuevo.append(b)
        pts = nuevo
        if not pts:
            break
    return pts


def dibuja(arcos, formas, proy, marco, tol, minimo):
    """Devuelve [id, trazo, centro x, centro y, radio] de cada forma visible."""
    esquinas = [proy(*p) for p in marco]
    x0, x1 = min(p[0] for p in esquinas), max(p[0] for p in esquinas)
    y0, y1 = min(p[1] for p in esquinas), max(p[1] for p in esquinas)
    esc = ANCHO / (x1 - x0)
    alto = round((y1 - y0) * esc)
    simples = []
    for a in arcos:
        q = [proy(*p) for p in a]
        simples.append(simplifica([((x - x0) * esc, (y - y0) * esc) for x, y in q], tol))
    res = []
    for ident, _, polis in formas:
        anillos = []
        for poli in polis:
            for ind in poli:
                entero = anillo(ind, simples)
                # Una isla partida por el borde del mapamundi (San Lorenzo, en
                # Bering) saldria como una raya de lado a lado.
                xs = [p[0] for p in entero]
                if proy is miller and max(xs) - min(xs) > ANCHO * 0.6:
                    continue
                r = recorta(entero, -MARGEN, -MARGEN, ANCHO + MARGEN, alto + MARGEN)
                if len(r) > 2:
                    anillos.append((area(r), r))
        if not anillos:
            continue
        anillos.sort(key=lambda t: -t[0])
        trazo = ""
        for n, (ar, r) in enumerate(anillos):
            if n and ar < minimo:
                continue
            ent = [(round(x), round(y)) for x, y in r]
            trazo += "M%d %d" % ent[0]
            ax, ay = ent[0]
            for bx, by in ent[1:]:
                if (bx, by) != (ax, ay):
                    trazo += "l%d %d" % (bx - ax, by - ay)
                    ax, ay = bx, by
            trazo += "z"
        # Centro y tamano del trozo principal, visto dentro del marco.
        v = recorta(anillos[0][1], 0, 0, ANCHO, alto)
        if len(v) < 3:
            v = anillos[0][1]
        xs, ys = [p[0] for p in v], [p[1] for p in v]
        res.append([ident or "", trazo.replace(" -", "-"),
                    round((min(xs) + max(xs)) / 2), round((min(ys) + max(ys)) / 2),
                    round(math.hypot(max(xs) - min(xs), max(ys) - min(ys)) / 2)])
    return {"alto": alto, "formas": res}


def separa(formas, origen, destino, caja, arcos):
    """Pasa de una forma a otra los poligonos que caen dentro de una caja."""
    o = next(f for f in formas if f[0] == origen)
    d = next((f for f in formas if f[0] == destino), None)
    if d is None:
        d = [destino, destino, []]
        formas.append(d)
    lon0, lat0, lon1, lat1 = caja
    dentro = [p for p in o[2] if all(lon0 <= x <= lon1 and lat0 <= y <= lat1
                                     for x, y in anillo(p[0], arcos))]
    assert dentro, "no aparece " + destino + " dentro de " + origen
    o[2] = [p for p in o[2] if p not in dentro]
    d[2] = d[2] + dentro


def parte_por_paralelo(formas, origen, destino, lat, arcos):
    """Da a otra forma lo que queda al sur de un paralelo."""
    o = next(f for f in formas if f[0] == origen)
    d = next(f for f in formas if f[0] == destino)
    quedan = []
    for poli in o[2]:
        pts = anillo(poli[0], arcos)
        for trozo, lista in ((recorta(pts, -999, lat, 999, 999), quedan),
                             (recorta(pts, -999, -999, 999, lat), d[2])):
            if len(trozo) > 2:
                arcos.append(trozo + trozo[:1])
                lista.append([[len(arcos) - 1]])
    o[2] = quedan


def main():
    carpeta = Path(sys.argv[1])
    arcos, paises = carga(carpeta / "countries-50m.json", "countries")
    paises = [p for p in paises if p[0] != "010"]          # sin la Antartida
    # La Guayana Francesa va aparte: si no, al senalar Francia se iluminaria
    # un trozo de Sudamerica. Y Crimea, que la fuente dibuja segun quien la
    # controla, va con Ucrania, como en los libros de aqui.
    separa(paises, "250", "GUF", (-55, 2, -51, 6), arcos)
    separa(paises, "643", "804", (32, 44, 37, 46.5), arcos)

    # El Sahara Occidental, entero y aparte: la fuente le da a Marruecos la parte
    # que controla. Y Somalilandia, que no esta reconocida, va con Somalia.
    parte_por_paralelo(paises, "504", "732", 27.667, arcos)
    somalia = next(p for p in paises if p[0] == "706")
    norte = next(p for p in paises if p[1] == "Somaliland")
    somalia[2] = somalia[2] + norte[2]
    paises.remove(norte)

    mapas = {}
    zonas = {
        "europa": (laea(15, 52), [(-24, 65), (-10, 36), (24, 34.5), (43, 46), (27, 71.5)]),
        "africa": (laea(18, 2), [(-18, 15), (52, 11), (10, 38), (20, -35.5)]),
        "norteamerica": (laea(-92, 38), [(-150, 60), (-54, 47), (-80, 6.5), (-92, 74)]),
        "sudamerica": (laea(-60, -20), [(-82, -4), (-34, -7), (-70, -56), (-72, 13)]),
        "asia": (laea(88, 28), [(26, 38), (147, 43), (105, -11.5), (85, 60)]),
        "mundo": (miller, [(-168.9, 0), (190.5, 0), (0, 78), (0, -56)]),
    }
    for nombre, (proy, marco) in zonas.items():
        mapas[nombre] = dibuja(arcos, paises, proy, marco, 0.7, 5)

    # Espana: las Canarias van en un recuadro, desplazadas junto a la peninsula.
    esp = laea(-3.5, 40)

    def con_canarias(lon, lat):
        return esp(lon + 9.1, lat + 6.2) if lat < 30 and lon < -12 else esp(lon, lat)
    marco = [(-9.6, 43.9), (4.5, 40), (-3, 33.6), (-3, 44.0), (-9.6, 36)]
    ap, provincias = carga(carpeta / "provinces.json", "provinces")
    provincias = [p for p in provincias if p[0] != "54"]
    mapas["espana"] = dibuja(ap, provincias, con_canarias, marco, 0.7, 5)
    vecinos = [p for p in paises if p[0] in ("620", "250", "504", "020", "012")]
    mapas["espana"]["fondo"] = [f[1] for f in dibuja(arcos, vecinos, esp, marco, 0.7, 5)["formas"]]

    lineas = [
        "// GENERADO por herramientas/generar_contornos.py: no se toca a mano.",
        "//",
        "// Los dibujos de los mapas mudos. Cada forma es",
        "//   [codigo, trazo SVG, centro x, centro y, radio]",
        "// y el codigo es el del INE en las provincias y el ISO numerico en los",
        "// paises. Los nombres no estan aqui a proposito: van en data/mapas-mudos.js.",
        "//",
        "// Provincias: es-atlas, con datos del Instituto Geografico Nacional (CC BY 4.0).",
        "// Paises: world-atlas, con datos de Natural Earth (dominio publico).",
        "",
        "const CONTORNOS = {",
    ]
    for nombre, m in mapas.items():
        lineas.append('  "%s": { ancho:%d, alto:%d,' % (nombre, ANCHO, m["alto"]))
        if "fondo" in m:
            lineas.append('    fondo:' + json.dumps(m["fondo"], separators=(",", ":")) + ',')
        lineas.append("    formas:[")
        lineas.append(",\n".join("      " + json.dumps(f, separators=(",", ":")) for f in m["formas"]))
        lineas.append("    ] },")
    lineas[-1] = "    ] }"
    lineas.append("};")
    SALIDA.write_text("\n".join(lineas) + "\n", encoding="utf-8", newline="\n")
    for n, m in mapas.items():
        print(n, m["alto"], len(m["formas"]), sum(len(f[1]) for f in m["formas"]) // 1024, "KB")
    print(SALIDA.stat().st_size // 1024, "KB en total")


main()
