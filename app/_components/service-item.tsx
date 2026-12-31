"use client";

import { addDays, format, startOfToday } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { createBooking } from "../_actions/create-booking";
import { fetchAvailableTimes } from "../_actions/get-available-times";
import { formatPrice } from "../_lib/format-price";
import { MAX_DAYS_AHEAD, toBookingDate } from "../_lib/schedule";
import BookingSummary from "./booking-summary";
import Photo from "./photo";
import SignInDialog from "./sign-in-dialog";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Card } from "./ui/card";
import { Dialog, DialogContent } from "./ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";

interface ServiceItemProps {
  service: {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    price: number;
  };
  barbershop: { name: string };
}

const ServiceItem = ({ service, barbershop }: ServiceItemProps) => {
  const { status } = useSession();
  const router = useRouter();
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>();
  // undefined = carregando
  const [times, setTimes] = useState<string[]>();
  const [isSaving, startSaving] = useTransition();
  const lastRequest = useRef(0);

  const day = selectedDay && format(selectedDay, "yyyy-MM-dd");

  const loadTimes = async (date: Date | undefined) => {
    // ignora respostas de um dia que o cliente já trocou
    const request = ++lastRequest.current;
    setSelectedDay(date);
    setSelectedTime(undefined);
    setTimes(undefined);
    if (!date) return;

    try {
      const available = await fetchAvailableTimes({
        serviceId: service.id,
        day: format(date, "yyyy-MM-dd"),
      });
      if (request === lastRequest.current) setTimes(available);
    } catch (error) {
      console.error(error);
      if (request !== lastRequest.current) return;
      setSelectedDay(undefined);
      toast.error("Erro ao buscar os horários. Tente novamente.");
    }
  };

  const handleSheetOpenChange = (open: boolean) => {
    setIsSheetOpen(open);
    if (!open) loadTimes(undefined);
  };

  const handleBookingClick = () =>
    status === "authenticated" ? setIsSheetOpen(true) : setIsSignInOpen(true);

  const handleCreateBooking = () =>
    startSaving(async () => {
      if (!day || !selectedTime) return;
      try {
        const result = await createBooking({
          serviceId: service.id,
          day,
          time: selectedTime,
        });
        if (!result.ok) {
          toast.error(result.message);
          await loadTimes(selectedDay);
          return;
        }
        handleSheetOpenChange(false);
        toast.success("Reserva criada com sucesso!", {
          action: {
            label: "Ver agendamentos",
            onClick: () => router.push("/bookings"),
          },
        });
      } catch (error) {
        console.error(error);
        toast.error("Erro ao criar reserva. Tente novamente.");
      }
    });

  return (
    <Card className="flex-row items-center gap-3 p-3">
      <div className="relative size-28 shrink-0 rounded-lg">
        <Photo
          alt=""
          src={service.imageUrl}
          sizes="112px"
          className="rounded-lg object-cover"
        />
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <h3 className="text-sm font-semibold">{service.name}</h3>
        <p className="text-muted-foreground text-sm">{service.description}</p>
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold">{formatPrice(service.price)}</p>
          <Button
            size="sm"
            onClick={handleBookingClick}
            disabled={status === "loading"}
            aria-label={`Reservar ${service.name}`}
          >
            Reservar
          </Button>
        </div>
      </div>

      <Sheet open={isSheetOpen} onOpenChange={handleSheetOpenChange}>
        <SheetContent className="w-[90%] gap-0 overflow-y-auto">
          <SheetHeader className="px-5">
            <SheetTitle>Fazer reserva</SheetTitle>
          </SheetHeader>

          <Calendar
            mode="single"
            locale={ptBR}
            selected={selectedDay}
            onSelect={loadTimes}
            startMonth={startOfToday()}
            endMonth={addDays(startOfToday(), MAX_DAYS_AHEAD)}
            disabled={{
              before: startOfToday(),
              after: addDays(startOfToday(), MAX_DAYS_AHEAD),
            }}
            className="border-y p-5"
          />

          {selectedDay && (
            <div className="border-b p-5" aria-live="polite">
              {!times && (
                <p className="text-muted-foreground text-sm">
                  Buscando horários...
                </p>
              )}
              {times?.length === 0 && (
                <p className="text-sm">
                  Não há horários disponíveis para este dia.
                </p>
              )}
              <div className="grid grid-cols-4 gap-2">
                {times?.map((time) => (
                  <Button
                    key={time}
                    size="sm"
                    variant={selectedTime === time ? "default" : "outline"}
                    aria-pressed={selectedTime === time}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {day && selectedTime && (
            <div className="p-5">
              <BookingSummary
                barbershop={barbershop}
                service={service}
                selectedDate={toBookingDate(day, selectedTime)}
              />
            </div>
          )}

          <SheetFooter className="p-5">
            <Button
              onClick={handleCreateBooking}
              disabled={!selectedTime || isSaving}
            >
              {isSaving ? "Reservando..." : "Confirmar"}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <Dialog open={isSignInOpen} onOpenChange={setIsSignInOpen}>
        <DialogContent className="w-[90%]">
          <SignInDialog />
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default ServiceItem;
