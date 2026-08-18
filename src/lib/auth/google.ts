import { createClient } from "@/lib/supabase/client";
import type { Session } from "@supabase/supabase-js";

export const GOOGLE_AUTH_CALLBACK_PATH = "/auth/callback";

export interface GoogleProfile {
  id: string;
  email: string;
  name: string;
  picture: string | null;
  emailVerified: boolean;
  hostedDomain: string | null;
}

export function getGoogleProfile(session: Session): GoogleProfile {
  const metadata = session.user.user_metadata ?? {};
  return {
    id: session.user.id,
    email: session.user.email ?? "",
    name: String(metadata.full_name ?? metadata.name ?? "PCCOE Student"),
    picture: metadata.picture ? String(metadata.picture) : null,
    emailVerified: Boolean(session.user.email_confirmed_at),
    hostedDomain: metadata.hd ? String(metadata.hd) : null,
  };
}

export async function signInWithGoogle(redirectPath = "/home"): Promise<void> {
  const supabase = createClient();
  const redirectTo = `${window.location.origin}${GOOGLE_AUTH_CALLBACK_PATH}?next=${encodeURIComponent(redirectPath)}`;
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo },
  });
  if (error) {
    throw error;
  }
}