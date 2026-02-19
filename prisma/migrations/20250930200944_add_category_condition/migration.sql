-- CreateEnum
CREATE TYPE "public"."Category" AS ENUM ('SNKRS', 'CAPS', 'APPAREL');

-- CreateEnum
CREATE TYPE "public"."Condition" AS ENUM ('NEW', 'USED');

-- AlterTable
ALTER TABLE "public"."Product" ADD COLUMN     "category" "public"."Category" NOT NULL DEFAULT 'SNKRS',
ADD COLUMN     "condition" "public"."Condition" NOT NULL DEFAULT 'NEW';
