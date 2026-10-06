const BASE_URL = import.meta.env.VITE_API_URL;

interface ApiOptions {
  method?: string;
  body?: unknown;
}

export async function apiFetch(path: string, options: ApiOptions = {}) {
  const token = localStorage.getItem("token");
  const { method = "GET", body } = options;

  const headers: Record<string, string> = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  if (body) {
    headers["Content-Type"] = "application/json";
  }

  const newBody = body ? JSON.stringify(body) : undefined;

  const response = await fetch(`${BASE_URL}${path}`, {
    method: method,
    headers: headers,
    body: newBody,
  });
  if (response.ok === false) {
    const errorData = await response.json();
    throw new Error(errorData.error);
  }
  const data = await response.json();
  return data;
}
