"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { deleteBooking } from "../_actions/delete-booking";
import type { UserBooking } from "../_data/get-user-bookings";
import { formatDayNumber, formatMonth, formatTime } from "../_lib/schedule";
import BookingSummary from "./booking-summary";
import PhoneItem from "./phone-item";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

const BookingItem = ({ booking }: { booking: UserBooking }) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isCancelling, startCancelling] = useTransition();
  const { barbershop, service, date, isConfirmed } = booking;

  const handleCancelBooking = () =>
    startCancelling(async () => {
      try {
        await deleteBooking(booking.id);
        setIsSheetOpen(false);
        toast.success("Reserva cancelada com sucesso!");
      } catch (error) {
        console.error(error);
        toast.error("Erro ao cancelar reserva. Tente novamente.");
      }
    });

  const statusBadge = (
    <Badge className="w-fit" variant={isConfirmed ? "default" : "secondary"}>
      {isConfirmed ? "Confirmado" : "Finalizado"}
    </Badge>
  );

  return (
    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <SheetTrigger className="focus-visible:ring-ring w-full rounded-xl text-left outline-none focus-visible:ring-2">
        <Card className="hover:bg-accent/50 flex-row justify-between gap-0 py-0 transition-colors">
          <div className="flex min-w-0 flex-col gap-2 p-5">
            {statusBadge}
            <h3 className="font-semibold">{service.name}</h3>
            <div className="flex items-center gap-2">
              <Avatar className="size-6">
                <AvatarImage src={barbershop.imageUrl} alt="" />
              </Avatar>
              <p className="truncate text-sm">{barbershop.name}</p>
            </div>
          </div>
          <div className="flex w-28 shrink-0 flex-col items-center justify-center border-l">
            <p className="text-sm capitalize">{formatMonth(date)}</p>
            <p className="text-2xl">{formatDayNumber(date)}</p>
            <p className="text-sm">{formatTime(date)}</p>
          </div>
        </Card>
      </SheetTrigger>

      <SheetContent className="w-[85%] gap-0 overflow-y-auto">
        <SheetHeader className="px-5">
          <SheetTitle>Informações da reserva</SheetTitle>
        </SheetHeader>

        <div className="space-y-6 px-5">
          <div className="relative flex h-44 items-end p-4">
            <Image
              alt=""
              src="/map.png"
              fill
              sizes="384px"
              className="rounded-xl object-cover"
            />
            <Card className="relative w-full flex-row items-center gap-3 px-4 py-3">
              <Avatar>
                <AvatarImage src={barbershop.imageUrl} alt="" />
              </Avatar>
              <div className="min-w-0">
                <h3 className="truncate font-bold">{barbershop.name}</h3>
                <p className="truncate text-xs">{barbershop.address}</p>
              </div>
            </Card>
          </div>

          {statusBadge}
          <BookingSummary
            barbershop={barbershop}
            service={service}
            selectedDate={date}
          />

          <div className="space-y-3">
            {barbershop.phones.map((phone) => (
              <PhoneItem key={phone} phone={phone} />
            ))}
          </div>
        </div>

        <SheetFooter className="flex-row gap-3 p-5">
          <SheetClose asChild>
            <Button variant="outline" className="flex-1">
              Voltar
            </Button>
          </SheetClose>

          {isConfirmed && (
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="destructive"
                  className="flex-1"
                  disabled={isCancelling}
                >
                  {isCancelling ? "Cancelando..." : "Cancelar reserva"}
                </Button>
              </DialogTrigger>
              <DialogContent className="w-[90%]">
                <DialogHeader>
                  <DialogTitle>Cancelar esta reserva?</DialogTitle>
                  <DialogDescription>
                    O horário será liberado para outros clientes. Essa ação não
                    pode ser desfeita.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="flex-row gap-3">
                  <DialogClose asChild>
                    <Button variant="secondary" className="flex-1">
                      Manter reserva
                    </Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button
                      variant="destructive"
                      className="flex-1"
                      onClick={handleCancelBooking}
                    >
                      Cancelar reserva
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default BookingItem;
