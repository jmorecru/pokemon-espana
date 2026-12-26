// Los dos temas de mapa de 6º de Primaria: las provincias de Espana y los paises
// del mundo. En los dos se responde pinchando en un mapa mudo.
//
// Aqui solo van los nombres. Los dibujos estan en data/contornos.js, que se
// genera solo, y se casan por el codigo: el del INE en las provincias y el ISO
// numerico en los paises.
//
// Para quitar o poner un pais basta con borrar o anadir su linea. Lo que no
// esta en la lista de una zona sale en gris y no se puede tocar: asi no se
// falla por darle sin querer a un pais diminuto que no se pregunta.

// [codigo, provincia, comunidad autonoma]
const PROVINCIAS = [
  ["15","A Coruña","Galicia"], ["27","Lugo","Galicia"],
  ["32","Ourense","Galicia"], ["36","Pontevedra","Galicia"],
  ["33","Asturias","el Principado de Asturias"], ["39","Cantabria","Cantabria"],
  ["48","Vizcaya","el País Vasco"], ["20","Guipúzcoa","el País Vasco"],
  ["01","Álava","el País Vasco"], ["31","Navarra","la Comunidad Foral de Navarra"],
  ["26","La Rioja","La Rioja"],
  ["22","Huesca","Aragón"], ["50","Zaragoza","Aragón"], ["44","Teruel","Aragón"],
  ["25","Lleida","Cataluña"], ["17","Girona","Cataluña"],
  ["08","Barcelona","Cataluña"], ["43","Tarragona","Cataluña"],
  ["24","León","Castilla y León"], ["34","Palencia","Castilla y León"],
  ["09","Burgos","Castilla y León"], ["49","Zamora","Castilla y León"],
  ["47","Valladolid","Castilla y León"], ["42","Soria","Castilla y León"],
  ["37","Salamanca","Castilla y León"], ["05","Ávila","Castilla y León"],
  ["40","Segovia","Castilla y León"],
  ["28","Madrid","la Comunidad de Madrid"],
  ["19","Guadalajara","Castilla-La Mancha"], ["16","Cuenca","Castilla-La Mancha"],
  ["45","Toledo","Castilla-La Mancha"], ["13","Ciudad Real","Castilla-La Mancha"],
  ["02","Albacete","Castilla-La Mancha"],
  ["10","Cáceres","Extremadura"], ["06","Badajoz","Extremadura"],
  ["12","Castellón","la Comunitat Valenciana"], ["46","Valencia","la Comunitat Valenciana"],
  ["03","Alicante","la Comunitat Valenciana"],
  ["30","Murcia","la Región de Murcia"],
  ["21","Huelva","Andalucía"], ["41","Sevilla","Andalucía"],
  ["14","Córdoba","Andalucía"], ["23","Jaén","Andalucía"],
  ["11","Cádiz","Andalucía"], ["29","Málaga","Andalucía"],
  ["18","Granada","Andalucía"], ["04","Almería","Andalucía"],
  ["07","Islas Baleares","las Islas Baleares"],
  ["35","Las Palmas","Canarias"], ["38","Santa Cruz de Tenerife","Canarias"]
];

// Comunidades con una sola provincia: decir "Asturias esta en Asturias" no
// ensena nada, asi que su explicacion es otra.
const UNIPROVINCIALES = ["33","39","31","26","28","30","07"];

// [codigo, pais, capital]
const PAISES = {
  europa: [
    ["724","España","Madrid"], ["620","Portugal","Lisboa"], ["250","Francia","París"],
    ["826","Reino Unido","Londres"], ["372","Irlanda","Dublín"], ["352","Islandia","Reikiavik"],
    ["056","Bélgica","Bruselas"], ["528","Países Bajos","Ámsterdam"], ["276","Alemania","Berlín"],
    ["756","Suiza","Berna"], ["040","Austria","Viena"], ["380","Italia","Roma"],
    ["208","Dinamarca","Copenhague"], ["578","Noruega","Oslo"], ["752","Suecia","Estocolmo"],
    ["246","Finlandia","Helsinki"], ["233","Estonia","Tallin"], ["428","Letonia","Riga"],
    ["440","Lituania","Vilna"], ["616","Polonia","Varsovia"], ["203","República Checa","Praga"],
    ["703","Eslovaquia","Bratislava"], ["348","Hungría","Budapest"], ["705","Eslovenia","Liubliana"],
    ["191","Croacia","Zagreb"], ["070","Bosnia y Herzegovina","Sarajevo"], ["688","Serbia","Belgrado"],
    ["008","Albania","Tirana"], ["807","Macedonia del Norte","Skopie"], ["300","Grecia","Atenas"],
    ["100","Bulgaria","Sofía"], ["642","Rumanía","Bucarest"], ["498","Moldavia","Chisináu"],
    ["804","Ucrania","Kiev"], ["112","Bielorrusia","Minsk"], ["643","Rusia","Moscú"]
  ],
  norteamerica: [
    ["124","Canadá","Ottawa"], ["840","Estados Unidos","Washington D. C."],
    ["484","México","Ciudad de México"], ["320","Guatemala","Ciudad de Guatemala"],
    ["084","Belice","Belmopán"], ["222","El Salvador","San Salvador"],
    ["340","Honduras","Tegucigalpa"], ["558","Nicaragua","Managua"],
    ["188","Costa Rica","San José"], ["591","Panamá","Ciudad de Panamá"],
    ["192","Cuba","La Habana"], ["388","Jamaica","Kingston"],
    ["332","Haití","Puerto Príncipe"], ["214","República Dominicana","Santo Domingo"]
  ],
  sudamerica: [
    ["170","Colombia","Bogotá"], ["862","Venezuela","Caracas"], ["328","Guyana","Georgetown"],
    ["740","Surinam","Paramaribo"], ["218","Ecuador","Quito"], ["604","Perú","Lima"],
    ["076","Brasil","Brasilia"], ["068","Bolivia","Sucre"], ["600","Paraguay","Asunción"],
    ["858","Uruguay","Montevideo"], ["032","Argentina","Buenos Aires"],
    ["152","Chile","Santiago de Chile"]
  ],
  africa: [
    ["504","Marruecos","Rabat"], ["012","Argelia","Argel"], ["788","Túnez","Túnez"],
    ["434","Libia","Trípoli"], ["818","Egipto","El Cairo"], ["478","Mauritania","Nuakchot"],
    ["466","Mali","Bamako"], ["562","Níger","Niamey"], ["148","Chad","Yamena"],
    ["729","Sudán","Jartum"], ["728","Sudán del Sur","Yuba"], ["231","Etiopía","Adís Abeba"],
    ["232","Eritrea","Asmara"], ["706","Somalia","Mogadiscio"], ["686","Senegal","Dakar"],
    ["324","Guinea","Conakri"], ["694","Sierra Leona","Freetown"], ["430","Liberia","Monrovia"],
    ["384","Costa de Marfil","Yamusukro"], ["854","Burkina Faso","Uagadugú"],
    ["288","Ghana","Acra"], ["768","Togo","Lomé"], ["204","Benín","Porto Novo"],
    ["566","Nigeria","Abuya"], ["120","Camerún","Yaundé"],
    ["140","República Centroafricana","Bangui"], ["266","Gabón","Libreville"],
    ["178","República del Congo","Brazzaville"],
    ["180","República Democrática del Congo","Kinsasa"],
    ["800","Uganda","Kampala"], ["404","Kenia","Nairobi"], ["834","Tanzania","Dodoma"],
    ["024","Angola","Luanda"], ["894","Zambia","Lusaka"], ["454","Malaui","Lilongüe"],
    ["508","Mozambique","Maputo"], ["716","Zimbabue","Harare"], ["072","Botsuana","Gaborone"],
    ["516","Namibia","Windhoek"], ["710","Sudáfrica","Pretoria"], ["450","Madagascar","Antananarivo"]
  ],
  asia: [
    ["792","Turquía","Ankara"], ["760","Siria","Damasco"], ["368","Irak","Bagdad"],
    ["364","Irán","Teherán"], ["400","Jordania","Amán"], ["682","Arabia Saudí","Riad"],
    ["887","Yemen","Saná"], ["512","Omán","Mascate"],
    ["784","Emiratos Árabes Unidos","Abu Dabi"], ["268","Georgia","Tiflis"],
    ["031","Azerbaiyán","Bakú"], ["398","Kazajistán","Astaná"], ["860","Uzbekistán","Taskent"],
    ["795","Turkmenistán","Asjabad"], ["417","Kirguistán","Biskek"], ["762","Tayikistán","Dusambé"],
    ["004","Afganistán","Kabul"], ["586","Pakistán","Islamabad"], ["356","India","Nueva Delhi"],
    ["524","Nepal","Katmandú"], ["050","Bangladés","Daca"], ["144","Sri Lanka","Sri Jayawardenapura Kotte"],
    ["156","China","Pekín"], ["496","Mongolia","Ulán Bator"], ["408","Corea del Norte","Pionyang"],
    ["410","Corea del Sur","Seúl"], ["392","Japón","Tokio"], ["104","Myanmar","Naipyidó"],
    ["764","Tailandia","Bangkok"], ["418","Laos","Vientián"], ["116","Camboya","Nom Pen"],
    ["704","Vietnam","Hanói"], ["458","Malasia","Kuala Lumpur"], ["360","Indonesia","Yakarta"],
    ["608","Filipinas","Manila"]
  ]
};

// El mapa del mundo entero lleva solo paises conocidos y que se puedan acertar
// con el dedo. Los de Oceania se dan aqui: por separado serian cuatro.
const PAISES_OCEANIA = [
  ["036","Australia","Canberra"], ["554","Nueva Zelanda","Wellington"],
  ["598","Papúa Nueva Guinea","Puerto Moresby"]
];
const CONOCIDOS = [
  "724","250","826","276","380","616","578","752","246","352","804","643",
  "124","840","484","192","170","862","604","076","068","032","152",
  "504","012","434","818","566","231","404","180","024","710","450",
  "792","682","364","356","156","496","392","764","360","608","398","586"
];
PAISES.mundo = CONOCIDOS.map(function(id){
  let hallado = null;
  Object.keys(PAISES).forEach(function(z){
    PAISES[z].forEach(function(p){ if (p[0] === id) hallado = p; });
  });
  return hallado;
}).concat(PAISES_OCEANIA);

const ZONAS_MUNDO = [
  { id:"mundo",        nombre:"Todo el mundo: los más conocidos", emoji:"🌍" },
  { id:"europa",       nombre:"Europa", emoji:"🏰" },
  { id:"norteamerica", nombre:"América del Norte y Central", emoji:"🗽" },
  { id:"sudamerica",   nombre:"América del Sur", emoji:"🦙" },
  { id:"africa",       nombre:"África", emoji:"🦁" },
  { id:"asia",         nombre:"Asia", emoji:"🏯" }
];

// Preguntas de tipo "mapa": en vez de opciones llevan el mapa que se ensena y
// el codigo de la forma que hay que tocar.
const PREGUNTAS_MUNDO = {};
ZONAS_MUNDO.forEach(function(z){
  PREGUNTAS_MUNDO[z.id] = PAISES[z.id].map(function(p){
    return { tipo:"mapa", mapa:z.id, id:p[0], nombre:p[1],
             q:"¿Dónde está <strong>" + p[1] + "</strong>? Tócalo en el mapa.",
             exp:"La capital de " + p[1] + " es " + p[2] + "." };
  });
});

const TEMA_PROVINCIAS = "Provincias de España";
const TEMA_PAISES = "Países del mundo";

BANCO_REPASO["6"][TEMA_PROVINCIAS] = PROVINCIAS.map(function(p){
  const sola = UNIPROVINCIALES.indexOf(p[0]) > -1;
  return { tipo:"mapa", mapa:"espana", id:p[0], nombre:p[1],
           q:"¿Dónde está <strong>" + p[1] + "</strong>? Toca la provincia en el mapa.",
           exp:sola ? p[1] + " es una comunidad autónoma con una sola provincia."
                    : "La provincia de " + p[1] + " está en " + p[2] + "." };
});

// El tema de los paises los lleva todos, cada uno en el mapa de su continente.
// Al elegirlo se pregunta que zona se quiere, y se juega solo con esa.
BANCO_REPASO["6"][TEMA_PAISES] = ZONAS_MUNDO.reduce(function(acc, z){
  return acc.concat(PREGUNTAS_MUNDO[z.id].filter(function(p){
    return z.id !== "mundo" || PAISES_OCEANIA.some(function(o){ return o[0] === p.id; });
  }));
}, []);
