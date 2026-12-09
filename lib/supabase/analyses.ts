import { createSupabaseClient } from "./server";

export async function listRecentAnalyses() {
  const db = await createSupabaseClient();
  const { data, error } = await db
    .from("analyses")
    .select("id, status, created_at, commit_sha, started_at, finished_at, project:projects!inner(repository)")
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(50)
    .overrideTypes<{
      id: string;
      status: string;
      created_at: string;
      commit_sha: string | null;
      started_at: string | null;
      finished_at: string | null;
      project: { repository: string };
    }[], { merge: false }>();

  if (error) throw new Error("Could not load workspace analyses.", { cause: error });
  return data;
}
