import type { AuthResult, User } from "@/types/auth";

const DEMO_PASSWORD = "mamabear123";

export async function login(email: string, password: string): Promise<AuthResult> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  if (!email || password !== DEMO_PASSWORD) throw new Error("Email atau password belum sesuai.");
  const user: User = { id: "demo-user", name: email.split("@")[0], email };
  return { user, token: "mock-token" };
}

export async function register(name: string, email: string, password: string): Promise<AuthResult> {
  if (!name || !email || password.length < 8) throw new Error("Lengkapi data dengan benar (password minimal 8 karakter).");
  return { user: { id: `user-${Date.now()}`, name, email }, token: "mock-token" };
}
