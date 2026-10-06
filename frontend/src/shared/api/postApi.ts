import { apiFetch } from "./apiClient";

export async function deletePost(postId: number) {
  return apiFetch(`/posts/${postId}`, {
    method: "DELETE",
  });
}
export async function editPost(postId: number) {
  return apiFetch(`/posts/${postId}`, {
    method: "PATCH",
  });
}
