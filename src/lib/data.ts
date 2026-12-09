import "server-only";
import { cache } from "react";
import { prisma } from "./prisma";
import { DEFAULT_BUSINESS, DEFAULT_HOURS, type BusinessData } from "./defaults";

export const getBusinessInfo = cache(async (): Promise<BusinessData> => {
  const info = await prisma.businessInfo.findUnique({ where: { id: 1 } });
  if (!info) return DEFAULT_BUSINESS;
  return {
    name: info.name,
    tagline: info.tagline,
    description: info.description,
    address: info.address,
    mapsShareUrl: info.mapsShareUrl,
    mapsListingUrl: info.mapsListingUrl,
    latitude: info.latitude,
    longitude: info.longitude,
    whatsapp1: info.whatsapp1,
    whatsapp2: info.whatsapp2 ?? "",
    instagramUrl: info.instagramUrl ?? "",
    tiktokUrl: info.tiktokUrl ?? "",
    checkInTime: info.checkInTime,
    checkOutTime: info.checkOutTime,
    receptionNote: info.receptionNote,
    googleRating: info.googleRating ?? 0,
    googleReviewCount: info.googleReviewCount ?? 0,
    priceDisclaimer: info.priceDisclaimer,
  };
});

export const getOpeningHours = cache(async () => {
  const rows = await prisma.openingHour.findMany({ orderBy: { dayOfWeek: "asc" } });
  return rows.length ? rows : DEFAULT_HOURS;
});

export const getCategories = cache(async () =>
  prisma.category.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] })
);

export async function getProducts(opts: { category?: string; q?: string; featured?: boolean } = {}) {
  const q = opts.q?.trim();
  return prisma.product.findMany({
    where: {
      isActive: true,
      ...(opts.featured ? { isFeatured: true } : {}),
      ...(opts.category ? { category: { slug: opts.category } } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q, mode: "insensitive" } },
              { shortDescription: { contains: q, mode: "insensitive" } },
              { description: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    include: { category: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export const getProductBySlug = cache(async (slug: string) =>
  prisma.product.findFirst({ where: { slug, isActive: true }, include: { category: true } })
);

export async function getBookableProducts() {
  return prisma.product.findMany({
    where: { isActive: true, isBookable: true },
    select: { id: true, name: true, slug: true, priceWeekday: true, priceWeekend: true, capacity: true, priceLabel: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getGallery() {
  return prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
}
