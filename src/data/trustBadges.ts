import { IconType } from "react-icons";
import { FiTruck, FiHome, FiGift } from "react-icons/fi";
import { TbSparkles } from "react-icons/tb";
import { FaWhatsapp } from "react-icons/fa";

export type TrustBadge = {
  icon: IconType;
  text: string;
};

export const trustBadges: TrustBadge[] = [
  {
    icon: FiTruck,
    text: "Envíos a todo Ecuador",
  },
  {
    icon: TbSparkles,
    text: "Productos preparados con intención",
  },
  {
    icon: FiHome,
    text: "Rituales fáciles de realizar en casa",
  },
  {
    icon: FiGift,
    text: "Ideal para regalar o regalarte un momento especial",
  },
  {
    icon: FaWhatsapp,
    text: "Atención personalizada por WhatsApp",
  },
];
