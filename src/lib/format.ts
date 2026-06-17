import type { TripStatus } from "../types/trip";

// Sentence case label, per the spec.
export function statusLabel(status: TripStatus): string {
  switch (status) {
    case "forming":
      return "Forming";
    case "filling":
      return "Filling";
    case "full":
      return "Full";
  }
}

export function spacesText(taken: number, total: number): string {
  // Spec says use the word "spaces", not "seats".
  return `${taken} of ${total} spaces taken`;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}