import { ChevronLeftIcon, MapPinIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import PhoneItem from "@/app/_components/phone-item";
import Photo from "@/app/_components/photo";
import SectionTitle from "@/app/_components/section-title";
import ServiceItem from "@/app/_components/service-item";
import SidebarSheet from "@/app/_components/sidebar-sheet";
import { Button } from "@/app/_components/ui/button";
import { db } from "@/app/_lib/prisma";

interface BarbershopPageProps {
  params: Promise<{ id: string }>;
}

const getBarbershop = cache((id: string) =>
  db.barbershop.findUnique({
    where: { id },
    include: { services: { orderBy: { name: "asc" } } },
  }),
);

export const generateMetadata = async ({
  params,
}: BarbershopPageProps): Promise<Metadata> => {
  const barbershop = await getBarbershop((await params).id);
  return { title: barbershop?.name ?? "Barbearia não encontrada" };
};

const BarbershopPage = async ({ params }: BarbershopPageProps) => {
  const barbershop = await getBarbershop((await params).id);
  if (!barbershop) notFound();

  return (
    <main className="mx-auto max-w-5xl">
      <div className="relative h-64 md:h-80">
        <Photo
          alt={barbershop.name}
          src={barbershop.imageUrl}
          priority
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-5 left-5"
          asChild
        >
          <Link href="/" aria-label="Voltar para o início">
            <ChevronLeftIcon />
          </Link>
        </Button>
        <SidebarSheet className="bg-background dark:bg-background absolute top-5 right-5" />
      </div>

      <div className="border-b p-5">
        <h1 className="mb-2 text-xl font-bold">{barbershop.name}</h1>
        <p className="flex items-center gap-2 text-sm">
          <MapPinIcon className="text-primary" size={18} />
          {barbershop.address}
        </p>
      </div>

      <section className="border-b p-5">
        <SectionTitle>Sobre nós</SectionTitle>
        <p className="max-w-prose text-sm">{barbershop.description}</p>
      </section>

      <section className="border-b p-5">
        <SectionTitle>Serviços</SectionTitle>
        <div className="grid gap-3 md:grid-cols-2">
          {barbershop.services.map((service) => (
            <ServiceItem
              key={service.id}
              barbershop={{ name: barbershop.name }}
              service={{
                id: service.id,
                name: service.name,
                description: service.description,
                imageUrl: service.imageUrl,
                price: service.price.toNumber(),
              }}
            />
          ))}
        </div>
      </section>

      <section className="p-5">
        <SectionTitle>Contato</SectionTitle>
        <div className="max-w-md space-y-3">
          {barbershop.phones.map((phone) => (
            <PhoneItem key={phone} phone={phone} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default BarbershopPage;
