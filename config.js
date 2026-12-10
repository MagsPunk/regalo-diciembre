/**
 * Configuración de la tarjeta de regalo digital.
 * Edita los valores entre comillas para personalizar textos, fechas, foto y música.
 */
window.CARD_CONFIG = {
  // Texto en el frente del sobre cerrado
  envelopeTitle: "Para Nato",
  openButtonText: "Abrir",

  // Iniciales o símbolo en el sello de cera (déjalo "" para mostrar la rama de hiedra y estrella)
  waxSealMonogram: "",

  // Encabezado de la carta
  letterTitle: "Vale por un día de spa",
  letterSubtitle: "Un momento para ti",

  // Detalles de la experiencia
  recipient: "Nato",
  date: "Viernes 11 de diciembre de 2026",
  time: "4:30 p. m.",

  // Dedicatoria y firma
  dedication: `¡Feliz Navidad, mi Nato hermosa!

Espero que disfrutes mucho este regalito. Es un merecido descanso y un premio por todo el esfuerzo que hiciste este año.

Muchas gracias por aguantarme un año más. Te quiero mucho.`,
  closing: "Con cariño,",
  sender: "Marco.",

  // Rutas relativas a tus archivos locales
  photo: {
    src: "./assets/images/nuestra-foto.jpg",
    alt: "Nato y Marco",
    // Opcional: una fecha o frase breve al pie de la foto impresa (déjalo en "" si no deseas texto)
    caption: ""
  },

  music: {
    src: "./assets/audio/nuestra-cancion.mp3",
    volume: 0.45
  }
};
