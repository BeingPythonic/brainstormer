import type {
  CreateRoomRequest,
  CreateRoomResponse,
  GetRoomResponse,
  JoinRoomResponse
} from "@contracts/rooms";
import { API_BASE_URL } from "../env";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init
  });

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    const message = (body && (body.error as string)) || res.statusText;
    throw new Error(message);
  }

  return body as T;
}

export const api = {
  createRoom: (payload: CreateRoomRequest) =>
    request<CreateRoomResponse>("/rooms", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  getRoomById: (id: string) => request<GetRoomResponse>(`/rooms/${id}`),

  getRoomByCode: (code: string) =>
    request<JoinRoomResponse>(`/rooms/code/${encodeURIComponent(code)}`),

  deactivateRoom: (id: string) =>
    request<GetRoomResponse>(`/rooms/${id}/deactivate`, { method: "POST" })
};
