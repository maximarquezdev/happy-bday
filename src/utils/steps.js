export const steps = [
  {
    id: 1,
    image: "assets/images/flork.png",
    text: "Te lo pregunto de nuevo, ¿Aceptas los terminos y condiciones de uso?",
    options: [
      { label: "No", value: 2 },  // si elige "No", va al paso con id 2
      { label: "Sí", value: 3 },  // si elige "Sí", va al paso con id 3
    ]
  },
  {
    id: 2,
    image: "assets/images/flork-enojado.png",
    text: "¿Quieres continuar?",
    options: [
      { label: "Siguiente", value: 3 }, // lo mando al paso 3
    ]
  },
  {
    id: 3,
    image: "https://picsum.photos/200/300?3",
    text: "¡Último paso!",
    options: [
      { label: "Finalizar", value: "finish" }
    ]
  }
];
