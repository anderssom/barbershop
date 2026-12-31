import Link from "next/link";
import Header from "./_components/header";
import { Button } from "./_components/ui/button";

const NotFound = () => (
  <>
    <Header />
    <main className="mx-auto max-w-5xl space-y-4 p-5">
      <h1 className="text-xl font-bold">Página não encontrada</h1>
      <p>O endereço pode ter mudado ou a barbearia não existe mais.</p>
      <Button asChild>
        <Link href="/">Voltar para o início</Link>
      </Button>
    </main>
  </>
);

export default NotFound;
