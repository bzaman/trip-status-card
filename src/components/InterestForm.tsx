import { useInterestForm } from "../hooks/useInterestForm";

export function InterestForm({ tripId }: { tripId: string }) {
  const f = useInterestForm(tripId);

  if (f.status === "success") {
    return (
      <div className="form-success">
        <p role="status">Thanks. Your interest has been registered.</p>
        <button onClick={f.reset}>Register another</button>
      </div>
    );
  }

  return (
    <div className="interest-form">
      <label>
        Full name
        <input
          value={f.fullName}
          onChange={(e) => f.setFullName(e.target.value)}
          disabled={f.status === "submitting"}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={f.email}
          onChange={(e) => f.setEmail(e.target.value)}
          disabled={f.status === "submitting"}
        />
      </label>

      {f.status === "error" && (
        <p className="form-error" role="alert">
          Something went wrong. Please try again.
        </p>
      )}

      <button
        onClick={f.submit}
        disabled={!f.isValid || f.status === "submitting"}
      >
        {f.status === "submitting" ? "Submitting..." : "Register interest"}
      </button>
    </div>
  );
}