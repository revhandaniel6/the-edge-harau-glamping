"use client";

import { startTransition, useActionState } from "react";
import type { FormState } from "./actions";

/** Form generik admin: menampilkan pesan sukses/error dari server action. */
export default function AdminForm({
  action,
  children,
  submitLabel = "Simpan",
  className = "",
  resetOnSuccess = false,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  children: React.ReactNode;
  submitLabel?: string;
  className?: string;
  resetOnSuccess?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  return (
    <form
      // onSubmit manual agar isian tidak di-reset otomatis oleh React saat ada error
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => formAction(fd));
      }}
      className={`space-y-4 ${className}`}
      key={resetOnSuccess && state?.ok ? String(Date.now()) : "form"}
    >
      {state?.message && (
        <p role={state.ok ? "status" : "alert"} className={`rounded-xl p-3 text-sm ${state.ok ? "bg-green-50 text-green-900" : "bg-red-50 text-red-800"}`}>
          {state.message}
        </p>
      )}
      {state?.errors && Object.keys(state.errors).length > 0 && (
        <ul className="list-inside list-disc rounded-xl bg-red-50 p-3 text-sm text-red-800">
          {Object.entries(state.errors).map(([k, v]) => (
            <li key={k}>{v}</li>
          ))}
        </ul>
      )}
      {children}
      <button type="submit" className="btn-primary" disabled={pending}>
        {pending ? "Menyimpan…" : submitLabel}
      </button>
    </form>
  );
}
