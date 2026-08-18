import { createClient } from "@/lib/supabase/client";
import {
  INITIAL_CLUBS,
  INITIAL_PEERS,
  INITIAL_POSTS,
  INITIAL_MARKETPLACE,
  INITIAL_EVENTS,
  INITIAL_NOTICES,
  CURRENT_USER,
  Club,
  UserProfile,
  Post,
  MarketplaceItem,
  CalendarEvent,
  HeadsUpNotice,
} from "./constants";

export interface EphemeralMessage {
  id: string;
  sender_id: string;
  sender_name: string;
  recipient_id: string;
  content: string;
  read: boolean;
  read_at?: string;
  expires_at?: number; // timestamp in ms when message disappears
  created_at: string;
}

// ------------------------------------------------------------------
// LOCAL STORAGE KEYS FOR HYBRID OFFLINE & DEMO STATE
// ------------------------------------------------------------------
const STORAGE_KEYS = {
  USER: "cohort_active_user",
  POSTS: "cohort_posts",
  CLUBS: "cohort_clubs",
  PEERS: "cohort_peers",
  MARKETPLACE: "cohort_marketplace",
  MESSAGES: "cohort_ephemeral_messages",
  EVENTS: "cohort_events",
  NOTICES: "cohort_notices",
  JOINED_CLUBS: "cohort_joined_clubs",
};

// Safe LocalStorage helpers
function getLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setLocal<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to write to localStorage", e);
  }
}

// ------------------------------------------------------------------
// USER & PROFILE SERVICE
// ------------------------------------------------------------------
export async function getActiveUser(): Promise<UserProfile> {
  const localUser = getLocal<UserProfile>(STORAGE_KEYS.USER, CURRENT_USER);
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: profile } = await supabase
        .from("userdetails")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (profile) {
        const fullUser: UserProfile = {
          id: profile.id,
          name: profile.name || user.email?.split("@")[0] || "PCCOE Student",
          username: profile.username || user.email?.split("@")[0] || "student",
          email: profile.email || user.email || "",
          avatar_url: profile.avatar_url || localUser.avatar_url,
          branch: profile.branch || "Computer Engineering",
          year: profile.year || "Third Year (TE)",
          division: profile.division || "B",
          roll_no: profile.roll_no || "TC-24",
          prn: profile.prn || "122B1B049",
          bio: profile.bio || "Student @ Pimpri Chinchwad College of Engineering.",
          skills: profile.skills || ["React", "TypeScript", "Python"],
          followers: profile.followers || 120,
          following: profile.following || 85,
        };
        setLocal(STORAGE_KEYS.USER, fullUser);
        return fullUser;
      }
    }
  } catch {
    // Supabase optional fallback
  }
  return localUser;
}

export async function updateUserProfile(updated: Partial<UserProfile>): Promise<UserProfile> {
  const current = await getActiveUser();
  const merged: UserProfile = { ...current, ...updated };
  setLocal(STORAGE_KEYS.USER, merged);

  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from("userdetails")
        .update({
          name: merged.name,
          username: merged.username,
          avatar_url: merged.avatar_url,
          bio: merged.bio,
          branch: merged.branch,
          year: merged.year,
          prn: merged.prn,
          skills: merged.skills,
        })
        .eq("id", user.id);
    }
  } catch (err) {
    console.warn("Supabase profile sync skipped (running local):", err);
  }

  return merged;
}

// ------------------------------------------------------------------
// FEED POSTS SERVICE
// ------------------------------------------------------------------
type PostRow = {
  id: string;
  user_id: string;
  userdetails?: {
    name?: string | null;
    username?: string | null;
    avatar_url?: string | null;
    branch?: string | null;
  } | null;
  content?: string | null;
  image_url?: string | null;
  tags?: string[] | null;
  community?: string | null;
  likes_count?: number;
  replies_count?: number;
  created_at: string;
};

export async function getPosts(): Promise<Post[]> {
  const localPosts = getLocal<Post[]>(STORAGE_KEYS.POSTS, INITIAL_POSTS);

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*, userdetails(name, username, avatar_url, branch)")
      .order("created_at", { ascending: false });

    if (!error && data && data.length > 0) {
      const formatted: Post[] = data.map((p: PostRow) => ({
        id: p.id,
        user_id: p.user_id,
        author_name: p.userdetails?.name || "PCCOE Student",
        author_username: p.userdetails?.username || "student",
        author_avatar: p.userdetails?.avatar_url || CURRENT_USER.avatar_url,
        author_branch: p.userdetails?.branch || "Computer Dept",
        content: p.content || "",
        image_url: p.image_url ?? undefined,
        tags: p.tags || [],
        community: p.community || undefined,
        likes_count: p.likes_count || 0,
        replies_count: p.replies_count || 0,
        created_at: new Date(p.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        is_liked: false,
      }));
      setLocal(STORAGE_KEYS.POSTS, formatted);
      return formatted;
    }
  } catch (err) {
    console.warn("Using local posts repository:", err);
  }

  return localPosts;
}

export async function createPost(content: string, imageUrl?: string, community?: string, tags?: string[]): Promise<Post> {
  const user = await getActiveUser();
  const newPost: Post = {
    id: `post_${Date.now()}`,
    user_id: user.id,
    author_name: user.name,
    author_username: user.username,
    author_avatar: user.avatar_url,
    author_branch: user.branch,
    content,
    image_url: imageUrl,
    community: community || undefined,
    tags: tags && tags.length > 0 ? tags : ["PCCOE", "Cohort"],
    likes_count: 0,
    replies_count: 0,
    created_at: "Just now",
    is_liked: false,
    replies: [],
  };

  const current = getLocal<Post[]>(STORAGE_KEYS.POSTS, INITIAL_POSTS);
  const updated = [newPost, ...current];
  setLocal(STORAGE_KEYS.POSTS, updated);

  try {
    const supabase = createClient();
    await supabase.from("posts").insert({
      user_id: user.id,
      content,
      image_url: imageUrl,
      community,
      tags: newPost.tags,
    });
  } catch (err) {
    console.warn("Supabase insert skipped:", err);
  }

  return newPost;
}

export async function toggleLikePost(postId: string): Promise<Post[]> {
  const current = getLocal<Post[]>(STORAGE_KEYS.POSTS, INITIAL_POSTS);
  const updated = current.map((p) => {
    if (p.id === postId) {
      const is_liked = !p.is_liked;
      const likes_count = is_liked ? p.likes_count + 1 : Math.max(0, p.likes_count - 1);
      return { ...p, is_liked, likes_count };
    }
    return p;
  });

  setLocal(STORAGE_KEYS.POSTS, updated);
  return updated;
}

export async function addPostReply(postId: string, content: string): Promise<Post[]> {
  const user = await getActiveUser();
  const current = getLocal<Post[]>(STORAGE_KEYS.POSTS, INITIAL_POSTS);

  const updated = current.map((p) => {
    if (p.id === postId) {
      const reply = {
        id: `rep_${Date.now()}`,
        post_id: postId,
        author_name: user.name,
        author_username: user.username,
        author_avatar: user.avatar_url,
        content,
        created_at: "Just now",
      };
      const replies = [...(p.replies || []), reply];
      return {
        ...p,
        replies,
        replies_count: replies.length,
      };
    }
    return p;
  });

  setLocal(STORAGE_KEYS.POSTS, updated);
  return updated;
}

// ------------------------------------------------------------------
// COMMUNITIES SERVICE
// ------------------------------------------------------------------
export async function getCommunities(): Promise<Club[]> {
  const localClubs = getLocal<Club[]>(STORAGE_KEYS.CLUBS, INITIAL_CLUBS);
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("communitydetails")
      .select("*");

    if (!error && data && data.length > 0) {
      return data as Club[];
    }
  } catch {}
  return localClubs;
}

export async function getCommunityBySlug(slug: string): Promise<Club | undefined> {
  const clubs = await getCommunities();
  return clubs.find(
    (c) => c.clubusername.toLowerCase() === slug.toLowerCase() || c.id === slug
  );
}

export function getJoinedClubs(): string[] {
  return getLocal<string[]>(STORAGE_KEYS.JOINED_CLUBS, ["gdgc", "owasp"]);
}

export function toggleJoinClub(clubSlug: string): string[] {
  const joined = getJoinedClubs();
  const exists = joined.includes(clubSlug);
  const updated = exists
    ? joined.filter((s) => s !== clubSlug)
    : [...joined, clubSlug];
  setLocal(STORAGE_KEYS.JOINED_CLUBS, updated);
  return updated;
}

// ------------------------------------------------------------------
// PEERS & NETWORK SERVICE
// ------------------------------------------------------------------
export async function getPeers(): Promise<UserProfile[]> {
  return getLocal<UserProfile[]>(STORAGE_KEYS.PEERS, INITIAL_PEERS);
}

export async function toggleFollowPeer(userId: string): Promise<UserProfile[]> {
  const peers = await getPeers();
  const updated = peers.map((p) => {
    if (p.id === userId) {
      const is_following = !p.is_following;
      const followers = is_following ? p.followers + 1 : p.followers - 1;
      return { ...p, is_following, followers };
    }
    return p;
  });
  setLocal(STORAGE_KEYS.PEERS, updated);
  return updated;
}

// ------------------------------------------------------------------
// MARKETPLACE SERVICE
// ------------------------------------------------------------------
export async function getMarketplaceItems(): Promise<MarketplaceItem[]> {
  const localItems = getLocal<MarketplaceItem[]>(STORAGE_KEYS.MARKETPLACE, INITIAL_MARKETPLACE);
  try {
    const supabase = createClient();
    const { data } = await supabase.from("marketplace").select("*");
    if (data && data.length > 0) return data as MarketplaceItem[];
  } catch {}
  return localItems;
}

export async function createMarketplaceItem(item: Omit<MarketplaceItem, "id" | "created_at" | "status" | "username" | "seller_name" | "user_id">): Promise<MarketplaceItem> {
  const user = await getActiveUser();
  const newItem: MarketplaceItem = {
    ...item,
    id: `m_${Date.now()}`,
    user_id: user.id,
    username: user.username,
    seller_name: user.name,
    status: "available",
    created_at: "Just now",
  };

  const current = await getMarketplaceItems();
  const updated = [newItem, ...current];
  setLocal(STORAGE_KEYS.MARKETPLACE, updated);
  return newItem;
}

// ------------------------------------------------------------------
// EPHEMERAL CONNECT MESSAGES (30s self-destruct)
// ------------------------------------------------------------------
export async function getEphemeralMessages(recipientId: string): Promise<EphemeralMessage[]> {
  const allMessages = getLocal<EphemeralMessage[]>(STORAGE_KEYS.MESSAGES, [
    {
      id: "msg_1",
      sender_id: "u1",
      sender_name: "Chirag Ferwani",
      recipient_id: "u_dnyaneshwari",
      content: "Hey Dnyaneshwari! How's the frontend clone coming along? Remember that all messages will self-destruct 30s after reading ⏱️",
      read: false,
      created_at: "10:45 AM",
    },
    {
      id: "msg_2",
      sender_id: "u2",
      sender_name: "Shravan Kolhe",
      recipient_id: "u_dnyaneshwari",
      content: "Hey, let me know if you need the CTF schedule or help with the security modules.",
      read: false,
      created_at: "11:15 AM",
    },
  ]);

  const now = Date.now();
  // Filter out expired messages
  const active = allMessages.filter((m) => !m.expires_at || m.expires_at > now);
  if (active.length !== allMessages.length) {
    setLocal(STORAGE_KEYS.MESSAGES, active);
  }

  return active.filter(
    (m) =>
      (m.sender_id === recipientId && m.recipient_id === "u_dnyaneshwari") ||
      (m.sender_id === "u_dnyaneshwari" && m.recipient_id === recipientId)
  );
}

export async function sendEphemeralMessage(recipientId: string, content: string): Promise<EphemeralMessage> {
  const user = await getActiveUser();
  const newMsg: EphemeralMessage = {
    id: `msg_${Date.now()}`,
    sender_id: user.id,
    sender_name: user.name,
    recipient_id: recipientId,
    content,
    read: false,
    created_at: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };

  const allMessages = getLocal<EphemeralMessage[]>(STORAGE_KEYS.MESSAGES, []);
  setLocal(STORAGE_KEYS.MESSAGES, [...allMessages, newMsg]);
  return newMsg;
}

export async function markMessageReadWithTimer(messageId: string, durationSeconds: number = 30): Promise<void> {
  const allMessages = getLocal<EphemeralMessage[]>(STORAGE_KEYS.MESSAGES, []);
  const expiresAt = Date.now() + durationSeconds * 1000;

  const updated = allMessages.map((m) => {
    if (m.id === messageId && !m.read) {
      return {
        ...m,
        read: true,
        read_at: new Date().toISOString(),
        expires_at: expiresAt,
      };
    }
    return m;
  });

  setLocal(STORAGE_KEYS.MESSAGES, updated);
}

// ------------------------------------------------------------------
// CALENDAR & HEADSUP SERVICES
// ------------------------------------------------------------------
export async function getCalendarEvents(): Promise<CalendarEvent[]> {
  return getLocal<CalendarEvent[]>(STORAGE_KEYS.EVENTS, INITIAL_EVENTS);
}

export async function getHeadsUpNotices(): Promise<HeadsUpNotice[]> {
  return getLocal<HeadsUpNotice[]>(STORAGE_KEYS.NOTICES, INITIAL_NOTICES);
}
