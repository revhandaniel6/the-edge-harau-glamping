import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ProductForm from "../ProductForm";

export const metadata: Metadata = { title: "Tambah Produk" };

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="space-y-6">
      <Link href="/admin/produk" className="text-sm text-forest underline">← Kembali ke daftar produk</Link>
      <h1 className="font-display text-3xl font-bold text-forest-dark">Tambah produk</h1>
      {categories.length === 0 ? (
        <p className="card p-6 text-sm">Buat kategori terlebih dahulu di menu Kategori.</p>
      ) : (
        <ProductForm categories={categories} />
      )}
    </div>
  );
}
