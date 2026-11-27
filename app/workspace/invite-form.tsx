"use client";

import { useActionState } from "react";
import { inviteMember } from "./invite";

export function InviteForm({ organizationId }: { organizationId: string }) {
  const [message, action, pending] = useActionState(inviteMember.bind(null, organizationId), "");

  return (
    <form action={action} className="mt-5 flex flex-wrap items-end gap-2">
      <label className="grid gap-1">
        Member email
        <input
          name="email"
          type="email"
          autoComplete="off"
          required
          className="rounded border border-line px-2 py-1"
        />
      </label>
      <button
        className="rounded border border-line px-3 py-1 font-medium text-accent disabled:opacity-60"
        disabled={pending}
      >
        {pending ? "Sending…" : "Invite member"}
      </button>
      {message && <p role="status" className="w-full">{message}</p>}
    </form>
  );
}
