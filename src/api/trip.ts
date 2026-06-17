import { apiFetch } from "./client";
import type { Trip } from "../types/trip";

export function getTrip(id: string): Promise<Trip> {
  return apiFetch<Trip>(`/api/trip/${id}`);
}