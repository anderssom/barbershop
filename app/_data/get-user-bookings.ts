import { getServerSession } from "next-auth";
import { authOptions } from "../_lib/auth";
import { db } from "../_lib/prisma";

/** Reservas do usuário logado, separadas entre futuras e já realizadas. */
export const getUserBookings = async () => {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { confirmed: [], concluded: [] };

  const rows = await db.booking.findMany({
    where: { userId: session.user.id },
    include: { service: { include: { barbershop: true } } },
    orderBy: { date: "asc" },
  });

  const now = new Date();
  const bookings = rows.map(({ id, date, service }) => ({
    id,
    date,
    isConfirmed: date > now,
    // Decimal não pode ser enviado a client components
    service: { name: service.name, price: service.price.toNumber() },
    barbershop: {
      name: service.barbershop.name,
      address: service.barbershop.address,
      imageUrl: service.barbershop.imageUrl,
      phones: service.barbershop.phones,
    },
  }));

  return {
    confirmed: bookings.filter((booking) => booking.isConfirmed),
    concluded: bookings.filter((booking) => !booking.isConfirmed).reverse(),
  };
};

export type UserBooking = Awaited<
  ReturnType<typeof getUserBookings>
>["confirmed"][number];
