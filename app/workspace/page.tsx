import { OrganizationSwitcher } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import { listRecentAnalyses } from "@/lib/supabase/analyses";
import { InviteForm } from "./invite-form";
import styles from "./workspace.module.css";

const stateMarks: Record<string, string> = {
  queued: "◷",
  running: "◐",
  completed: "✓",
  failed: "×",
};

export default function WorkspacePage() {
  return <Suspense><Workspace /></Suspense>;
}

function AnalysisTime({ value }: { value: string | null }) {
  if (!value) return <span className={styles.missing}>—</span>;
  const utc = new Date(value).toISOString();
  return (
    <time dateTime={utc} title={utc}>
      {utc.slice(0, 10)} <span>{utc.slice(11, 16)}</span>
    </time>
  );
}

async function Workspace() {
  const { userId, orgId, has, redirectToSignIn } = await auth();
  if (!userId) return redirectToSignIn();
  const analyses = orgId ? await listRecentAnalyses() : [];

  return (
    <main className={styles.workspace}>
      <aside className={styles.rail} aria-label="Workspace settings">
        <div className={styles.workspaceTitle}>
          <h1>Workspace</h1>
        </div>
        <div className={styles.scope}>
          <h2>Organization</h2>
          <div className={styles.switcher}>
            <OrganizationSwitcher
              hidePersonal
              afterCreateOrganizationUrl="/workspace"
              afterSelectOrganizationUrl="/workspace"
              afterLeaveOrganizationUrl="/workspace"
            />
          </div>
          {orgId && <code className={styles.orgId}>{orgId}</code>}
        </div>
        {orgId && has({ role: "org:admin" }) && <InviteForm key={orgId} organizationId={orgId} />}
      </aside>
      <section aria-labelledby="analyses-heading" className={styles.history}>
        <header className={styles.heading}>
          <h2 id="analyses-heading">Recent analyses</h2>
          {analyses.length > 0 && <span className={styles.zone}>Times in UTC</span>}
        </header>
        {analyses.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyList} aria-hidden="true" />
            <p>{orgId ? "This team has no analyses yet." : "Select an organization to see its analyses."}</p>
          </div>
        ) : (
          <div className={styles.scroll} role="region" aria-label="Recent analyses, times in UTC" tabIndex={0}>
            <table className={styles.table} aria-labelledby="analyses-heading">
              <thead>
                <tr>
                  <th scope="col">Repository</th>
                  <th scope="col">State</th>
                  <th scope="col">Commit</th>
                  <th scope="col">Created</th>
                  <th scope="col">Started</th>
                  <th scope="col">Finished</th>
                </tr>
              </thead>
              <tbody>
                {analyses.map(({ id, project, status, commit_sha, created_at, started_at, finished_at }) => (
                  <tr key={id}>
                    <th scope="row" className={styles.repository}>{project.repository}</th>
                    <td>
                      <span className={styles.state} data-state={status}>
                        <span aria-hidden="true">{stateMarks[status]}</span>{status}
                      </span>
                    </td>
                    <td>{commit_sha ? <code className={styles.commit} title={commit_sha}>{commit_sha.slice(0, 8)}</code> : <span className={styles.missing}>—</span>}</td>
                    <td><AnalysisTime value={created_at} /></td>
                    <td><AnalysisTime value={started_at} /></td>
                    <td><AnalysisTime value={finished_at} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
