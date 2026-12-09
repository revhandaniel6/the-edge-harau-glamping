import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProductForm from "../ProductForm";

export const metadata: Metadata = { title: "Edit Produk" };

type Props = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!product) notFound();
  return (
    <div className="space-y-6">
      <Link href="/admin/produk" className="text-sm text-forest underline">← Kembali ke daftar produk</Link>
      <h1 className="font-display text-3xl font-bold text-forest-dark">Edit: {product.name}</h1>
      <ProductForm product={product} categories={categories} />
    </div>
  );
}
