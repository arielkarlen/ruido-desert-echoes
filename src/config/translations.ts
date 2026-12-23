export type Language = "es" | "en";

export const languages: Language[] = ["es", "en"];

const translations = {
  es: {
    nav: [
      { label: "Somos RUIDO", href: "#historia" },
      { label: "Nuestro RUIDO", href: "#musica" },
      { label: "Atras del RUIDO", href: "#banda" },
      { label: "Difunden el RUIDO", href: "#prensa" },
      { label: "Segui el RUIDO", href: "#contacto" },
    ],
    hero: {
      kicker: "Argentina · Mendoza· Stoner / Doom / Desert Rock",
      titleLine1: "Ritual del",
      titleHighlight: "caos",
      description: "Poesia densa. Distorsión infinita. Cuatro amplificadores de un solo ruido.",
      volume: "Vol. II · MMXXVII",
      heroAlt: "Ruinas bajo un sol rojo en el desierto",
    },
    history: {
      kicker: "01 — Historia",
      titleLine1: "Somos",
      titleLine2: "R U I D O",
      paragraphs: [
        "A la sombra del Aconcagua y en pleno calor cuyano, R U I D O empezó a tomar forma en enero de 2023, en el sótano de una sala del centro de Mendoza, de la mano de Ariel Karlen y Rober Aguilar.",
        "Después se sumaron Germán Trigueiro Soler en voz y Horacio Aguilar, hermano de Rober, en batería. Con esa formación, y todavía bajo el nombre de Caronte, la banda fue haciéndose un lugar en la escena stoner mendocina.",
        "El primer EP salió en julio de 2025 y cambió bastante las cosas, tanto en el sonido como en la identidad del grupo. Antes del estreno, Horacio dejó la banda y, en medio de ese lío, Caronte quedó atrás para darle paso a R U I D O.",
        "Los cambios siguieron después del lanzamiento: Gino Bailone entró en batería y Luis Sanguinet ocupó el lugar de Rober, que tomó otro camino. Hoy, Ariel y Germán son los únicos que están desde el comienzo.",
        "Hoy, R U I D O vuelve a encender las válvulas y se viene algo más crudo en el sonido, más pesado en los riffs y con los amplis más al palo que nunca.",
      ],
      tagline: "Pese a todo... adelante",
      imageAlt: "Amplificadores y pedales en la sala de ensayo",
      imageCaption: "Sala de ensayo · Registro 01",
    },
    members: {
      kicker: "03 — Integrantes",
      title: "Atrás del RUIDO",
      subtitle: "Cuatro estilos. Una misma fuerza.",
      roles: ["Guitarra", "Bajo", "Batería", "Voz"],
    },
    music: {
      kicker: "02 — Música",
      albumAlt: "Portada de 6 Monedas para Caronte",
      eyebrow: "EP · 2025",
      title: "6 Monedas para Caronte",
      moreInfoLabel: "+ info",
      infoContent:
        "Grabado, mezclado y masterizado en Bonsai Estudios, San Juan, entre los meses de Julio y Octubre del 2026.",
      spotifyLabel: "Spotify",
      youtubeLabel: "YouTube",
    },
    press: {
      kicker: "04 — Prensa",
      title: "Difunden el RUIDO",
      subtitle: "Notas, entrevistas y podcasts que hablaron de nosotros.",
      filters: {
        all: "Todas",
        nota: "Notas",
        entrevista: "Entrevistas",
        podcast: "Podcasts",
      },
      categoryLabels: {
        nota: "Nota",
        entrevista: "Entrevista",
        podcast: "Podcast",
      },
      viewLabel: "Ver",
    },
    contact: {
      kicker: "05 — Contacto",
      title: "Seguí el ruido.",
      tagline: "Fechas · Prensa",
    },
    footer: {
      quote: '"Y una vez más, siguiendo el rastro de luz..."',
      copyright: "© 2026 R U I D O · Argentina",
    },
  },
  en: {
    nav: [
      { label: "We are RUIDO", href: "#historia" },
      { label: "Our RUIDO", href: "#musica" },
      { label: "Behind the RUIDO", href: "#banda" },
      { label: "Spread the RUIDO", href: "#prensa" },
      { label: "Follow the RUIDO", href: "#contacto" },
    ],
    hero: {
      kicker: "Argentina · Mendoza · Stoner / Doom / Desert Rock",
      titleLine1: "Ritual of",
      titleHighlight: "chaos",
      description: "Dense poetry. Infinite distortion. Four amplifiers of a single noise.",
      volume: "Vol. II · MMXXVII",
      heroAlt: "Ruins under a red desert sun",
    },
    history: {
      kicker: "01 — History",
      titleLine1: "We are",
      titleLine2: "R U I D O",
      paragraphs: [
        "In the shadow of Aconcagua and in the thick of the Cuyo heat, R U I D O began to take shape in January 2023, in the basement of a venue in downtown Mendoza, at the hands of Ariel Karlen and Rober Aguilar.",
        "They were later joined by Germán Trigueiro Soler on vocals and Horacio Aguilar, Rober's brother, on drums. With that lineup, still going by the name Caronte, the band began carving out a place for itself in Mendoza's stoner scene.",
        "The first EP came out in July 2025 and changed things quite a bit, both in the band's sound and in its identity. Before its release, Horacio left the band and, in the middle of that mess, Caronte was left behind to make way for R U I D O.",
        "The changes kept coming after the release: Gino Bailone joined on drums, and Luis Sanguinet took over from Rober, who went his own way. Today, Ariel and Germán are the only members who have been there since the beginning.",
        "Now, R U I D O is firing up the tubes again, with something on the way that's rawer in sound, heavier in its riffs, and with the amps cranked harder than ever.",
      ],
      tagline: "Against it all... onward",
      imageAlt: "Amplifiers and pedals in the rehearsal room",
      imageCaption: "Rehearsal room · Recording 01",
    },
    members: {
      kicker: "03 — Members",
      title: "Behind the RUIDO",
      subtitle: "Four styles. One single force.",
      roles: ["Guitar", "Bass", "Drums", "Vocals"],
    },
    music: {
      kicker: "02 — Music",
      albumAlt: "Cover art of 6 Monedas para Caronte",
      eyebrow: "EP · 2025",
      title: "6 Monedas para Caronte",
      moreInfoLabel: "+ info",
      infoContent:
        "Recorded, mixed and mastered at Bonsai Estudios, San Juan, between July and October 2026.",
      spotifyLabel: "Spotify",
      youtubeLabel: "YouTube",
    },
    press: {
      kicker: "04 — Press",
      title: "Spread the RUIDO",
      subtitle: "Features, interviews and podcasts that covered us.",
      filters: {
        all: "All",
        nota: "Features",
        entrevista: "Interviews",
        podcast: "Podcasts",
      },
      categoryLabels: {
        nota: "Feature",
        entrevista: "Interview",
        podcast: "Podcast",
      },
      viewLabel: "View",
    },
    contact: {
      kicker: "05 — Contact",
      title: "Follow the noise.",
      tagline: "Dates · Press ",
    },
    footer: {
      quote: '"And once again, following the trail of light..."',
      copyright: "© 2026 R U I D O · Argentina",
    },
  },
} as const satisfies Record<Language, unknown>;

export default translations;
