import { ChevronLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import AddressLink from "@/app/_components/address-link";
import Header from "@/app/_components/header";
import PhoneItem from "@/app/_components/phone-item";
import Photo from "@/app/_components/photo";
import SectionTitle from "@/app/_components/section-title";
import ServiceItem from "@/app/_components/service-item";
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
    <>
      <Header />
      <main className="mx-auto max-w-5xl space-y-10 p-5">
        <div className="space-y-4">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm"
          >
            <ChevronLeftIcon size={16} />
            Voltar para o início
          </Link>
          {/* as fotos têm 390x250: maior que isso elas ficam borradas */}
          <div className="grid items-center gap-6 md:grid-cols-[390px_1fr] md:gap-10">
            <div className="relative aspect-[39/25] w-full max-w-[390px] overflow-hidden rounded-xl">
              <Photo
                alt={`Foto da ${barbershop.name}`}
                src={barbershop.imageUrl}
                priority
                sizes="390px"
                className="object-cover"
              />
            </div>
            <div className="space-y-4">
              <h1 className="font-display text-3xl leading-tight text-balance">
                {barbershop.name}
              </h1>
              <p className="max-w-prose">{barbershop.description}</p>
              <AddressLink address={barbershop.address} />
            </div>
          </div>
        </div>

        <section>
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

        <section>
          <SectionTitle>Contato</SectionTitle>
          <div className="max-w-md space-y-3">
            {barbershop.phones.map((phone) => (
              <PhoneItem key={phone} phone={phone} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default BarbershopPage;
