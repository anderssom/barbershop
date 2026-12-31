import { formatPrice } from "../_lib/format-price";
import { formatDay, formatTime } from "../_lib/schedule";
import { Card } from "./ui/card";

interface BookingSummaryProps {
  service: { name: string; price: number };
  barbershop: { name: string };
  selectedDate: Date;
}

const BookingSummary = ({
  service,
  barbershop,
  selectedDate,
}: BookingSummaryProps) => {
  const rows = [
    ["Data", formatDay(selectedDate)],
    ["Horário", formatTime(selectedDate)],
    ["Barbearia", barbershop.name],
  ];

  return (
    <Card className="gap-3 p-3">
      <div className="flex items-center justify-between font-bold">
        <h3>{service.name}</h3>
        <p className="text-sm">{formatPrice(service.price)}</p>
      </div>
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between text-sm">
          <p className="text-muted-foreground">{label}</p>
          <p>{value}</p>
        </div>
      ))}
    </Card>
  );
};

export default BookingSummary;
