"use client";
import { FormEvent, useState } from "react";
import Image from "next/image";
import { login } from "@/modules/online-store/services/auth-service";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    try {
      const r = await login(String(d.get("email")), String(d.get("password")));
      localStorage.setItem("mamabear-auth", JSON.stringify(r));
      setMessage(`Selamat datang, ${r.user.name}!`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Login gagal.");
    }
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#facbd8] p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-3xl bg-white p-8 shadow-sm"
      >
        <Image
          src="/Brand Identity/Logo Mamabear.png"
          alt="MamaBear"
          width={180}
          height={52}
          className="h-auto w-[160px]"
          priority
        />
        <h1 className="text-3xl font-bold text-[#6c4735]">Masuk ke akun</h1>
        <p className="text-sm text-[#6c4735]">
          Demo: password <b>mamabear123</b>
        </p>
        <label className="block text-sm font-medium text-[#6c4735]">
          Email
          <input
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-xl border p-3"
          />
        </label>
        <label className="block text-sm font-medium text-[#6c4735]">
          Password
          <div className="relative mt-2">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              required
              className="w-full rounded-xl border p-3 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={
                showPassword ? "Sembunyikan password" : "Tampilkan password"
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-lg text-[#6c4735] hover:bg-[#facbd8]"
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" size={19} />
              ) : (
                <Eye aria-hidden="true" size={19} />
              )}
            </button>
          </div>
        </label>
        <button className="w-full rounded-xl bg-[#d5557e] p-3 font-semibold text-black">
          Masuk
        </button>
        {message && (
          <p role="status" className="text-sm text-[#6c4735]">
            {message}
          </p>
        )}
      </form>
    </main>
  );
}
