import { apiFetch } from "./apiClient";

export async function toggleLike(postId: number) {
  return apiFetch(`/posts/${postId}/like`, {
    method: "POST",
  });
}
