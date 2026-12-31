import Image from "next/image";
import Link from "next/link";
import SidebarSheet from "./sidebar-sheet";

const Header = () => (
  <header className="bg-card border-b">
    <div className="mx-auto flex max-w-5xl items-center justify-between p-5">
      <Link href="/">
        <Image alt="FSW Barber" src="/Logo.png" height={20} width={120} />
      </Link>
      <SidebarSheet />
    </div>
  </header>
);

export default Header;
