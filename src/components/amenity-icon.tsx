import {
  Bath,
  BedDouble,
  Coffee,
  Refrigerator,
  UtensilsCrossed,
  Wifi,
  Tv,
  WashingMachine,
  Wind,
  AirVent,
  Baby,
} from "lucide-react";

import type { Amenity } from "@/data/site";

const icons: Record<Amenity["icon"], typeof Wifi> = {
  kitchen: UtensilsCrossed,
  bath: Bath,
  bed: BedDouble,
  wifi: Wifi,
  tv: Tv,
  coffee: Coffee,
  fridge: Refrigerator,
  laundry: WashingMachine,
  hairdryer: Wind,
  ac: AirVent,
  crib: Baby,
};

export function AmenityIcon({
  icon,
  className,
}: {
  icon: Amenity["icon"];
  className?: string;
}) {
  const Icon = icons[icon];
  return <Icon className={className} />;
}
