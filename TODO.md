# Barbershop App Fix TODO

## Status: In Progress

### [x] Step 1: Fix getServerSession import error in app/page.tsx ✅

### [x] Step 2: Fix PrismaClientInitializationError in app/\_lib/prisma.ts ✅

### [x] Step 3: Diagnose DB query error

- Error: 'FATAL: Tenant or user not found' on barbershop.findMany()
- Cause: Postgres RLS/multi-tenant policies require session/tenant context.

### [ ] Step 4: Fix DB access / setup

- Read prisma/schema.prisma for models/policies.
- Run migrations: `npx prisma migrate dev` or `db push`.
- Seed data: `npx prisma db seed`.
- Fix RLS: Add session.user context to queries OR disable for dev.
- Add .env vars for NextAuth.

### [ ] Step 5: Final test & complete

**Next action:** Analyze schema.prisma
