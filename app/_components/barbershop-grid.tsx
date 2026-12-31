import { ComponentProps } from "react";
import BarbershopItem from "./barbershop-item";

interface BarbershopGridProps {
  barbershops: ComponentProps<typeof BarbershopItem>["barbershop"][];
}

const BarbershopGrid = ({ barbershops }: BarbershopGridProps) => (
  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
    {barbershops.map((barbershop) => (
      <BarbershopItem key={barbershop.id} barbershop={barbershop} />
    ))}
  </div>
);

export default BarbershopGrid;
