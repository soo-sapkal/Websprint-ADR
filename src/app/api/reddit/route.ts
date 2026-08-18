import { NextResponse } from "next/server";

const NICHE_MAP: Record<string, string[]> = {
  Memes: ["memes", "dankmemes", "wholesomememes"],
  Programming: ["programmerhumor", "webdev", "learnprogramming"],
  Tech: ["technology", "gadgets"],
  Gaming: ["gaming", "pcmasterrace"],
  Anime: ["animemes", "anime"],
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "Memes";
  const subreddits = NICHE_MAP[category] || NICHE_MAP["Memes"];
  const randomSub = subreddits[Math.floor(Math.random() * subreddits.length)];

  try {
    const res = await fetch(
      `https://www.reddit.com/r/${randomSub}/hot.json?limit=35`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36",
        },
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) {
      throw new Error(`Reddit responded with status ${res.status}`);
    }

    const data = await res.json();
    const posts = (data.data?.children || [])
      .filter((item: any) => {
        const d = item.data;
        if (!d || d.is_self || !d.url) return false;
        const url = d.url_overridden_by_dest || d.url;
        // Accept images, gifs, or direct media links
        return (
          url.match(/\.(jpg|jpeg|png|gif|webp)$/i) ||
          url.includes("i.redd.it") ||
          url.includes("i.imgur.com") ||
          url.includes("v.redd.it") ||
          d.post_hint === "image"
        );
      })
      .map((item: any) => ({
        id: item.data.id,
        title: item.data.title,
        author: item.data.author,
        subreddit: item.data.subreddit_name_prefixed,
        mediaUrl: item.data.url_overridden_by_dest || item.data.url,
        permalink: `https://www.reddit.com${item.data.permalink}`,
        ups: item.data.ups,
        created_utc: item.data.created_utc,
      }));

    return NextResponse.json({ posts, subreddit: randomSub });
  } catch (error: any) {
    console.error("Reddit fetch error:", error);
    // Return curated fallback posts if Reddit API is blocked/rate-limited
    const fallbacks = [
      {
        id: "fb_1",
        title: "When you fix a bug in production at 4:59 PM on Friday",
        author: "pccoe_coder",
        subreddit: "r/programmerhumor",
        mediaUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&auto=format&fit=crop&q=80",
        permalink: "https://reddit.com/r/programmerhumor",
        ups: 1420,
      },
      {
        id: "fb_2",
        title: "Engineering students during SPPU exam week vs vacation",
        author: "campus_memer",
        subreddit: "r/dankmemes",
        mediaUrl: "https://images.unsplash.com/photo-1534972195531-a756b1126f24?w=900&auto=format&fit=crop&q=80",
        permalink: "https://reddit.com/r/dankmemes",
        ups: 2890,
      },
      {
        id: "fb_3",
        title: "The difference between Junior Dev vs Senior Dev code reviews",
        author: "tech_lead",
        subreddit: "r/webdev",
        mediaUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=900&auto=format&fit=crop&q=80",
        permalink: "https://reddit.com/r/webdev",
        ups: 3410,
      },
    ];
    return NextResponse.json({ posts: fallbacks, subreddit: "fallback" });
  }
}
