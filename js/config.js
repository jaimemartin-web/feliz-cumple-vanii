// ============================================================
// TODO EL CONTENIDO PERSONAL VIVE AQUÍ. Lo que está entre [corchetes]
// son placeholders: reemplázalos por tu texto.
// ============================================================
const birthdayConfig = {
  name: "Vanii",
  age: 21,
  birthdayYear: 2026,        // se desbloquea desde el 24/12 de este año y queda abierta para siempre
  birthdayMonth: 12,
  birthdayDay: 24,
  forceBirthdayMode: false,  // true = simula que ya es 24 de diciembre (SOLO para probar)

  playlistUrl: "https://open.spotify.com/playlist/4BamoQJUJxcqmrdiP3diCA?si=e2fa274b29ef40ce&pt=c39b8e244aba288cc1504cd12dedd975",           // pega aquí el link de Spotify

  // Pantalla de espera
  waitingTitle: "Yo sabía que no te ibas a esperar JAJAJAJAJA",
  waitingMessage: "Todavía no es tu cumpleaños.",
  waitingAside: "Ansiosa.",
  waitingReturn: "Vuelve el 24 de diciembre y no toques el mango.",
  unlockMessage: "Ahora sí.",

  heroTitle: "Hoy el mundo ganó a alguien que cambió el mío.",

  // Frases que salen al pisar/tocar un mango (sin explicar el chiste)
  mangoLines: ["Vamo?", "Vamo!"],

  // Cosas que me recuerdan a ti → colección interactiva
  memories: [
    { icon: "🍕", title: "Pizza Hut", text: "Ahora no puedo ver un Pizza Hut sin pensar en ti." },
    { icon: "🎵", title: "Payphone", text: "Ni escuchar “Payphone” sin que se me venga tu cara a la cabeza." },
    { icon: "🥭", title: "Un mango", text: "Inexplicablemente, hasta un mango me recuerda a ti." },
    { icon: "🎬", title: "Cine sin pijama", text: "[Escribe aquí el recuerdo]" },
    { icon: "✦", title: "Ese gesto cuando algo es random", text: "[Escribe aquí el recuerdo]" },
    { icon: "✦", title: "Tocarme la barriga cuando estoy lleno", text: "[Escribe aquí el recuerdo]" }
  ],

  // 21 cosas que admiro de ti → hasta 21 textos (los que falten quedan como placeholder)
  thingsIAdmire: [
    // "Tu manera de escuchar.",
  ],

  // Cosas que me dejaste → constelación. x e y (0–100) son opcionales.
  leftIntro: "Tengo cosas tuyas que se van a quedar conmigo toda la vida.\nY aprendí cosas de ti que me hicieron mejor persona.\nEs como si una parte de ti siempre se quedara conmigo, pase lo que pase.",
  thingsSheLeftMe: [
    { word: "[palabra 1]", text: "[Qué significa / qué aprendí]" },
    { word: "[palabra 2]", text: "[Qué significa / qué aprendí]" },
    { word: "[palabra 3]", text: "[Qué significa / qué aprendí]" },
    { word: "[palabra 4]", text: "[Qué significa / qué aprendí]" },
    { word: "[palabra 5]", text: "[Qué significa / qué aprendí]" },
    { word: "[palabra 6]", text: "[Qué significa / qué aprendí]" }
  ],

  // Fotos y videos: coloca los archivos en /media y referencia la ruta
  photos: [
    // { src: "media/photos/01.jpg", caption: "[pie de foto]" },
  ],
  videos: [
    // { src: "media/videos/01.mp4", poster: "media/photos/01.jpg", caption: "" },
  ],

  // Abre cuando quieras… (type: playlist | album | letter | message | story)
  gifts: [
    { type: "playlist", title: "Playlist", hint: "Para escuchar", text: "Canciones que me recuerdan a ti y otras que creo que te van a gustar." },
    { type: "album", title: "Fotos y videos", hint: "Un álbum nuestro" },
    { type: "letter", title: "La carta", hint: "La que ya tienes en papel" },
    { type: "message", title: "Un mensaje más profundo", hint: "Mantén presionado", text: "[Mensaje corto y personal]" },
    { type: "story", title: "Un recuerdo gracioso", hint: "Toca para ir leyendo", text: "[Línea 1 de la anécdota]\n[Línea 2]\n[Línea 3]" }
  ],

  // Carta completa: se respeta tal cual. Separa párrafos con una línea en blanco.
  letter: "[Pega aquí el texto completo de tu carta.]",

  // Si algún día vuelves aquí… (cada línea aparece lentamente)
  epilogue: [
    "Si algún día vuelves a abrir esta página…",
    "No importa cuánto tiempo haya pasado ni dónde estemos.",
    "Espero que estés bien.",
    "Y si estás leyendo esto y te estás riendo de alguna de las pendejadas que puse aquí, entonces supongo que hice bien mi trabajo."
  ],

  finalMessage: "Gracias por existir.",
  signature: "Att: Jimmy",
  ps: "Pd: Voy a extrañar pasar por aquí."
};