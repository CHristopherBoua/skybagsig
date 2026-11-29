"use client";

import { useState, type FormEvent } from "react";

/** Inline newsletter form (footer). No backend yet: validates and confirms locally. */
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "invalid" | "done">("idle");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Native email check (same rule as <input type="email">), trimmed.
    const valid = e.currentTarget.checkValidity() && email.trim().length > 0;
    setStatus(valid ? "done" : "invalid");
  };

  if (status === "done") {
    return (
      <div className="nl-done" role="status">
        <b>Merci, c&apos;est noté ✓</b>
        <span>Démonstration : aucune adresse n&apos;est encore enregistrée ni envoyée.</span>
      </div>
    );
  }

  return (
    <form className="nl-form" onSubmit={onSubmit} noValidate>
      <label htmlFor="nl-email" className="sr-only">
        Adresse e-mail
      </label>
      <input
        id="nl-email"
        type="email"
        required
        autoComplete="email"
        placeholder="Votre adresse e-mail"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (status === "invalid") setStatus("idle");
        }}
        aria-invalid={status === "invalid"}
        aria-describedby="nl-help"
      />
      <button type="submit">S&apos;abonner</button>
      <p id="nl-help" className={`nl-help ${status === "invalid" ? "error" : ""}`}>
        {status === "invalid" ? "Saisissez une adresse e-mail valide." : "Sans spam, désinscription en un clic."}
      </p>
    </form>
  );
}
