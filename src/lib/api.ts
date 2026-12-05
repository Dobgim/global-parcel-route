// Frontend API client for the Global Parcel Route backend.
// In dev, requests go to /api and Vite proxies them to the Node server.
// In production, set VITE_API_URL to your deployed backend's URL.

const BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

const TOKEN_KEY = "gpr_admin_token";

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* ignore storage errors */
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE}/api${path}`, { ...options, headers });
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data as T;
}

// ---- Types ----
export interface TrackEvent {
  id: string;
  status: string;
  location: string;
  note: string;
  timestamp: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  service: string;
  status: string;
  senderName: string;
  receiverName: string;
  receiverEmail: string;
  origin: string;
  destination: string;
  weight: string;
  estimatedDelivery: string;
  note: string;
  events: TrackEvent[];
  createdAt: string;
  updatedAt: string;
}

export interface PublicShipment {
  trackingNumber: string;
  status: string;
  service: string;
  origin: string;
  destination: string;
  estimatedDelivery: string;
  receiverName: string;
  updatedAt: string;
  events: TrackEvent[];
}

// ---- Public ----
export function trackShipment(number: string) {
  return request<PublicShipment>(`/track/${encodeURIComponent(number)}`);
}

// ---- Auth ----
export async function login(username: string, password: string) {
  const data = await request<{ token: string; username: string }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  setToken(data.token);
  return data;
}

export function logout() {
  setToken(null);
}

export function isLoggedIn() {
  return Boolean(getToken());
}

// ---- Admin: shipments ----
export function listShipments() {
  return request<Shipment[]>("/shipments");
}

export function createShipment(payload: Partial<Shipment>) {
  return request<Shipment>("/shipments", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateShipment(id: string, payload: Partial<Shipment>) {
  return request<Shipment>(`/shipments/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteShipment(id: string) {
  return request<{ ok: boolean }>(`/shipments/${id}`, { method: "DELETE" });
}

export function addEvent(
  id: string,
  payload: { status: string; location?: string; note?: string; timestamp?: string }
) {
  return request<Shipment>(`/shipments/${id}/events`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function deleteEvent(id: string, eventId: string) {
  return request<Shipment>(`/shipments/${id}/events/${eventId}`, { method: "DELETE" });
}
