import type { Metadata } from "next";
import { auth } from "@/auth";
import AdminForm from "../AdminForm";
import { changePassword } from "../actions";

export const metadata: Metadata = { title: "Akun" };

export default async function AccountPage() {
  const session = await auth();
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-forest-dark">Akun</h1>
      <p className="text-sm text-stone-700">Login sebagai <strong>{session?.user?.email}</strong></p>
      <AdminForm action={changePassword} submitLabel="Ganti password" className="card max-w-md p-5" resetOnSuccess>
        <div>
          <label htmlFor="currentPassword" className="label">Password lama</label>
          <input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" required className="input" />
        </div>
        <div>
          <label htmlFor="newPassword" className="label">Password baru (min. 10 karakter)</label>
          <input id="newPassword" name="newPassword" type="password" autoComplete="new-password" minLength={10} required className="input" />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="label">Ulangi password baru</label>
          <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" required className="input" />
        </div>
      </AdminForm>
    </div>
  );
}
