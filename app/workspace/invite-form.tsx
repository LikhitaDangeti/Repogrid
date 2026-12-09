"use client";

import { useActionState } from "react";
import { inviteMember } from "./invite";
import styles from "./workspace.module.css";

export function InviteForm({ organizationId }: { organizationId: string }) {
  const [message, action, pending] = useActionState(inviteMember.bind(null, organizationId), "");

  return (
    <section className={styles.invites} aria-labelledby="invite-heading">
      <h2 id="invite-heading">Invite a teammate</h2>
      <form action={action} className={styles.form}>
        <label>
          Member email
          <input
            name="email"
            type="email"
            autoComplete="off"
            required
            placeholder="name@company.com"
          />
        </label>
        <button
          disabled={pending}
        >
          {pending ? "Sending…" : "Invite member"}
        </button>
        {message && <p role="status" className="w-full">{message}</p>}
      </form>
    </section>
  );
}
