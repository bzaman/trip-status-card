import { SharedTripStatusCard } from "./components/SharedTripStatusCard";


//  demo trip ids "trip_8821" or "trip_full" or "trip_error"

export default function App() {
  return (
    <main style={{ maxWidth: 420, marginBlock: 50, marginInline: "auto", padding: 16 }}>
      <SharedTripStatusCard tripId="trip_8821" />
    </main>
  );
}
