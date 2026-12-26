# Temas pendientes

Última revisión: **26 de diciembre de 2026**. Versión publicada: **8.8**.

> **Al desplegar, subir la versión.** Hay que tocar dos sitios y es adrede: `VERSION` y
> `VERSION_FECHA` en [js/version.js](js/version.js), que es lo que se ve en pantalla, y el
> `?v=...` de los `<script>` y del `<link>` de [index.html](index.html), que es lo que
> obliga al navegador a bajar los archivos otra vez. Sin esto no hay forma de saber si el
> móvil está viendo lo último o una copia en caché.

---

## 🎯 Lo siguiente: seguir cargando el temario

La mecánica está hecha y hay **tres temas** de 5º: Alemán, la casa y los muebles (93
preguntas); Alemán, los posesivos (50); y Science: Energy (71).

**Science va entera en inglés** —pregunta, opciones y explicación— porque la asignatura se
da así. Y **toda de test**: el usuario pidió que se parezca a las fichas que hacen en clase,
y escribir *gravitational* es más ortografía que ciencia. Hay preguntas con el formato de
sus fichas de transformaciones (*chemical → light*).

**Cuidado con las opciones malas en ciencias**: no pueden ser medio verdad. *Kinetic* y
*mechanical* nunca compiten (la cinética es mecánica, y en clase dan por buena *kinetic*);
con el Sol como fuente, *heat* no va de opción mala (sus apuntes dicen que el Sol da luz y
calor, y en las fichas lo esperado es *light*); y nada de un despertador sin luz o un coche
sin ruido.

**Las comprobaciones viven en `pruebas/`** desde que el scratchpad se vació dos veces y se
llevó el banco de pruebas. `pruebas/vocabulario.py` lleva transcritos los apuntes de cada
tema: al cargar uno nuevo hay que añadir los suyos. El usuario irá pasando el resto conforme
avance el curso, en fotos del libro o de la libreta.

**Segunda regla, aprendida al revisar:** las preguntas tienen que ser **del idioma, no de
la página**. En la primera tanda se colaron diez sobre los textos de Ben, Daniel y Anna
—quién tiene una alfombra de colores, dónde cuelga Daniel sus dibujos— que no repasan
alemán: son acordarse de tres párrafos de un libro que además no se tiene delante mientras
se juega. Se quitaron. Si un texto merece la pena, la forma correcta es preguntar por la
frase alemana, no por lo que le pasa al personaje.

**Preguntas de ortografía, y lo que no se puede examinar.** Hay diez de escribir que
apuntan a faltas concretas: dos vistas en el cuaderno (*Whonzimmer* con la h y la o
cambiadas, y la b/d de *Badezimmer*) y ocho de las trampas clásicas para un hispanohablante
con este vocabulario — el grupo *sch*, la *e* que el español mete delante de *s*+consonante,
las consonantes dobles, la *h* muda de *Stuhl* y el *Balkon* con k. Comprobado una por una
que la corrección las rechaza.

**La diéresis y la ß no se pueden examinar por escrito**, porque la corrección las acepta a
propósito para no castigar al teclado español. Se refuerzan solas con el aviso de *se
escribe...* que sale al acertar.

**La regla al escribir un tema de idiomas**, que costó aprender en el primero: no se puede
usar ni una palabra que no venga en los apuntes, **ni siquiera como opción equivocada**. Si
se cuela vocabulario sin estudiar, el juego deja de ser repaso. El usuario matizó después
que las palabras básicas —infinitivos, artículos, preposiciones— sí valen; lo que no se
puede es ampliar el vocabulario del tema, que aquí eran casa y muebles.

Con casi cien preguntas eso no se garantiza a ojo, así que hay un comprobador
(`pruebas/vocabulario.py`) que lleva transcritos los apuntes y avisa de
cualquier sustantivo alemán que no esté en ellas. Conviene rehacerlo con cada tema nuevo:
en alemán los sustantivos van siempre en mayúscula, y eso permite distinguirlos del español
de forma fiable.

- [ ] **Cargar los temas conforme avance el curso.** Van en la constante `BANCO_REPASO`
      de `data/repaso.js`, dentro de `"1"`, `"3"` o `"5"`. Justo encima hay un comentario con
      el formato y un ejemplo. Cada tema es una lista de preguntas igual que las del
      de las ciudades: tres opciones, la correcta la primera (el juego las baraja) y una
      explicación opcional que se muestra al fallar.

      El temario se puede pasar **en fotos** del libro o de la libreta: se leen y se
      convierten en preguntas. Conviene una página por foto, plana y sin reflejos, y que
      se vea el título o el número del tema.

Decisiones ya tomadas, por si hay que retomarlo:

- **Un solo tema por partida**, no varios mezclados: así se repasa un examen concreto.
- **Las 390 preguntas de geografía se quedan solo en modo clásico**, no aparecen como
  tema de repaso.
- **Un tema funciona con las preguntas que tenga.** Una partida necesita 15 (5 ciudades ×
  3 monumentos); si el tema tiene menos, la bolsa se baraja y se encadena. Comprobado con
  un tema de 4 preguntas: rellena los 15 huecos sin dejar ninguno vacío.
- **Los cursos sin temas salen deshabilitados** y el menú avisa, para que la opción no
  lleve a una pantalla vacía.

---

## 💡 Explicaciones al fallar

El mecanismo **ya está hecho**: al fallar, el juego dice cuál era la respuesta correcta y,
si la pregunta trae explicación, la muestra con una bombilla. Falta el texto.

- [ ] **Escribir la explicación de las 300 preguntas que aún no la tienen.** Van 90 de
      390 (23%): las 60 de Cádiz y Huelva más las 30 de Madrid. El campo es `exp` dentro
      de cada pregunta de `data/ciudades.js`, y es opcional: sin él el juego solo dice cuál
      era la correcta, que ya es bastante.

      El tono, ya fijado en las 90 escritas: **una sola frase**, en lenguaje de niño, que
      dé el dato y el porqué, y que enseñe algo que la pregunta no decía. Se escriben con
      sus acentos —las lee un niño— y sin comillas dobles, que romperían la cadena.

      Quedan por hacer, por ciudades: Bilbao, Sevilla, Barcelona, Girona, Granada,
      Valencia, Toledo, Santiago de Compostela, Salamanca y Londres, 30 cada una.

- [ ] **Decidir si la explicación se muestra también al acertar.** Ahora solo sale al
      fallar. Para un juego de repaso quizá interese reforzar también el acierto, pero la
      pantalla de acierto ya lleva la pista de la siguiente ciudad y puede quedar cargada.

---

## 🟡 Jugabilidad

- [ ] **Afinar el reloj después de jugarlo en familia.** Los números están calculados y
      medidos (ver abajo), pero lo que dirá si están bien es ver a los niños jugar. Todo
      está en la constante `TIEMPO` de `js/juego.js`: cambiar el coste de investigar o de
      viajar es tocar un número.

- [ ] **Comprobar en el iPhone que ya suena la música.** El arreglo está hecho y
      razonado (ver abajo), pero **no se puede verificar desde el ordenador**: hace falta
      abrirlo en el teléfono, darle al botón de música y ver si suena, con el interruptor
      lateral en silencio y sin él. Si sigue sin sonar, el siguiente sospechoso es el
      modo de bajo consumo, que en iOS también corta el audio de fondo.

---

## 🔵 Limpieza y calidad

- [ ] **Jugar sin conexión.** Ya se puede añadir a la pantalla de inicio con su icono y
      a pantalla completa (ver abajo), pero **sigue necesitando red para cargar**: falta el
      service worker. Con la música sintetizada, las imágenes en local y los sprites con
      recambio dibujado, el juego funcionaría entero sin cobertura.

      **Se ha dejado a propósito para más adelante.** Un service worker sirve los archivos
      desde su propia caché, y mientras el juego siga cambiando cada semana el riesgo es
      justo el que queremos evitar: que el móvil se quede con una versión vieja y no se
      note. Cuando el juego se asiente, se hace con una caché versionada que se limpia al
      cambiar `VERSION`.

- [ ] **Revisar las preguntas de Cádiz y Huelva en familia.** Las 60 se escribieron de una
      vez y, aunque están comprobadas, conviene que las lea alguien que conozca las dos
      ciudades: el primo Andrés y los abuelos son justo los expertos.

- [ ] **Llevar el arreglo del audio a PasaporteLector.** Tiene el mismo problema y por la
      misma razón: `js/ambient.js` usa un `AudioContext` pelado. El arreglo es el mismo
      que está aquí en `js/musica.js` y son unas veinte líneas. Está en otro repositorio,
      así que se hará cuando se diga.

---

## ❌ Descartado

- **Guardar la partida.** Se decidió no hacerlo: una partida dura una sesión y recargar
  empieza una nueva. No volver a proponerlo.
- **Volver a una ciudad ya resuelta.** La persecución va solo hacia delante.

---

## ✅ Ya arreglado y verificado

### Los mapas de 6º: provincias y países

Dos temas en los que se pincha en un mapa mudo. Lo que conviene saber:

- **Tocar y comprobar son dos pasos**, a propósito: fallar cuesta 3 horas y en el móvil es
  fácil darle al de al lado.
- **Mientras se pregunta se esconde el mapa de la ruta**, que lleva nombres de ciudades y
  chivaría la respuesta. Por lo mismo el dibujo no lleva ningún nombre dentro.
- **Los países diminutos y los territorios en disputa salen en gris** y no se preguntan
  (Luxemburgo, Kosovo, Sáhara Occidental, Israel y Palestina, Taiwán…). La lista está en
  `data/mapas-mudos.js`.
- Hay pruebas de todo en `pruebas/prueba.js`, incluida que cada sitio tenga su dibujo.

- [ ] **Probarlo con el dedo en un móvil de verdad**: comprobar que Guipúzcoa, Álava o
      Eslovenia se aciertan bien y que el mapa ampliado se arrastra.

### El archivo único, troceado

Eran 2706 líneas en un solo `index.html`. Ahora los datos van aparte del código:

| Archivo | Líneas |
| --- | --- |
| `data/ciudades.js` | 996 |
| `js/juego.js` | 915 |
| `styles.css` | 377 |
| `js/musica.js` | 237 |
| `data/repaso.js` | 57 |
| `data/pistas.js` | 54 |
| `data/pokemon.js` | 37 |
| `index.html` | 56 |

Se hizo **con un script**, no a mano, para que el contenido saliera byte a byte igual.
Comprobado después: los 85 símbolos de nivel superior siguen estando —ninguno perdido,
ninguno inventado—, el CSS es idéntico carácter a carácter, y las 54 comprobaciones del
banco de pruebas pasan.

Se cargan como **scripts clásicos**, no como módulos ES, a propósito: el navegador acepta
`<script src>` relativo desde `file://` pero **no** acepta módulos ni `fetch`. Así se
sigue pudiendo abrir el juego con doble clic, que es como se juega en casa. Verificado
lanzando el banco de pruebas por `file://`, no por servidor.

### Preguntas de escribir y de completar frases

Hasta ahora todo era tipo test. Para un idioma eso se queda corto: reconocer una palabra
entre tres es fácil, saber escribirla no. Hay un segundo tipo de pregunta, `tipo:"escribir"`,
con un campo de texto en vez de los tres botones. Sirve igual para completar frases, que es
justo el ejercicio 2b del libro de alemán.

**La corrección es indulgente con el teclado y estricta con la palabra.** En un teclado
español la ß no existe y la diéresis cuesta, así que se acepta *Kueche* o *Kuche* por
*Küche* y *gross* por *groß*, y da igual mayúsculas, tildes sueltas y espacios de más. Lo
que no se perdona es otra palabra u otro artículo. Al acertar, si lo escrito no coincidía
exactamente, el juego enseña la grafía buena.

No se puede cambiar el teclado del móvil desde la página: eso lo decide el sistema. El
campo lleva `lang` para que el corrector sepa en qué idioma va, y la letra es de 16 px
justos porque por debajo de eso iOS amplía la página al tocar el campo.

Hay una guarda en `checkAns` para que no pueda resolver una pregunta de escribir: sin ella,
`checkAns(undefined)` comparaba `undefined` con el `ans` inexistente y la daba por buena.

### El mapa

El juego era de geografía y no tenía mapa: todas las pistas hablan de direcciones y no
había dónde mirar. Ahora hay una silueta de la península en SVG, dibujada a mano sin
ninguna librería, con el norte marcado, la frontera con Portugal a trazos y las ciudades
en rojo (aquí), verde (visitada), amarillo (destino posible) o gris (las demás).

**Las ciudades se colocan por latitud y longitud reales**, pasadas por una única función de
proyección con corrección de achatamiento —sin ella España sale estirada a lo ancho—. Esa
es la decisión importante: **añadir una ciudad es escribir sus dos coordenadas**, no colocar
un punto a ojo, así que el mapa no se resiente al crecer.

Londres no cabe en el marco y sale en un recuadro aparte con una flecha, como en los mapas
de verdad. **Ese recuadro es también el hueco previsto para las Canarias**: están a unos
1.000 km al suroeste y tampoco caben. Baleares sí cabe sin tocar nada, porque Palma queda
dentro del rango de longitud que el marco ya necesita para Girona.

Se puede plegar con un botón, porque ocupa cerca de un tercio del alto de un móvil. **Falta
verlo en el teléfono** para decidir si el alto de 180 px está bien.

Comprobado: las 12 ciudades peninsulares caen dentro del lienzo, se dibuja un punto por
cada una, Bilbao sale al norte de Cádiz y Girona al este de Santiago, hay un solo punto de
"aquí", los destinos son tres contando el recuadro, y el plegado funciona.

### Las pistas: ni se repiten ni se aprenden

Había **2 pistas por ciudad** pero se pueden investigar **3 monumentos**, así que la
tercera repetía siempre: agotadas las disponibles, `getHintForCurrentCity()` volvía a
sortear entre todas. Detectado jugando.

Arreglado por los dos lados: el código **ya no repite nunca** —si alguna vez hubiera menos
pistas que monumentos, dice que no queda nada nuevo antes que repetir una— y se pasó de 2
pistas por ciudad a **6**, que son **72 en total**.

Se subió a seis y no a tres por un segundo motivo: con tres justas se veían las tres en
cada partida y se aprendían de memoria. Con seis, cada partida enseña tres al azar —
**20 combinaciones por ciudad**— y dejan de salir siempre las mismas.

Cada pista busca un ángulo distinto de las demás, para que la segunda y la tercera aporten
información nueva en vez de repetir la primera con otras palabras: dirección y monumento,
paisaje, lengua o comida, un detalle que se pueda ver, un dato de historia, y algo de
geografía o de vida cotidiana. El euskera y el campo llamado La Catedral en Bilbao, el
cauce desviado del Turia en Valencia, las cadenas de cautivos de Toledo, el Botafumeiro de
Santiago, la Constitución de 1812 en Cádiz, el tren de Riotinto en Huelva.

Comprobado con 100 partidas resolviendo los tres monumentos de cada ciudad: **400 ciudades
revisadas, ninguna pista repetida**. Y con 150 partidas más para medir la variedad: los 7
destinos observados llegaron a mostrar **sus 6 pistas distintas**. El validador exige que
cada ciudad tenga al menos tantas pistas distintas como monumentos se investigan.

### Se puede añadir al móvil como una app

`manifest.json` con nombre, colores y iconos, más las etiquetas que iOS necesita aparte:
no admite SVG en el `apple-touch-icon`, así que va un PNG de 180, y las versiones antiguas
de Safari ignoran el manifiesto y solo miran las `apple-*`. Con
`apple-mobile-web-app-capable` se abre a pantalla completa, sin barra de direcciones.

Los iconos (180, 192, 512 y un 512 *maskable* con más margen, que Android recorta en
círculo) se dibujan con un script a 8x y se reducen, para que los bordes salgan suaves.

### El sello de versión

La versión sale en la cabecera y en la pantalla de inicio, y vive en un solo sitio,
`js/version.js`. Sirve para lo de siempre: saber si el móvil está viendo lo último o una
copia en caché, que con el atajo de iOS es fácil que se quede pegada.

Los `<script>` y el `<link>` llevan `?v=` para forzar la recarga. Si el número de pantalla
no coincide con lo publicado, el caché está en el propio `index.html`.

### El audio en iPhone

No sonaba en el iPhone, y tampoco en PasaporteLector. Los dos usaban un `AudioContext`
pelado, sin ningún elemento `<audio>`, que es justo la configuración que **el interruptor
lateral del teléfono silencia**: iOS manda ese sonido por la vía del timbre en vez de por
la de la música.

El arreglo: al encender la música se pone a sonar en bucle un WAV mudo de 444 bytes en un
`<audio playsinline>`. Con un elemento de audio de verdad reproduciéndose, iOS cambia a la
vía de la música y la Web Audio se oye igual que un vídeo, con el interruptor en silencio o
sin él. Se para al apagar la música para no dejar la sesión abierta.

Dos arreglos más de iOS por el camino: el contexto se comprueba contra `"running"` en vez
de solo `"suspended"`, porque iOS tiene un estado propio `"interrupted"` en el que cae al
bloquear el teléfono; y al volver a la pestaña se reanuda, que si no la música moría en
silencio.

**Esto no se ha podido verificar**: hace falta un iPhone. Queda arriba como pendiente de
comprobar.

### Cuatro detalles de acabado

- **Favicon**: una Poké Ball en SVG con la bandera, incrustada en el HTML, sin fichero.
- **El zoom ya funciona**: fuera `maximum-scale` y `user-scalable`. Bloquearlo se hace para
  que el móvil no amplíe al tocar un campo de texto, y aquí no hay ni uno.
- **Los sprites tienen plan B**: si PokeAPI no responde, sale una Poké Ball dibujada en vez
  de un hueco roto justo donde va el Pokémon.
- **La Pokédex ya no miente**: rellenaba los huecos con Pokémon del catálogo que no se
  hubieran visto, así que siempre salían seis y parecía que faltaban seis concretos. Ahora
  hay tantos huecos como queden de verdad en la ruta: 13 al empezar, uno menos por captura.

### El modelo Carmen Sandiego

El juego dejó de ser "visita monumentos y contesta" para ser una persecución contra el
reloj. Son cuatro piezas que funcionan juntas:

**El reloj.** Se dispone de la semana entera, de lunes a domingo, parando a dormir: se
está despierto de 08:00 a 22:00 y el domingo la búsqueda acaba a las 20:00. Salen
**96 horas** exactas. Si se agotan, el legendario escapa y se pierde la partida.

**Lo que cuesta cada cosa** (constante `TIEMPO`):

| Acción | Coste |
| --- | --- |
| Investigar un monumento | 3 h |
| Viajar a otra ciudad | 8 h |
| Cruzar el mar a Londres | 12 h |
| Volver de una ciudad equivocada | lo mismo que costó ir |

**Solo 3 destinos** desde cada ciudad, como en Carmen Sandiego: el bueno y dos señuelos.
Nunca se ofrece una ciudad por la que ya se ha pasado, porque encontrarse un "sin señal"
en una de ellas confundiría.

**Equivocarse de ciudad** deja tirado: allí no se ofrece ningún destino, solo el botón de
volver, y la vuelta cuesta lo mismo que la ida. Se pueden investigar sus monumentos, pero
solo dicen que allí no hay nada — ni pregunta ni pista — y gastan sus 3 horas igual.

**Fallar una pregunta no cobra una multa aparte.** El castigo es que el monumento se queda
sin resolver y no suelta la pista, así que hay que volver a entrar y pagar otras 3 horas.

Números medidos jugando 200 partidas en Edge sin ventana: una partida perfecta —cuatro
viajes y una investigación por ciudad— cuesta **47 h de 96**, con una media de 49,4 h
cuando la ruta cruza a Londres. El margen que queda da para **3 viajes equivocados** o
16 investigaciones de más. Las 200 se ganaron sin una sola excepción.

También verificado: que el reloj duerme (a las 14 h de juego marca martes a las 08:00),
que el domingo a las 19:00 quedan 96 − 95 = 1 h, que los tres destinos incluyen siempre el
bueno, que la ruta no avanza al equivocarse, que investigar en la ciudad equivocada no da
ninguna pista, que fallar no cobra de más pero deja el monumento sin resolver, y que al
agotarse el tiempo aparece la pantalla de fin con su botón de reintentar.

De paso desapareció el agujero que tenía el juego: antes se podía descubrir la ruta entera
probando las 13 ciudades sin contestar una sola pregunta, porque viajar era gratis y el
cartel de "¡Sin señal!" hacía de chivato. Y se fue el código muerto de `isCorrectNext`.

### Los dos modos de juego

Al entrar se elige entre **modo clásico** (preguntas de los monumentos) y **modo repaso**
(curso → tema → preguntas del temario). El resto del juego es idéntico: mismas ciudades,
misma ruta, mismas pistas, mismo reloj; el monumento pasa a ser solo el escenario.

Verificado: el flujo de las tres pantallas, que con el banco vacío los cursos salen
deshabilitados y avisando, que las 15 preguntas de una partida de repaso salen todas del
tema elegido mientras los monumentos siguen siendo los de sus ciudades, que las opciones
también se barajan en repaso, y que el modo clásico sigue sacando sus preguntas de los
monumentos.

### La familia está repartida por el mapa

Cinco ciudades tienen familia, y **no se dice cuáles al empezar**: aparecen por sorpresa en
el texto de bienvenida al llegar, y se les vuelve a mencionar al ganar si la ruta pasó por
allí. La pantalla de inicio solo suelta un aviso genérico.

| Ciudad | Quién |
| --- | --- |
| Madrid | Los abuelos Elena y Juanchu |
| Sevilla | Los primos Sofía, Juan y Auxi |
| Cádiz | El primo Andrés |
| Huelva | Los abuelos Andrés y Felisa |
| Londres | Eduardo Jr. |

Están en la constante `FAMILIA` dentro de `showWin()` y en el `welcome` de cada ciudad;
añadir una más es tocar esos dos sitios. Ni las pistas de `HINTS` ni el aviso del reloj
mencionan a nadie ni a sus ciudades — llegaron a hacerlo y se quitó, porque destripaba la
sorpresa antes de llegar. Hay una prueba que lo comprueba.

### La respuesta correcta ya no es siempre el primer botón

Las 390 preguntas de `data/ciudades.js` tienen `ans: 0`, y antes las opciones se pintaban en ese
orden: **se ganaba la partida pulsando siempre el primer botón**. `setupPlacesForGame()`
baraja ahora las opciones y recalcula el índice de la correcta buscando su texto.

Se dejaron los datos con `ans: 0` a propósito: barajarlos a mano habría fijado para siempre
la posición de cada pregunta, y con 3 opciones eso se aprende rápido.

### Las 91 imágenes

Antes se referenciaban 77 y solo existían 2. Ahora están las 91 (13 ciudades + 78
monumentos), todas de Wikimedia Commons y **todas con licencia libre**, a 1200×800 como
máximo: 16,7 MB, unos 180 KB de media. La atribución está en [CREDITOS.md](CREDITOS.md).

Aprendido por el camino, por si hay que añadir más ciudades:

- La API de `pageimages` de Wikipedia devuelve para las ciudades **la bandera, el escudo o
  el mapa de situación**, no una foto. Para el Bernabéu llegó a bajar un mapa de Madrid.
  Lo que funciona es la propiedad **P18 de Wikidata**.
- La búsqueda libre en Commons trae cosas muy raras: una maqueta de la catedral de Girona
  de un parque en miniatura, los planos de la Casa Batlló, una foto en sepia de barcas para
  el barrio de Triana. Las categorías (P373) son mejores, pero las últimas doce hubo que
  **elegirlas a mano mirándolas**.
- Se exige JPEG de al menos 1000 px y **orientación apaisada**: la escena se recorta a
  2,8:1 con `object-fit: cover`, así que una foto vertical de una torre se queda en una
  franja del centro.

### La música

No había ningún mp3 y el botón solo servía para poner "⚠️ Sin audio". Ahora hay **tres
melodías originales de estilo 8 bits** —ciudad, combate y victoria— sintetizadas en el
navegador con la Web Audio API: melodía en onda cuadrada, bajo en triangular y percusión de
ruido filtrado en el combate.

Se hizo así a propósito: las bandas sonoras originales de Pokémon no se pueden redistribuir
en un repositorio público, y esto no pesa nada, funciona sin conexión y no hay que servir
ningún archivo. Verificado: afinación exacta (A4 = 440,00 Hz), las dos voces alineadas paso
a paso, y al apagar no queda ninguna voz sonando.

### Cádiz y Huelva

Añadidas con 6 monumentos y 5 preguntas cada uno (60 nuevas), sus dos pistas y sus 14
imágenes. De paso mejoró la variedad: las ciudades intermedias se sorteaban entre 4 y ahora
entre 6.

### Los botones de dos líneas ya no salen centrados

La regla base de `button` usa `display:flex` sin fijar `text-align`, así que heredaba el
`center` de fábrica. Con una línea no se notaba; en cuanto el texto se partía, la caja
ocupaba todo el ancho y el texto se centraba, descuadrado respecto a los de al lado.
Arreglado con `text-align:left`. Medido: antes las líneas de un mismo botón empezaban en
x=116 y x=173; ahora todas en x=105, igual que las de una sola línea.

### Otras comprobaciones que no hace falta repetir

- **Los datos están limpios**: 13 ciudades, 6 monumentos por ciudad, 5 preguntas por
  monumento (390), todas con 3 opciones, sin repetidas, sin `ans` fuera de rango y sin
  rutas de imagen duplicadas. Las 91 imágenes referenciadas existen.
- **Todas las ciudades tienen pista** menos Madrid, que no la necesita.
- **`generateRoute()` siempre devuelve 5 ciudades** distintas, con Londres o sin él.
- **No se repiten Pokémon** en una partida: se baraja un pool de 95 y se necesitan 15.
- **Al fallar no se revela la pista** de la siguiente ciudad, solo la respuesta correcta.
- **No hay riesgo de inyección**: todo el texto que se pinta viene de constantes del propio
  archivo y no hay ninguna entrada de usuario.
