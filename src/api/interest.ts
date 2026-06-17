import { apiFetch } from "./client";
import type { InterestPayload, InterestResponse } from "../types/trip";

export function submitInterest(
  payload: InterestPayload,
): Promise<InterestResponse> {
  return apiFetch<InterestResponse>("/api/interest", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}