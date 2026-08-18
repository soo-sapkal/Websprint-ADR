export interface XDMediaPost {
  id: string;
  title: string;
  author: string;
  subreddit: string;
  mediaUrl: string;
  permalink: string;
  ups: number;
}

export const NICHE_MAP: Record<string, string[]> = {
  Memes: ["memes", "dankmemes", "wholesomememes"],
  Programming: ["programmerhumor", "webdev", "learnprogramming"],
  Tech: ["technology", "gadgets"],
  Gaming: ["gaming", "pcmasterrace"],
  Anime: ["animemes", "anime"],
};

export const NICHE_LIST = Object.keys(NICHE_MAP);

export async function fetchNicheContent(category: string = "Memes"): Promise<XDMediaPost[]> {
  try {
    // 1. Try our internal serverless route
    const res = await fetch(`/api/reddit?category=${encodeURIComponent(category)}`);
    if (res.ok) {
      const data = await res.json();
      if (data.posts && data.posts.length > 0) {
        return data.posts;
      }
    }
  } catch (e) {
    console.warn("Direct API route error, falling back to direct Reddit query:", e);
  }

  // 2. Fallback: Direct client-side fetch from Reddit
  try {
    const subreddits = NICHE_MAP[category] || NICHE_MAP["Memes"];
    const randomSub = subreddits[Math.floor(Math.random() * subreddits.length)];
    const res = await fetch(`https://www.reddit.com/r/${randomSub}/hot.json?limit=25`);
    if (!res.ok) throw new Error("Failed to fetch feed from Reddit");
    const data = await res.json();

    return (data.data?.children || [])
      .filter((item: any) => !item.data.is_self && item.data.url)
      .map((item: any) => ({
        id: item.data.id,
        title: item.data.title,
        author: item.data.author,
        subreddit: item.data.subreddit_name_prefixed || `r/${randomSub}`,
        mediaUrl: item.data.url_overridden_by_dest || item.data.url,
        permalink: `https://www.reddit.com${item.data.permalink}`,
        ups: item.data.ups || 0,
      }));
  } catch (err) {
    console.error("Direct Reddit fetch failed:", err);
    return [
      {
        id: "curated_1",
        title: "When the code works on your localhost but breaks in production",
        author: "pccoe_student",
        subreddit: "r/programmerhumor",
        mediaUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&auto=format&fit=crop&q=80",
        permalink: "https://reddit.com/r/programmerhumor",
        ups: 1420,
      },
      {
        id: "curated_2",
        title: "Studying 10 minutes before the SPPU Unit Test begins",
        author: "campus_life",
        subreddit: "r/memes",
        mediaUrl: "https://images.unsplash.com/photo-1534972195531-a756b1126f24?w=900&auto=format&fit=crop&q=80",
        permalink: "https://reddit.com/r/memes",
        ups: 2890,
      },
    ];
  }
}

export function getLikedXDPostIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem("cohort_xd_likes");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleLikeXDPost(postId: string): boolean {
  const current = getLikedXDPostIds();
  let updated: string[];
  let isNowLiked = false;

  if (current.includes(postId)) {
    updated = current.filter((id) => id !== postId);
    isNowLiked = false;
  } else {
    updated = [...current, postId];
    isNowLiked = true;
  }

  localStorage.setItem("cohort_xd_likes", JSON.stringify(updated));
  return isNowLiked;
}
