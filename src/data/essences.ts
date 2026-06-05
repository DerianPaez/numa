import { IconType } from "react-icons";
import { FiHeart } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { TbSparkles } from "react-icons/tb";

export type EssenceItem = {
  id: number;
  icon: IconType;
  title: string;
  description: string;
};

export const essences: EssenceItem[] = [
  {
    id: 1,
    icon: FiHeart,
    title: "Preparación con Intención",
    description: "Cada producto se intenciona individualmente para maximizar su poder espiritual."
  },
  {
    id: 2,
    icon: FaLeaf,
    title: "Elementos Naturales",
    description: "Utilizamos ceras, aceites esenciales y cristales 100% naturales de la más alta calidad."
  },
  {
    id: 3,
    icon: TbSparkles,
    title: "Rituales Modernos",
    description: "Combinamos sabiduría antigua con un enfoque contemporáneo para una experiencia sencilla."
  }
];

export type CollageImage = {
  src: string;
  alt: string;
  isStaggered: boolean;
};

export const collageImages: CollageImage[] = [
  { src: "/pack_velas_grandes.png", alt: "Pack de Velas", isStaggered: false },
  { src: "/vela_amor_pequena.jpeg", alt: "Vela de Amor", isStaggered: true },
  { src: "/pack_velas_pequenas.png", alt: "Pack de velas pequeñas", isStaggered: false },
  { src: "/vela_prosperidad_grande.jpeg", alt: "Vela prosperidad", isStaggered: true },
];
