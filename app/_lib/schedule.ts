// Regras de horário das barbearias. Tudo é calculado no fuso do Brasil, e não
// no do servidor (UTC em produção) nem no do navegador do cliente.
const TIME_ZONE = "America/Sao_Paulo";
const UTC_OFFSET = "-03:00"; // sem horário de verão desde 2019

// 08:00 até 18:00, de 30 em 30 minutos
export const TIME_LIST = Array.from({ length: 21 }, (_, i) => {
  const minutes = 8 * 60 + i * 30;
  const hour = String(Math.floor(minutes / 60)).padStart(2, "0");
  return `${hour}:${String(minutes % 60).padStart(2, "0")}`;
});

/** Até quantos dias à frente o cliente pode reservar. */
export const MAX_DAYS_AHEAD = 60;

/** Converte dia ("2026-01-31") e horário ("09:30") no instante exato. */
export const toBookingDate = (day: string, time: string) =>
  new Date(`${day}T${time}:00${UTC_OFFSET}`);

export const isValidDay = (day: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = new Date(`${day}T00:00:00Z`);
  // o segundo teste recusa datas como 2026-02-31, que o JS "corrige"
  return !isNaN(date.getTime()) && date.toISOString().startsWith(day);
};

export const getDayRange = (day: string) => {
  const start = toBookingDate(day, "00:00");
  return { start, end: new Date(start.getTime() + 24 * 60 * 60 * 1000) };
};

/** O horário ainda não passou e está dentro do prazo de antecedência. */
export const isBookable = (date: Date, now = new Date()) =>
  date > now &&
  date.getTime() <= now.getTime() + MAX_DAYS_AHEAD * 24 * 60 * 60 * 1000;

/** Horários do dia que podem ser reservados e não estão ocupados. */
export const getAvailableTimes = (
  day: string,
  bookedDates: Date[],
  now = new Date(),
) => {
  const booked = new Set(bookedDates.map((date) => date.getTime()));
  return TIME_LIST.filter((time) => {
    const date = toBookingDate(day, time);
    return isBookable(date, now) && !booked.has(date.getTime());
  });
};

const formatter = (options: Intl.DateTimeFormatOptions) => {
  const intl = new Intl.DateTimeFormat("pt-BR", {
    ...options,
    timeZone: TIME_ZONE,
  });
  return (date: Date) => intl.format(date);
};

export const formatMonth = formatter({ month: "long" });
export const formatDayNumber = formatter({ day: "2-digit" });
export const formatDay = formatter({ day: "numeric", month: "long" });
export const formatTime = formatter({ hour: "2-digit", minute: "2-digit" });
export const formatFullDay = formatter({
  weekday: "long",
  day: "numeric",
  month: "long",
});
