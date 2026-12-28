"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function LoginButton() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function signIn() {
    setPending(true);
    setError("");

    const result = await authClient.signIn.social({
      provider: "github",
      callbackURL: "/admin",
    });

    if (result.error) {
      setError(result.error.message ?? "GitHub sign-in could not be started.");
      setPending(false);
    }
  }

  return (
    <div>
      <button className="admin-login-button" disabled={pending} onClick={signIn} type="button">
        {pending ? "Redirecting…" : "Continue with GitHub"}
        <span aria-hidden="true">↗</span>
      </button>
      {error ? <p className="admin-form-error" role="alert">{error}</p> : null}
    </div>
  );
}
