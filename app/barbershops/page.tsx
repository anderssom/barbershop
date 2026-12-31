import type { Metadata } from "next";
import { Prisma } from "@prisma/client";
import BarbershopGrid from "../_components/barbershop-grid";
import Header from "../_components/header";
import Search from "../_components/search";
import SectionTitle from "../_components/section-title";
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
    where.name = { contains: title, mode: "insensitive" };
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
        <Search />
        <section>
          <SectionTitle>
            {term ? <>Resultados para &quot;{term}&quot;</> : "Barbearias"}
          </SectionTitle>
          {barbershops.length > 0 ? (
            <BarbershopGrid barbershops={barbershops} />
          ) : (
            <p>Nenhuma barbearia encontrada. Tente outro nome ou serviço.</p>
          )}
        </section>
      </main>
    </>
  );
};

export default BarbershopsPage;
