
"use client";

import { signIn } from "next-auth/react";

export default function LoginButton() {
  return (
    <button
      type="button"
      onClick={() => signIn("google", { redirectTo: "/" })}
      className="w-full rounded-lg border px-4 py-3 font-medium"
    >
      Continue with Google
    </button>
  );
}
