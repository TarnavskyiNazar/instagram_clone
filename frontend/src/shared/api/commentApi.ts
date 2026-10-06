import { apiFetch } from "./apiClient";

export async function toggleComment(postId: number) {
  return apiFetch(`/posts/${postId}/comments`, {
    method: "POST",
  });
}
