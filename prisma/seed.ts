import "dotenv/config";
import { PrismaClient, Prisma } from "@prisma/client";
import type { ClientConfig } from "pg";

async function getPgAdapter() {
  const pgConnectionString = await import("pg-connection-string");
  const { PrismaPg } = await import("@prisma/adapter-pg");

  const connectionString = pgConnectionString.parse(
    process.env.DATABASE_URL!,
  ) as ClientConfig;

  return new PrismaPg(connectionString);
}

async function main() {
  const adapter = await getPgAdapter();
  const prisma = new PrismaClient({ adapter });

  try {
    console.log("🔌 Conectado ao banco");

    if ((await prisma.barbershop.count()) > 0) {
      console.log("Já existem barbearias cadastradas; nada foi criado.");
      return;
    }

    const images = [
      "https://utfs.io/f/c97a2dc9-cf62-468b-a851-bfd2bdde775f-16p.png",
      "https://utfs.io/f/45331760-899c-4b4b-910e-e00babb6ed81-16q.png",
      "https://utfs.io/f/5832df58-cfd7-4b3f-b102-42b7e150ced2-16r.png",
      "https://utfs.io/f/e995db6d-df96-4658-99f5-11132fd931e1-17j.png",
      "https://utfs.io/f/178da6b6-6f9a-424a-be9d-a2feb476eb36-16t.png",
      "https://utfs.io/f/2f9278ba-3975-4026-af46-64af78864494-16u.png",
      "https://utfs.io/f/988646ea-dcb6-4f47-8a03-8d4586b7bc21-16v.png",
      "https://utfs.io/f/60f24f5c-9ed3-40ba-8c92-0cd1dcd043f9-16w.png",
      "https://utfs.io/f/f64f1bd4-59ce-4ee3-972d-2399937eeafc-16x.png",
      "https://utfs.io/f/e995db6d-df96-4658-99f5-11132fd931e1-17j.png",
    ];

    const names = [
      "Barbearia Vintage",
      "Corte & Estilo",
      "Barba & Navalha",
      "The Dapper Den",
      "Cabelo & Cia.",
      "Machado & Tesoura",
      "Barbearia Elegance",
      "Aparência Impecável",
      "Estilo Urbano",
      "Estilo Clássico",
    ];

    const addresses = [
      "Rua da Barbearia, 123",
      "Avenida dos Cortes, 456",
      "Praça da Barba, 789",
      "Travessa da Navalha, 101",
      "Alameda dos Estilos, 202",
      "Estrada do Machado, 303",
      "Avenida Elegante, 404",
      "Praça da Aparência, 505",
      "Rua Urbana, 606",
      "Avenida Clássica, 707",
    ];

    const descriptions = [
      "Ambiente retrô, com cadeiras clássicas e corte feito sem pressa.",
      "Cortes clássicos e modernos, com acabamento caprichado.",
      "Especialista em barba feita na navalha, com toalha quente.",
      "Corte e barba para quem gosta de um visual bem cuidado.",
      "Barbearia de bairro para todas as idades.",
      "Cortes na tesoura e barba desenhada.",
      "Atendimento com hora marcada em um espaço confortável.",
      "Corte, barba e sobrancelha com atenção aos detalhes.",
      "Degradês, riscos e cortes atuais.",
      "Tradição no corte social e na barba completa.",
    ];

    // os nomes batem com os atalhos de app/_constants/search.ts
    const services = [
      {
        name: "Corte de Cabelo",
        price: new Prisma.Decimal(60),
        description: "Corte na máquina ou na tesoura",
        imageUrl: "/servicos/cabelo.svg",
      },
      {
        name: "Barba",
        price: new Prisma.Decimal(40),
        description: "Barba feita com navalha",
        imageUrl: "/servicos/barba.svg",
      },
      {
        name: "Acabamento",
        price: new Prisma.Decimal(35),
        description: "Pezinho e contornos alinhados",
        imageUrl: "/servicos/acabamento.svg",
      },
      {
        name: "Sobrancelha",
        price: new Prisma.Decimal(20),
        description: "Design de sobrancelha",
        imageUrl: "/servicos/sobrancelha.svg",
      },
      {
        name: "Massagem",
        price: new Prisma.Decimal(50),
        description: "Massagem relaxante no rosto e no couro cabeludo",
        imageUrl: "/servicos/massagem.svg",
      },
      {
        name: "Hidratação",
        price: new Prisma.Decimal(25),
        description: "Hidratação para cabelo e barba",
        imageUrl: "/servicos/hidratacao.svg",
      },
    ];

    for (let i = 0; i < 10; i++) {
      const barbershop = await prisma.barbershop.create({
        data: {
          name: names[i],
          address: addresses[i],
          imageUrl: images[i],
          phones: ["(11) 99999-9999"],
          description: descriptions[i],
        },
      });

      for (const service of services) {
        await prisma.barbershopService.create({
          data: {
            ...service,
            barbershopId: barbershop.id,
          },
        });
      }
    }

    console.log("🌱 Seed executado com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao executar seed:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
