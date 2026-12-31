-- CreateIndex
CREATE INDEX "BarbershopService_barbershopId_idx" ON "BarbershopService"("barbershopId");

-- CreateIndex
CREATE INDEX "Booking_userId_date_idx" ON "Booking"("userId", "date");

-- CreateIndex
CREATE INDEX "Booking_serviceId_date_idx" ON "Booking"("serviceId", "date");
