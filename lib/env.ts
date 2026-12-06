export function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function publicEnv() {
  return {
    supabaseUrl: requiredEnv("NEXT_PUBLIC_SUPABASE_URL"),
    supabasePublishableKey: requiredEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"),
    clerkPublishableKey: requiredEnv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY"),
  };
}

export function serverEnv() {
  return {
    ...publicEnv(),
    clerkSecretKey: requiredEnv("CLERK_SECRET_KEY"),
  };
}
