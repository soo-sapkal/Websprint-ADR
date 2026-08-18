import { ChatTokenBuilder } from "agora-token";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const requestedUser = searchParams.get("user");

  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (requestedUser && requestedUser !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID ?? "";
  const certificate = process.env.AGORA_APP_CERTIFICATE ?? "";

  if (!appId || !certificate) {
    return NextResponse.json(
      { error: "Chat server is not configured" },
      { status: 500 },
    );
  }

  const chatUser = requestedUser ?? user.id;
  const accessToken = ChatTokenBuilder.buildUserToken(
    appId,
    certificate,
    chatUser,
    24 * 60 * 60,
  );

  return NextResponse.json({ accessToken, user: chatUser });
}