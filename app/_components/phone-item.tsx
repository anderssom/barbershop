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
    <div className="flex justify-between">
      {/* ESQUERDA */}
      <div className="flex items-center gap-2">
        <SmartphoneIcon />
        <p className="text-sm">{phone}</p>
      </div>
      {/* DIREITA */}
      <Button variant="outline" size="sm" onClick={handleCopyPhoneClick}>
        Copiar
      </Button>
    </div>
  );
};

export default PhoneItem;
