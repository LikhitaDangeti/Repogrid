"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { headers } from "next/headers";

export async function inviteMember(
  organizationId: string,
  _previous: string,
  formData: FormData,
) {
  const { userId, orgId, has } = await auth();
  if (!userId || !orgId || orgId !== organizationId || !has({ role: "org:admin" })) {
    return "You must be an admin of the active organization to invite members.";
  }

  const email = formData.get("email");
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return "Enter a valid email address.";
  }

  const origin = (await headers()).get("origin");
  if (!origin || !/^https?:\/\//.test(origin)) return "Could not determine the app URL.";

  try {
    const clerk = await clerkClient();
    const login = new URL("/sign-in", origin);
    login.searchParams.set("redirect_url", new URL(`/workspace/${orgId}`, origin).href);
    await clerk.organizations.createOrganizationInvitation({
      organizationId: orgId,
      inviterUserId: userId,
      emailAddress: email.trim(),
      role: "org:member",
      redirectUrl: login.href,
    });
    return "Invitation sent.";
  } catch {
    return "Clerk could not send the invitation. Check the email address and existing invitations.";
  }
}
