import { getServerSession } from "next-auth";
import Image from "next/image";
import Link from "next/link";
import BarbershopGrid from "./_components/barbershop-grid";
import BookingItem from "./_components/booking-item";
import Header from "./_components/header";
import Search from "./_components/search";
import SectionTitle from "./_components/section-title";
import { Button } from "./_components/ui/button";
import { quickSearchOptions } from "./_constants/search";
import { getUserBookings } from "./_data/get-user-bookings";
import { authOptions } from "./_lib/auth";
import { db } from "./_lib/prisma";
import { formatFullDay } from "./_lib/schedule";

const Home = async () => {
  const [session, { confirmed }, barbershops] = await Promise.all([
    getServerSession(authOptions),
    getUserBookings(),
    db.barbershop.findMany({ orderBy: { name: "asc" }, take: 12 }),
  ]);
  const firstName = session?.user.name?.split(" ")[0];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl space-y-10 p-5 md:pt-10">
        <div className="grid items-center gap-x-10 gap-y-6 md:grid-cols-2">
          {/* SVG animado: o otimizador de imagens não se aplica */}
          <Image
            alt=""
            src="/noren.svg"
            width={480}
            height={300}
            priority
            unoptimized
            className="-mt-5 h-44 w-full object-cover object-top md:order-last md:mt-0 md:h-auto"
          />
          <div className="space-y-5">
            <div className="space-y-2">
              <h1 className="font-display text-3xl leading-tight text-balance md:text-4xl">
                Seu corte, com hora marcada
              </h1>
              <p className="text-muted-foreground">
                {firstName ? `Olá, ${firstName}!` : "Olá, bem-vindo!"} Hoje é{" "}
                {formatFullDay(new Date())}.
              </p>
            </div>
            <Search />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {quickSearchOptions.map(({ title, imageUrl }) => (
            <Button key={title} variant="secondary" asChild>
              <Link href={`/barbershops?service=${encodeURIComponent(title)}`}>
                <Image src={imageUrl} width={16} height={16} alt="" />
                {title}
              </Link>
            </Button>
          ))}
        </div>

        {confirmed.length > 0 && (
          <section>
            <SectionTitle>Seus próximos horários</SectionTitle>
            <div className="grid gap-3 md:grid-cols-2">
              {confirmed.map((booking) => (
                <BookingItem key={booking.id} booking={booking} />
              ))}
            </div>
          </section>
        )}

        <section>
          <SectionTitle>Barbearias</SectionTitle>
          <BarbershopGrid barbershops={barbershops} />
        </section>
      </main>
    </>
  );
};

export default Home;
