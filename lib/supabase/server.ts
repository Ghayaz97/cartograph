import { auth } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import { publicEnv } from "@/lib/env";

export async function createSupabaseServerClient() {
  const { supabaseUrl, supabasePublishableKey } = publicEnv();
  const { getToken } = await auth();

  return createClient(supabaseUrl, supabasePublishableKey, {
    accessToken: async () => (await getToken()) ?? null,
  });
}
