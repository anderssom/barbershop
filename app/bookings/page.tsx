import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import BookingItem from "../_components/booking-item";
import GoogleSignInButton from "../_components/google-sign-in-button";
import Header from "../_components/header";
import SectionTitle from "../_components/section-title";
import { getUserBookings } from "../_data/get-user-bookings";
import { authOptions } from "../_lib/auth";

export const metadata: Metadata = { title: "Agendamentos" };

const Bookings = async () => {
  const session = await getServerSession(authOptions);
  const { confirmed, concluded } = await getUserBookings();
  const sections = [
    { title: "Confirmados", bookings: confirmed },
    { title: "Finalizados", bookings: concluded },
  ].filter(({ bookings }) => bookings.length > 0);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl space-y-6 p-5">
        <h1 className="text-xl font-bold">Agendamentos</h1>

        {!session?.user && (
          <div className="space-y-4">
            <p>Faça login para ver seus agendamentos.</p>
            <GoogleSignInButton />
          </div>
        )}

        {session?.user && sections.length === 0 && (
          <p className="text-muted-foreground">
            Você ainda não tem agendamentos.
          </p>
        )}

        {sections.map(({ title, bookings }) => (
          <section key={title}>
            <SectionTitle>{title}</SectionTitle>
            <div className="grid gap-3 md:grid-cols-2">
              {bookings.map((booking) => (
                <BookingItem key={booking.id} booking={booking} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
};

export default Bookings;
