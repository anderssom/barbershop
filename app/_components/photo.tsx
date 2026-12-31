"use client";

import { ScissorsIcon } from "lucide-react";
import Image, { ImageProps } from "next/image";
import { useState } from "react";

/** Imagem que preenche o elemento pai e mostra um ícone se a foto não abrir. */
const Photo = ({ alt, ...props }: Omit<ImageProps, "fill" | "onError">) => {
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return (
      <div className="bg-secondary text-muted-foreground absolute inset-0 flex items-center justify-center rounded-[inherit]">
        <ScissorsIcon aria-hidden />
      </div>
    );
  }
  return <Image {...props} alt={alt} fill onError={() => setHasFailed(true)} />;
};

export default Photo;
