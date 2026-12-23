export type PressCategory = "nota" | "entrevista" | "podcast";

export type PressItem = {
  outlet: string;
  country: string;
  url: string;
  category: PressCategory;
  title?: string;
};

export const press: PressItem[] = [
  {
    outlet: "Doomed Nation",
    country: "Eslovenia",
    url: "https://doomed-nation.com/argentinian-stoner-doom-metal-band-r-u-i-d-o-presents-their-debut-ep-seis-monedas-para-caronte-available-now-on-all-major-streaming-platforms/",
    category: "nota",
    title:
      "Argentinian stoner/doom metal band R U I D O presents their debut EP »Seis monedas para Caronte«",
  },
  {
    outlet: "Del Otro Lado Metal",
    country: "Argentina",
    url: "https://www.delotroladometal.com.ar/2026/02/04/graves-riffs-desde-el-desierto-cuyano/",
    category: "nota",
    title: "Graves riffs desde el desierto cuyano",
  },
  {
    outlet: "Metal Hammer España",
    country: "España",
    url: "https://metalhammer.es/miss-may-i-empire-of-disease-ruido/",
    category: "nota",
    title: "R U I D O publica debut",
  },
  {
    outlet: "Vorterix - Mr Music",
    country: "Argentina",
    url: "https://www.youtube.com/watch?v=vQXeNi_v4O0&t=189s",
    category: "entrevista",
    title: "ENTREVISTAS: RUIDO",
  },
  {
    outlet: "MetalCry",
    country: "España",
    url: "https://www.youtube.com/watch?v=JSF4xL4hWMk",
    category: "entrevista",
    title: "Lo importante es seguir haciendo ruido",
  },
  {
    outlet: "Doomed Nation",
    country: "Eslovenia",
    url: "https://doomed-nation.com/doomed-confessionary-ariel-rober-german-emir-r-u-i-d-o/",
    category: "entrevista",
    title: "Doomed Confessionary",
  },
  {
    outlet: "Planeta Tentaciones Radio Show",
    country: "España",
    url: "https://open.spotify.com/episode/4PxeFRyhqI6oTtvoTskbBv?si=2920c9ffe54a452b",
    category: "podcast",
    title: "PTRS 25x22",
  },
  {
    outlet: "Elektroshock - Metal Radio Show",
    country: "España",
    url: "https://go.ivoox.com/sq/917911",
    category: "podcast",
    title: "PGM 22x06",
  },
  {
    outlet: "El Cuartelillo",
    country: "España",
    url: "https://elcuartelillo.lacotorra.org/2026/02/12/discazo-recibido-y-conciertazo-a-la-vista/",
    category: "podcast",
    title: "Edicion 760",
  },
  {
    outlet: "Rock en Llamas",
    country: "España",
    url: "https://open.spotify.com/episode/02JqRyoVbclu8poctZI0mr?si=9e78f22227f747b9",
    category: "podcast",
    title: "PGM 432",
  },
  {
    outlet: "Aquí Musica",
    country: "Argentina",
    url: "https://aqui-musica.com/noticias/r-u-i-d-o-stoner-pesado-desde-el-desierto-cuyano/",
    category: "nota",
    title: "R U I D O stoner pesado desde el desierto cuyano",
  },
  {
    outlet: "Radio Sonata",
    country: "Chile",
    url: "https://www.radiosonata.cl/ruido-stoner-argentino/",
    category: "nota",
    title: "R U I D O stoner argentino",
  },
  {
    outlet: "MetalCry",
    country: "España",
    url: "https://metalcry.com/los-argentinos-ruido-nos-hacen-saber-el-nombre-y-la-portada-de-su-primer-ep/",
    category: "nota",
    title: "R U I D O nos hace saber el nombre y la portada de su primer EP",
  },
  {
    outlet: "Bad Music Radio",
    country: "España",
    url: "https://badmusicradio.com/2026/03/01/ruido-stoner-rock-desde-argentina/",
    category: "nota",
    title: "R U I D O stoner rock desde Argentina",
  },
  {
    outlet: "Metal Mania",
    country: "Chile",
    url: "https://metalmania.cl/r-u-i-d-o-presenta-su-ep-debut-6-monedas-para-caronte-y-consolida-su-identidad-stoner-desde-el-desierto-argentino/",
    category: "nota",
    title:
      "R U I D O presenta su EP debut 6 monedas para Caronte y consolida su identidad stoner desde el desierto argentino",
  },
  {
    outlet: "Solo Rock Uruguay",
    country: "Uruguay",
    url: "https://solorock-uruguay.com/2026/03/08/ruido/",
    category: "nota",
    title: "R U I D O",
  },
  {
    outlet: "Triunfo Rock",
    country: "Argentina",
    url: "https://triunforock.com.ar/ruido-debuta-con-%C2%A8seis-monedas-para-caronte%C2%A8-identidad-cruda-y-psicodelica/",
    category: "nota",
    title: "R U I D O debuta con »Seis monedas para Caronte« identidad cruda y psicodelica",
  },
  {
    outlet: "Cultura Pesada mendoza",
    country: "Argentina",
    url: "https://www.youtube.com/watch?v=c8TEd-YxeIU",
    category: "entrevista",
    title: "Entrevista #66 - R U I D O",
  },
  {
    outlet: "Mr. Music - Vorterix",
    country: "Argentina",
    url: "https://www.youtube.com/watch?v=iZ_KNFD8Nlw",
    category: "entrevista",
    title: "R U I D O: Historias, música y stoner",
  },
  {
    outlet: "Rock Independente",
    country: "Brasil",
    url: "https://www.youtube.com/watch?v=6Xm4XqCQQCI",
    category: "entrevista",
    title: "Episódio 319 - Ruido",
  },
];
