import { auth } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import { readServerEnv } from "../server-env";

export async function createSupabaseClient() {
  const { orgId, getToken } = await auth.protect();
  if (!orgId) throw new Error("A Supabase request requires an active organization.");
  const { supabaseUrl, supabaseKey } = readServerEnv();

  return createClient(supabaseUrl, supabaseKey, {
    accessToken: async () => {
      const token = await getToken();
      if (!token) throw new Error("The Clerk session token is unavailable.");
      return token;
    },
  });
}
