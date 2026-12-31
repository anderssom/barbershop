import { Barbershop } from "@prisma/client";
import Link from "next/link";
import Photo from "./photo";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface BarbershopItemProps {
  barbershop: Pick<Barbershop, "id" | "name" | "address" | "imageUrl">;
}

const BarbershopItem = ({ barbershop }: BarbershopItemProps) => (
  <Card className="gap-0 overflow-hidden py-0">
    <div className="relative h-40">
      <Photo
        alt=""
        sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
        className="object-cover"
        src={barbershop.imageUrl}
      />
    </div>
    <div className="p-3">
      <h3 className="truncate font-semibold">{barbershop.name}</h3>
      <p className="text-muted-foreground truncate text-sm">
        {barbershop.address}
      </p>
      <Button variant="secondary" className="mt-3 w-full" asChild>
        <Link
          href={`/barbershops/${barbershop.id}`}
          aria-label={`Reservar na ${barbershop.name}`}
        >
          Reservar
        </Link>
      </Button>
    </div>
  </Card>
);

export default BarbershopItem;
