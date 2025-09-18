export const initialStepId = "welcome";

export const steps = {
  welcome: {
    id: "welcome",
    title: "¡Hola!",
    text: [
      "¿Cómo estás? Antes de continuar",
      "necesito que leas atentamente lo siguiente..."
    ],
    image: {
      src: "/assets/images/flork-sweet.png",
      alt: "Flork sosteniendo un globo de cumpleaños"
    },
    imageAnimation: {
      float: 12,
      duration: 2.5
    },
    options: [
      { label: "Continuar", value: "terms" },
    ]
  },
  terms: {
    id: "terms",
    title: "",
    text: [
      "Yo, Blanca del Carmen (creo que así era...) Espinosa Rivero, acepto los términos y condiciones impuestos por el más mejor, el inigualable, el mega super hiper increíble, el divinamente imperfecto, el oficialmente calificado como el más crack de los cracks, la joya de la corona de la humanidad y, sobre todo, hincha de River, Maxi. El cual establece que... eso no te importa, solo tienes que aceptarlos. ¡Y MÁS TE VALE ACEPTARLOS!",
      "¿Está usted de acuerdo con los términos y condiciones?"
    ],
    image: {
      src: "/assets/images/flork-phone.png",
      alt: "Flork pensando en ideas"
    },
    imageAnimation: {
      float: 10,
      duration: 2.2
    },
    options: [
      { label: "Ni en pedo", value: "reject" },
      { label: "Acepto", value: "acept" },
    ]
  },
  reject: {
    id: "reject",
    title: "...",
    text: [
      "Voy a ignorar eso y te lo pregunto de nuevo.",
      "¿Aceptas los términos y condiciones?"
    ],
    image: {
      src: "/assets/images/flork.png",
      alt: "Flork bailando con confeti"
    },
    imageAnimation: {},
    options: [
      { label: "Nop! 😊 ", value: "reject2" },
      { label: "Si", value: "acept" }
    ]
  },
  reject2: {
    id: "reject2",
    title: "",
    text: [
      "¡CREO QUE NO NOS ESTAMOS ENTENDIENDO BIEN!",
      "¡TE LO PREGUNTO POR ÚLTIMA VEZ!",
      "¿ACEPTAS LOS TÉRMINOS Y CONDICIONES?"
    ],
    image: {
      src: "/assets/images/flork-enojado.png",
      alt: "Flork bailando con luces"
    },
    imageAnimation: {
    },
    options: [
      { label: "Estoy totalmente de acuerdo", value: "acept" },
    ]
  },
  acept: {
    id: "acept",
    title: "",
    text: [
      "¡Sabía que ibas a aceptar!",
      "Por eso, ¡eres la mejor! Pero no nos distraigamos y vamos a lo que vinimos..."
    ],
    image: {
      src: "/assets/images/flork-sonrojado.png",
      alt: "Flork sosteniendo un mapa"
    },
    imageAnimation: {
      float: 9,
      duration: 2.1
    },
    options: [
      { label: "Continuar", value: "happyBDay" },
    ]
  },
  happyBDay: {
    id: "happyBDay",
    title: "¡FELIZ CUMLEAÑOS!",
    text: [

    ],
    image: {
      src: "/assets/images/flork-bailando.png",
      alt: "Flork sujetando una tarjeta luminosa"
    },
    imageAnimation: {
      float: 13,
      rotate: 8,
      duration: 2
    },
    backgroundEffect: "confetti",
    options: [
      { label: "Continuar", value: "happyBDay2" },
    ]
  },
  happyBDay2: {
    id: "happyBDay2",
    title: "",
    text: [
      "¡Que los cumplas feliz, que los cumplas feliz, que los cumpla la viejita! ¡Que los cumplas feliz!",
      "🎉Feliz cumple, petisa!🎉 Que tengas un hermoso dia!",
      "¡Te quiero un montón y un poquito más! 🫶"
    ],
    image: {
      src: "/assets/images/flork-cake.png",
      alt: "Flork sujetando una tarjeta luminosa"
    },
    imageAnimation: {
      float: 13,
      rotate: 8,
      duration: 2
    },
    backgroundEffect: "confetti",
    options: [
      { label: "Continuar", value: "finale" },
    ]
  },
  finale: {
    id: "finale",
    title: "",
    text: [
      "PD: Este audio representa mi situación emocional actual."
    ],

    imageAnimation: {

    },

  }
};


