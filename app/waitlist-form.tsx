"use client";

import { useActionState } from "react";
import { joinWaitlist, type WaitlistState } from "./actions";

const initialState: WaitlistState = { status: "idle" };

export default function WaitlistForm() {
  const [state, action, pending] = useActionState(joinWaitlist, initialState);

  if (state.status === "success") {
    return (
      <div className="flex items-center gap-3 rounded-full bg-ink py-4 pr-6 pl-5">
        <svg
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className="size-5 shrink-0 text-yellow"
        >
          <path
            d="M5 10.5 8.5 14 15 7"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="text-[15px] text-paper">
          You&rsquo;re on the list. We&rsquo;ll write before we open the doors.
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate>
      <div className="hidden" aria-hidden="true">
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-[0px_8px_24px_rgba(0,0,0,0.12)] transition-shadow focus-within:shadow-[0px_8px_28px_rgba(0,0,0,0.2)]">
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@studio.com"
          aria-invalid={state.status === "error"}
          aria-describedby={state.status === "error" ? "email-error" : undefined}
          className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink/40"
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-ink/80 disabled:opacity-60"
        >
          {pending ? "Joining…" : "Get early access"}
        </button>
      </div>

      {state.status === "error" ? (
        <p id="email-error" role="alert" className="mt-3 pl-5 text-sm text-pink-ink font-medium">
          {state.message}
        </p>
      ) : (
        <p className="mt-3 pl-5 text-sm text-ink/60">
          No newsletter, no sharing. One email when the beta opens.
        </p>
      )}
    </form>
  );
}
