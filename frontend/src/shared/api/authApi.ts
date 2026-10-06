import { apiFetch } from "./apiClient";

export async function login(email: string, password: string) {
  return apiFetch("/auth/login", { method: "POST", body: { email, password } });
}

export async function register(email: string, password: string, name: string) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: { email, name, password },
  });
}
