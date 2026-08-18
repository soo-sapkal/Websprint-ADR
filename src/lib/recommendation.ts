export const INTERESTS = [
  "Memes",
  "Science",
  "Tech",
  "Education",
  "Startups",
  "Code",
  "Space",
  "Campus",
  "Fitness",
  "Art",
  "Movies",
  "Music",
  "Business",
  "Psych",
  "News",
  "Facts",
] as const;

export type Interest = (typeof INTERESTS)[number];

export interface PostForRanking {
  id: string;
  category?: string | null;
  tags?: string[];
  likeCount: number;
  commentCount: number;
  createdAt: Date | string;
}

const INTEREST_MATCH_WEIGHT = 10;
const LIKE_WEIGHT = 2;
const COMMENT_WEIGHT = 4;
const RECENCY_HALF_LIFE_HOURS = 24;
const MAX_INTEREST_MATCH = 30;

function toDate(value: Date | string): Date {
  return typeof value === "string" ? new Date(value) : value;
}

export function recencyScore(createdAt: Date | string, now: Date = new Date()): number {
  const ageHours =
    (now.getTime() - toDate(createdAt).getTime()) / (1000 * 60 * 60);
  return 20 * Math.pow(0.5, Math.max(0, ageHours) / RECENCY_HALF_LIFE_HOURS);
}

export function interestMatch(post: PostForRanking, userInterests: string[]): number {
  const tags = new Set([...(post.tags ?? []), ...(post.category ? [post.category] : [])]);
  const matches = userInterests.filter((interest) => tags.has(interest)).length;
  return Math.min(matches * INTEREST_MATCH_WEIGHT, MAX_INTEREST_MATCH);
}

export function scorePost(
  post: PostForRanking,
  userInterests: string[],
  now: Date = new Date(),
): number {
  return (
    interestMatch(post, userInterests) +
    post.likeCount * LIKE_WEIGHT +
    post.commentCount * COMMENT_WEIGHT +
    recencyScore(post.createdAt, now)
  );
}

export function rankPosts(
  posts: PostForRanking[],
  userInterests: string[],
  now: Date = new Date(),
): PostForRanking[] {
  return [...posts].sort(
    (a, b) => scorePost(b, userInterests, now) - scorePost(a, userInterests, now),
  );
}