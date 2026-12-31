"use server";

import { db } from "../_lib/prisma";
import { getAvailableTimes, getDayRange, isValidDay } from "../_lib/schedule";

interface FetchAvailableTimesParams {
  serviceId: string;
  day: string;
}

/** Devolve só os horários livres: as reservas em si não saem do servidor. */
export const fetchAvailableTimes = async ({
  serviceId,
  day,
}: FetchAvailableTimesParams) => {
  if (!isValidDay(day)) return [];

  const { start, end } = getDayRange(day);
  const bookings = await db.booking.findMany({
    where: {
      date: { gte: start, lt: end },
      service: {
        barbershop: { services: { some: { id: String(serviceId) } } },
      },
    },
    select: { date: true },
  });

  return getAvailableTimes(
    day,
    bookings.map((booking) => booking.date),
  );
};
