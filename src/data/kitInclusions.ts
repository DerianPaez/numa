import { IconType } from "react-icons";
import { GiCandleFlame, GiSpiralBottle } from "react-icons/gi";
import { FaLeaf, FaSoap } from "react-icons/fa";

export type KitInclusion = {
  id: number;
  icon: IconType;
  title: string;
  description: string;
};

export const kitInclusions: KitInclusion[] = [
  {
    id: 1,
    icon: GiCandleFlame,
    title: "Vela de intención",
    description: "Preparada para tu propósito"
  },
  {
    id: 2,
    icon: FaSoap,
    title: "Jabón Sal Éter y Dulce Miel",
    description: "Limpieza, armonización y bienestar"
  },
  {
    id: 3,
    icon: GiSpiralBottle,
    title: "Esencia energética",
    description: "Potencia tu ritual de baño"
  },
  {
    id: 4,
    icon: FaLeaf,
    title: "Enlazado de hierbas",
    description: "Para sellar y armonizar tu ritual"
  }
];
