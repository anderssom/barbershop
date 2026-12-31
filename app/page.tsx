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
      <main className="mx-auto max-w-5xl space-y-6 p-5">
        <div>
          <h1 className="text-xl font-bold">
            {firstName ? `Olá, ${firstName}!` : "Olá, bem-vindo!"}
          </h1>
          <p className="text-muted-foreground first-letter:uppercase">
            {formatFullDay(new Date())}
          </p>
        </div>

        <Search />

        <div className="flex gap-3 overflow-x-auto [scrollbar-width:none]">
          {quickSearchOptions.map(({ title, imageUrl }) => (
            <Button key={title} variant="secondary" asChild>
              <Link href={`/barbershops?service=${encodeURIComponent(title)}`}>
                <Image src={imageUrl} width={16} height={16} alt="" />
                {title}
              </Link>
            </Button>
          ))}
        </div>

        {/* o PNG tem margem transparente; a escala a corta */}
        <div className="relative aspect-[7/3] max-w-md overflow-hidden rounded-xl">
          <Image
            alt="Agende nos melhores com FSW Barber"
            src="/banner-01.png"
            fill
            priority
            sizes="448px"
            className="scale-[1.13] object-cover"
          />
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
