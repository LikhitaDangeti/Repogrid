import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export async function GET(_request: Request, { params }: RouteContext<"/workspace/[id]">) {
  const [{ id }, session] = await Promise.all([params, auth()]);
  if (!session.userId) return session.redirectToSignIn();

  // Clerk activates this organization only when the session belongs to a member.
  if (session.orgId !== id) {
    return new Response("This organization is unavailable to your session.", { status: 403 });
  }

  redirect("/workspace");
}
