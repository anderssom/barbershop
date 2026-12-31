"use client";

import Link from "next/link";
import { Button } from "./_components/ui/button";

const ErrorPage = ({ reset }: { reset: () => void }) => (
  <main className="mx-auto max-w-5xl space-y-4 p-5">
    <h1 className="font-display text-2xl">Não conseguimos abrir esta página</h1>
    <p>Pode ser uma falha passageira. Tente de novo em alguns instantes.</p>
    <div className="flex gap-3">
      <Button onClick={reset}>Tentar de novo</Button>
      <Button variant="secondary" asChild>
        <Link href="/">Voltar para o início</Link>
      </Button>
    </div>
  </main>
);

export default ErrorPage;
