import { IconType } from "react-icons";
import { TbSparkles } from "react-icons/tb";
import { FiShield, FiDollarSign, FiHeart, FiMoon, FiSmile } from "react-icons/fi";

export type BenefitItem = {
  id: number;
  icon: IconType;
  title: string;
  description: string;
};

export const benefits: BenefitItem[] = [
  {
    id: 1,
    icon: TbSparkles,
    title: "Limpieza Energética",
    description: "Elimina las energías negativas y restaura tu equilibrio vital."
  },
  {
    id: 2,
    icon: FiShield,
    title: "Protección Espiritual",
    description: "Crea un escudo de energía contra las malas vibras."
  },
  {
    id: 3,
    icon: FiDollarSign,
    title: "Atracción de Prosperidad",
    description: "Abre los caminos hacia la abundancia y el éxito."
  },
  {
    id: 4,
    icon: FiHeart,
    title: "Amor y Armonía",
    description: "Fortalece los vínculos y atrae relaciones positivas."
  },
  {
    id: 5,
    icon: FiMoon,
    title: "Paz Interior",
    description: "Encuentra calma, serenidad y conexión contigo mismo."
  },
  {
    id: 6,
    icon: FiSmile,
    title: "Equilibrio Emocional",
    description: "Armoniza tu espíritu y estabiliza tus emociones."
  }
];
