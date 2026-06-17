import { useState } from "react";
import { submitInterest } from "../api/interest";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function useInterestForm(tripId: string) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const isValid =
    fullName.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  async function submit() {
    // Double-submit guard: if a request is already running, do nothing.
    if (status === "submitting") return;
    if (!isValid) return;

    setStatus("submitting");
    try {
      await submitInterest({ tripId, fullName: fullName.trim(), email: email.trim() });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setFullName("");
    setEmail("");
    setStatus("idle");
  }

  return {
    fullName,
    email,
    status,
    isValid,
    setFullName,
    setEmail,
    submit,
    reset,
  };
}