import { apiFetch } from "./apiClient";

export async function follow(followingId: number) {
  return apiFetch(`/users/${followingId}/follow`, {
    method: "POST",
  });
}
