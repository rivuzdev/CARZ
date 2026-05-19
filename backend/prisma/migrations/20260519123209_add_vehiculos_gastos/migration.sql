/*
  Warnings:

  - You are about to drop the column `brand` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `mileage` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `model` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `year` on the `Vehicle` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[patente]` on the table `Vehicle` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `anio` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `marca` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `modelo` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `patente` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `precioVenta` to the `Vehicle` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Combustible" AS ENUM ('NAFTA', 'DIESEL', 'HIBRIDO', 'ELECTRICO');

-- CreateEnum
CREATE TYPE "Transmision" AS ENUM ('MANUAL', 'AUTOMATICA');

-- CreateEnum
CREATE TYPE "VehiculoEstado" AS ENUM ('DISPONIBLE', 'RESERVADO', 'VENDIDO', 'EN_PREPARACION');

-- CreateEnum
CREATE TYPE "UbicacionVehiculo" AS ENUM ('SALON', 'TALLER', 'LAVADERO', 'DEPOSITO');

-- AlterTable
ALTER TABLE "Vehicle" DROP COLUMN "brand",
DROP COLUMN "mileage",
DROP COLUMN "model",
DROP COLUMN "price",
DROP COLUMN "status",
DROP COLUMN "year",
ADD COLUMN     "anio" INTEGER NOT NULL,
ADD COLUMN     "chasisVin" TEXT,
ADD COLUMN     "color" TEXT,
ADD COLUMN     "combustible" "Combustible" NOT NULL DEFAULT 'NAFTA',
ADD COLUMN     "costoTotal" DECIMAL(12,2),
ADD COLUMN     "estado" "VehiculoEstado" NOT NULL DEFAULT 'DISPONIBLE',
ADD COLUMN     "kilometraje" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "marca" TEXT NOT NULL,
ADD COLUMN     "modelo" TEXT NOT NULL,
ADD COLUMN     "patente" TEXT NOT NULL,
ADD COLUMN     "precioCompra" DECIMAL(12,2),
ADD COLUMN     "precioVenta" DECIMAL(12,2) NOT NULL,
ADD COLUMN     "puertas" INTEGER,
ADD COLUMN     "transmision" "Transmision" NOT NULL DEFAULT 'MANUAL',
ADD COLUMN     "ubicacion" "UbicacionVehiculo" NOT NULL DEFAULT 'SALON',
ADD COLUMN     "version" TEXT;

-- DropEnum
DROP TYPE "VehicleStatus";

-- CreateTable
CREATE TABLE "GastoVehiculo" (
    "id" SERIAL NOT NULL,
    "vehiculoId" INTEGER NOT NULL,
    "concepto" TEXT NOT NULL,
    "monto" DECIMAL(12,2) NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GastoVehiculo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_patente_key" ON "Vehicle"("patente");

-- AddForeignKey
ALTER TABLE "GastoVehiculo" ADD CONSTRAINT "GastoVehiculo_vehiculoId_fkey" FOREIGN KEY ("vehiculoId") REFERENCES "Vehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;
