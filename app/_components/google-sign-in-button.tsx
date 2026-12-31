"use client";

import { signIn } from "next-auth/react";
import Image from "next/image";
import { Button } from "./ui/button";

const GoogleSignInButton = () => (
  <Button
    variant="outline"
    className="font-bold"
    onClick={() => signIn("google")}
  >
    <Image alt="" src="/google.svg" width={18} height={18} />
    Entrar com o Google
  </Button>
);

export default GoogleSignInButton;
