export type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  intent: string;
  duration: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Vela de Amor",
    category: "Amor",
    description: "Una vela pensada para fortalecer el amor propio, las relaciones positivas y la conexión emocional contigo y con quienes te rodean.",
    price: "$7 USD",
    image: "/candle_red.png",
    intent: "Amor & Vínculos",
    duration: "40 horas"
  },
  {
    id: 2,
    name: "Vela de Protección",
    category: "Protección",
    description: "Diseñada para ayudarte a crear un espacio de calma, fortaleza y resguardo energético frente a las cargas del día a día.",
    price: "$7 USD",
    image: "/candle_black.png",
    intent: "Protección Áurica",
    duration: "40 horas"
  },
  {
    id: 3,
    name: "Vela de Salud",
    category: "Salud",
    description: "Ideal para momentos en los que deseas enfocar tu energía en el bienestar físico, emocional y espiritual.",
    price: "$7 USD",
    image: "/candle_abundance.png",
    intent: "Atracción & Prosperidad",
    duration: "40 horas"
  },
  {
    id: 4,
    name: "Vela de Prosperidad",
    category: "Prosperidad",
    description: "Creada para acompañar tus metas, proyectos y sueños. Ideal para momentos en los que buscas crecimiento, estabilidad y nuevas oportunidades.",
    price: "$280 MXN",
    image: "/oil_bottles.png",
    intent: "Purificación Corporal",
    duration: "250g"
  },
  {
    id: 5,
    name: "Pack Limpieza Energética",
    category: "PURIFICACIÓN",
    description: "Renueva la energía de tu espacio. Incluye sahumerio a base de palo santo, copal, ruda y cuarzo purificador.",
    price: "$450 MXN",
    image: "/kit_mockup.png",
    intent: "Limpieza de Espacios",
    duration: "Set Completo"
  },
  {
    id: 6,
    name: "Vela de Meditación",
    category: "PAZ INTERIOR",
    description: "Conecta con tu ser interior. Vela aromática con cuarzo blanco genuino para promover la paz y la claridad mental.",
    price: "$380 MXN",
    image: "/candle_quartz.png",
    intent: "Paz & Enfoque",
    duration: "45 horas"
  }
];
