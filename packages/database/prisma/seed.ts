import { Prisma, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.$transaction(async (tx) => {
    const organization = await tx.organization.upsert({
      where: { slug: "proximity-wifi-demo" },
      update: {
        name: "PROXIMITY WIFI Demo",
        status: "ACTIVE",
        timezone: "Asia/Jakarta",
      },
      create: {
        name: "PROXIMITY WIFI Demo",
        slug: "proximity-wifi-demo",
        status: "ACTIVE",
        timezone: "Asia/Jakarta",
      },
    });

    const merchant = await tx.merchant.upsert({
      where: {
        organizationId_slug: {
          organizationId: organization.id,
          slug: "kedai-nusantara",
        },
      },
      update: {
        name: "Kedai Nusantara",
        category: "FOOD_BEVERAGE",
        description: "Merchant demo PROXIMITY WIFI di Cimahpar, Bogor.",
        status: "ACTIVE",
        currency: "IDR",
      },
      create: {
        organizationId: organization.id,
        name: "Kedai Nusantara",
        slug: "kedai-nusantara",
        category: "FOOD_BEVERAGE",
        description: "Merchant demo PROXIMITY WIFI di Cimahpar, Bogor.",
        status: "ACTIVE",
        currency: "IDR",
      },
    });

    const locationName = "Kedai Nusantara - Cimahpar";

    const locationData = {
      name: locationName,
      address: "Cimahpar Stoneyard Blok E No 1, Cimahpar, Bogor Utara 16155",
      city: "Bogor",
      province: "Jawa Barat",
      latitude: new Prisma.Decimal("-6.5812778"),
      longitude: new Prisma.Decimal("106.8305000"),
      googleMapsUrl: "https://www.google.com/maps/place/6%C2%B034'52.6%22S+106%C2%B049'49.8%22E/@-6.5812638,106.8279342,17z/data=!3m1!4b1!4m4!3m3!8m2!3d-6.5812638!4d106.8305091",
      operatingHours: {
        timezone: "Asia/Jakarta",
        days: Object.fromEntries(
          ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
            .map((day) => [
              day,
              { open: "08:00", close: "24:00", closed: false },
            ]),
        ),
      } satisfies Prisma.InputJsonObject,
      status: "ACTIVE" as const,
    };

    const existingLocation = await tx.merchantLocation.findFirst({
      where: { merchantId: merchant.id, name: locationName },
    });

    const location = existingLocation
      ? await tx.merchantLocation.update({
          where: { id: existingLocation.id },
          data: locationData,
        })
      : await tx.merchantLocation.create({
          data: { merchantId: merchant.id, ...locationData },
        });

    const promotionName = "BOGO 50% - Kedai Nusantara";

    const promotionRules = {
      buyQuantity: 1,
      getQuantity: 1,
      getDiscountPercent: 50,
      couponValidityMinutes: 30,
      maxRedemptionsPerCustomer: 1,
      description: "Beli 1 produk, diskon 50% untuk produk kedua.",
    } satisfies Prisma.InputJsonObject;

    const existingPromotion = await tx.promotion.findFirst({
      where: { merchantId: merchant.id, name: promotionName },
    });

    const promotionData = {
      locationId: location.id,
      description: "Promosi demo BOGO: beli 1 produk, diskon 50% untuk produk kedua.",
      type: "BOGO" as const,
      status: "ACTIVE" as const,
      rewardValue: new Prisma.Decimal("50"),
      durationMinutes: 30,
      maxCoupons: 20,
      rules: promotionRules,
    };

    const promotion = existingPromotion
      ? await tx.promotion.update({
          where: { id: existingPromotion.id },
          data: promotionData,
        })
      : await tx.promotion.create({
          data: {
            merchantId: merchant.id,
            name: promotionName,
            ...promotionData,
          },
        });

    console.log("SEED BERHASIL");
    console.log({
      organization: organization.name,
      merchant: merchant.name,
      location: location.name,
      latitude: location.latitude.toString(),
      longitude: location.longitude.toString(),
      promotion: promotion.name,
      status: promotion.status,
      maxCoupons: promotion.maxCoupons,
      durationMinutes: promotion.durationMinutes,
    });
  });
}

main()
  .catch((error) => {
    console.error("Seed gagal:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
