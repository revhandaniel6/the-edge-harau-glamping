import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Login Admin" };

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-12">
      <div className="card w-full max-w-sm p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-wood">The Edge Harau</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-forest-dark">Login Admin</h1>
        <p className="mt-1 text-sm text-stone-700">Masuk untuk mengelola website dan pesanan.</p>
        <LoginForm />
      </div>
    </main>
  );
}
