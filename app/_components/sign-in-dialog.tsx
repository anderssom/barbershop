import GoogleSignInButton from "./google-sign-in-button";
import { DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

const SignInDialog = () => (
  <>
    <DialogHeader>
      <DialogTitle>Faça login na plataforma</DialogTitle>
      <DialogDescription>
        Conecte-se usando sua conta do Google.
      </DialogDescription>
    </DialogHeader>
    <GoogleSignInButton />
  </>
);

export default SignInDialog;
