"use client";

import { SmartphoneIcon } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface PhoneItemProps {
  phone: string;
}

const PhoneItem = ({ phone }: PhoneItemProps) => {
  const handleCopyPhoneClick = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      toast.success("Telefone copiado com sucesso!");
    } catch {
      toast.error("Não foi possível copiar o telefone.");
    }
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <SmartphoneIcon className="text-primary" size={18} aria-hidden />
        <a
          href={`tel:+55${phone.replace(/\D/g, "")}`}
          className="text-sm underline-offset-4 hover:underline"
        >
          {phone}
        </a>
      </div>
      <Button
        variant="outline"
        size="sm"
        aria-label={`Copiar o telefone ${phone}`}
        onClick={handleCopyPhoneClick}
      >
        Copiar
      </Button>
    </div>
  );
};

export default PhoneItem;
