"use client";

import { useAuth } from "@clerk/nextjs";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { useMemo } from "react";

type PublicEnv = {
  supabaseUrl: string;
  supabasePublishableKey: string;
};

export function useSupabaseClient(env: PublicEnv): SupabaseClient {
  const { getToken } = useAuth();

  return useMemo(
    () =>
      createClient(env.supabaseUrl, env.supabasePublishableKey, {
        accessToken: async () => (await getToken()) ?? null,
      }),
    [env.supabasePublishableKey, env.supabaseUrl, getToken],
  );
}
