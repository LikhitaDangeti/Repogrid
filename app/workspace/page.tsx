import { OrganizationSwitcher } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import { InviteForm } from "./invite-form";

export default function WorkspacePage() {
  return (
    <Suspense>
      <Workspace />
    </Suspense>
  );
}

async function Workspace() {
  const { userId, orgId, has, redirectToSignIn } = await auth();
  if (!userId) return redirectToSignIn();

  return (
    <main className="flex flex-1 flex-col">
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-3 border-b border-line px-4">
        <h1 className="text-sm font-semibold">Workspace</h1>
        <OrganizationSwitcher
          hidePersonal
          afterCreateOrganizationUrl="/workspace"
          afterSelectOrganizationUrl="/workspace"
          afterLeaveOrganizationUrl="/workspace"
        />
      </div>
      <div className="px-4 py-5 text-sm">
        {orgId ? (
          <>
            <p>Organization <code className="break-all">{orgId}</code></p>
            {has({ role: "org:admin" }) && <InviteForm organizationId={orgId} />}
          </>
        ) : (
          <p>Select an organization to open its workspace.</p>
        )}
      </div>
    </main>
  );
}
