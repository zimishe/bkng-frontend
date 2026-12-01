import { notifyError } from "./notifications";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function fail(message: string, status?: number): never {
  notifyError(message);
  throw new ApiError(message, status);
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  if (!API_URL) {
    fail("NEXT_PUBLIC_API_URL is not configured");
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      credentials: "include",
    });
  } catch {
    fail("Unable to connect to the server. Please try again.");
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    fail(
      typeof data?.message === "string" ? data.message : "Something went wrong",
      response.status,
    );
  }

  return data as T;
}

export function apiPost<T>(path: string, body: unknown): Promise<T> {
  return apiFetch<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
