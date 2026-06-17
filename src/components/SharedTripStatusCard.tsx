import { useTrip } from "../hooks/useTrip";
import { statusLabel, spacesText, formatDate } from "../lib/format";
import { MemberList } from "./MemberList";
import { InterestForm } from "./InterestForm";
import { FullTripMessage } from "./FullTripMessage";

export function SharedTripStatusCard({ tripId }: { tripId: string }) {
  const { state, retry } = useTrip(tripId);

  if (state.kind === "loading") {
    return <div className="card">Loading trip...</div>;
  }

  if (state.kind === "error") {
    return (
      <div className="card">
        <p role="alert">We could not load this trip.</p>
        <button onClick={retry}>Retry</button>
      </div>
    );
  }

  const { trip } = state;

  return (
    <div className="card">
      <h2>{trip.route}</h2>
      <p className="date">{formatDate(trip.date)}</p>
      <p className="status">Status: {statusLabel(trip.status)}</p>
      <p className="spaces">{spacesText(trip.spacesTaken, trip.spacesTotal)}</p>

      <MemberList members={trip.members} />

      {trip.status === "full" ? (
        <FullTripMessage />
      ) : (
        <InterestForm tripId={trip.id} />
      )}
    </div>
  );
}