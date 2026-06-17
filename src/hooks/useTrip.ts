import { useCallback, useEffect, useState } from "react";
import { getTrip } from "../api/trip";
import type { Trip } from "../types/trip";

type TripState =
  | { kind: "loading" }
  | { kind: "error" }
  | { kind: "loaded"; trip: Trip };

export function useTrip(id: string) {
  const [state, setState] = useState<TripState>({ kind: "loading" });
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getTrip(id)
      .then((trip) => {
        if (!cancelled) setState({ kind: "loaded", trip });
      })
      .catch(() => {
        if (!cancelled) setState({ kind: "error" });
      });

    return () => {
      cancelled = true;
    };
  }, [id, retryCount]);

  const retry = useCallback(() => {
    setState({ kind: "loading" });
    setRetryCount(c => c + 1);
  }, []);

  return { state, retry };
}
