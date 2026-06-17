import { http, HttpResponse } from "msw";
import type { Trip } from "../types/trip";

const trip: Trip = {
  id: "trip_8821",
  route: "London to Nice",
  date: "2026-08-14",
  status: "filling",
  spacesTotal: 6,
  spacesTaken: 4,
  members: [
    { label: "Founder" },
    { label: "Member 1" },
    { label: "Member 2" },
    { label: "Member 3" },
  ],
};

export const handlers = [
  // GET trip. Two special ids let us demo the other states on demand.
  http.get("/api/trip/:id", ({ params }) => {
    const { id } = params;

    if (id === "trip_error") {
      return new HttpResponse(null, { status: 500 });
    }
    if (id === "trip_full") {
      return HttpResponse.json({
        ...trip,
        id: "trip_full",
        status: "full",
        spacesTaken: 6,
      });
    }
    return HttpResponse.json(trip);
  }),

  // POST interest. Fails for a trigger email so we can demo failure + retry.
  http.post("/api/interest", async ({ request }) => {
    const body = (await request.json()) as { email?: string };

    // Small artificial delay so the in-flight state is visible.
    await new Promise((r) => setTimeout(r, 600));

    if (body.email === "fail@example.com") {
      return new HttpResponse(JSON.stringify({ ok: false }), { status: 500 });
    }
    return HttpResponse.json({ ok: true });
  }),
];