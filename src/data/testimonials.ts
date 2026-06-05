export type TestimonialItem = {
  id: number;
  rating: number;
  text: string;
  name: string;
  location: string;
  product: string;
};

export const testimonials: TestimonialItem[] = [
  {
    id: 1,
    rating: 5,
    text: "Desde que hice el ritual con el kit, se siente una paz increíble en mi hogar. La energía cambió completamente y mi familia lo nota.",
    name: "María García",
    location: "Ciudad de México",
    product: "Pack de Limpieza"
  },
  {
    id: 2,
    rating: 5,
    text: "Las velas de soya son una maravilla. El aroma es súper relajante y dura muchísimo. La calidad y el amor con que lo empacan se nota.",
    name: "Carmen Rodríguez",
    location: "Guadalajara",
    product: "Vela Protección"
  },
  {
    id: 3,
    rating: 5,
    text: "El baño espiritual fue una experiencia revitalizadora. Sentí como si me quitaran un peso de encima. Totalmente recomendado.",
    name: "Ana Martínez",
    location: "Monterrey",
    product: "Baño Espiritual"
  },
  {
    id: 4,
    rating: 5,
    text: "Increíble la atención personalizada. Me guiaron en todo el proceso y los resultados superaron mis expectativas.",
    name: "Laura Sánchez",
    location: "Puebla",
    product: "Abundancia"
  }
];
