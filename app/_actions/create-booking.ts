"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { authOptions } from "../_lib/auth";
import { db } from "../_lib/prisma";
import {
  isBookable,
  isValidDay,
  TIME_LIST,
  toBookingDate,
} from "../_lib/schedule";

const createBookingSchema = z.object({
  serviceId: z.uuid(),
  day: z.string().refine(isValidDay),
  time: z.string().refine((time) => TIME_LIST.includes(time)),
});

type CreateBookingResult = { ok: true } | { ok: false; message: string };

export const createBooking = async (
  params: z.infer<typeof createBookingSchema>,
): Promise<CreateBookingResult> => {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return { ok: false, message: "Faça login para reservar." };
  }

  const parsed = createBookingSchema.safeParse(params);
  if (!parsed.success) {
    return { ok: false, message: "Dados da reserva inválidos." };
  }

  const { serviceId, day, time } = parsed.data;
  const date = toBookingDate(day, time);
  if (!isBookable(date)) {
    return { ok: false, message: "Esse horário não está disponível." };
  }

  const service = await db.barbershopService.findUnique({
    where: { id: serviceId },
    select: { barbershopId: true },
  });
  if (!service) {
    return { ok: false, message: "Serviço não encontrado." };
  }

  const { barbershopId } = service;
  const created = await db.$transaction(async (tx) => {
    // Trava o horário desta barbearia até o fim da transação, para que dois
    // clientes não consigam reservá-lo ao mesmo tempo.
    const slot = `${barbershopId}:${date.toISOString()}`;
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${slot}, 0))`;

    const taken = await tx.booking.findFirst({
      where: { date, service: { barbershopId } },
      select: { id: true },
    });
    if (taken) return false;

    await tx.booking.create({
      data: { serviceId, date, userId: session.user.id },
    });
    return true;
  });

  if (!created) {
    return { ok: false, message: "Esse horário acabou de ser reservado." };
  }

  revalidatePath("/");
  revalidatePath("/bookings");
  return { ok: true };
};
