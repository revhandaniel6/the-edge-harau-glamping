import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import AdminNav from "./AdminNav";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="lg:flex">
      <aside className="border-b border-stone-200 bg-forest-dark text-white lg:min-h-dvh lg:w-64 lg:shrink-0 lg:border-b-0">
        <div className="flex items-center justify-between px-5 py-4 lg:block">
          <Link href="/admin" className="font-display text-lg font-bold">
            The Edge <span className="text-lamp">Admin</span>
          </Link>
          <p className="hidden truncate text-xs text-canvas lg:mt-1 lg:block">{session.user.email}</p>
        </div>
        <AdminNav />
        <div className="flex gap-2 px-5 pb-4 lg:mt-6 lg:flex-col">
          <Link href="/" target="_blank" className="text-sm text-canvas underline">
            Lihat website
          </Link>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/admin/login" });
            }}
          >
            <button type="submit" className="text-sm text-canvas underline">
              Keluar
            </button>
          </form>
        </div>
      </aside>
      <main id="konten" className="flex-1 px-4 py-6 sm:px-8">
        {children}
      </main>
    </div>
  );
}
