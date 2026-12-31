-- O Supabase expõe o schema public por uma API. Com RLS ativo e sem policies,
-- essa API não lê nem grava nada; o Prisma, dono das tabelas, segue normal.
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Account" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Session" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "VerificationToken" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Barbershop" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "BarbershopService" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Booking" ENABLE ROW LEVEL SECURITY;
