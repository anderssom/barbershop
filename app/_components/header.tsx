import Link from "next/link";
import Logo from "./logo";
import SidebarSheet from "./sidebar-sheet";
import { Button } from "./ui/button";

const Header = () => (
  <header className="bg-card border-b">
    <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
      <Link
        href="/"
        className="focus-visible:ring-ring rounded-sm outline-none focus-visible:ring-2"
      >
        <Logo />
      </Link>
      <nav className="flex items-center gap-2">
        <Button variant="ghost" className="hidden sm:inline-flex" asChild>
          <Link href="/bookings">Agendamentos</Link>
        </Button>
        <SidebarSheet />
      </nav>
    </div>
  </header>
);

export default Header;
