function required(name: string, value: string | undefined): string {
  if (!value?.trim()) throw new Error(`Missing required environment variable ${name}.`);
  return value.trim();
}

export function readServerEnv() {
  required("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
  required("CLERK_SECRET_KEY", process.env.CLERK_SECRET_KEY);

  const supabaseUrl = required("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL);
  const supabaseKey = required(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );

  return { supabaseUrl, supabaseKey };
}
