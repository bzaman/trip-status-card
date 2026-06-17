export type TripStatus = "forming" | "filling" | "full";

export interface Member {
  label: string;
}

export interface Trip {
  id: string;
  route: string;
  date: string;        // ISO date string, e.g. "2026-08-14"
  status: TripStatus;
  spacesTotal: number;
  spacesTaken: number;
  members: Member[];
}

export interface InterestPayload {
  tripId: string;
  fullName: string;
  email: string;
}

export interface InterestResponse {
  ok: true;
}