import type { Metadata } from "next";
import { Prisma } from "@prisma/client";
import Link from "next/link";
import BarbershopGrid from "../_components/barbershop-grid";
import Header from "../_components/header";
import Search from "../_components/search";
import { Button } from "../_components/ui/button";
import { db } from "../_lib/prisma";

export const metadata: Metadata = { title: "Barbearias" };

interface BarbershopsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const BarbershopsPage = async ({ searchParams }: BarbershopsPageProps) => {
  const params = await searchParams;
  const title = [params.title].flat()[0];
  const service = [params.service].flat()[0];

  const where: Prisma.BarbershopWhereInput = {};
  if (title) {
    const contains = { contains: title, mode: "insensitive" as const };
    where.OR = [
      { name: contains },
      { address: contains },
      { services: { some: { name: contains } } },
    ];
  }
  if (service) {
    where.services = {
      some: { name: { contains: service, mode: "insensitive" } },
    };
  }

  const barbershops = await db.barbershop.findMany({
    where,
    orderBy: { name: "asc" },
  });
  const term = [title, service].filter(Boolean).join(", ");

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl space-y-6 p-5">
        <Search key={title} defaultValue={title} />
        <section>
          <h1 className="mb-4 text-lg font-semibold">
            {term ? <>Resultados para &quot;{term}&quot;</> : "Barbearias"}
          </h1>
          {barbershops.length > 0 ? (
            <BarbershopGrid barbershops={barbershops} />
          ) : (
            <div className="space-y-4">
              <p>Nenhuma barbearia encontrada. Tente outro nome ou serviço.</p>
              <Button variant="secondary" asChild>
                <Link href="/barbershops">Ver todas as barbearias</Link>
              </Button>
            </div>
          )}
        </section>
      </main>
    </>
  );
};

export default BarbershopsPage;
