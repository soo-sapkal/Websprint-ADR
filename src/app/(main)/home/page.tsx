"use client";

import { useEffect, useState } from "react";
import {
  Heart,
  MessageCircle,
  Share2,
  Image as ImageIcon,
  Sparkles,
  Send,
  MoreHorizontal,
  Flame,
  Users,
  Check,
  Tag,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { INITIAL_POSTS, CURRENT_USER, Post, UserProfile } from "@/lib/constants";
import { getPosts, createPost, toggleLikePost, addPostReply, getActiveUser } from "@/lib/supabase-service";

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [user, setUser] = useState<UserProfile>(CURRENT_USER);
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [showImageInput, setShowImageInput] = useState(false);
  const [communityTag, setCommunityTag] = useState("");
  const [activeReplyPostId, setActiveReplyPostId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getActiveUser().then(setUser);
    getPosts().then(setPosts);
  }, []);

  const handleCreatePost = async () => {
    if (!content.trim()) return;
    setSubmitting(true);
    try {
      const newP = await createPost(content, imageUrl.trim() || undefined, communityTag.trim() || undefined);
      setPosts((prev) => [newP, ...prev]);
      setContent("");
      setImageUrl("");
      setShowImageInput(false);
      setCommunityTag("");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (postId: string) => {
    const updated = await toggleLikePost(postId);
    setPosts(updated);
  };

  const handleReplySubmit = async (postId: string) => {
    if (!replyText.trim()) return;
    const updated = await addPostReply(postId, replyText);
    setPosts(updated);
    setReplyText("");
    setActiveReplyPostId(null);
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-heading tracking-tight">
            Welcome back, {user.name.split(" ")[0]} 👋
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {user.branch} • {user.year}
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <Flame className="size-3.5 text-amber-500 fill-amber-500" />
          <span>Campus Feed Live</span>
        </div>
      </div>

      {/* Post Composer Card */}
      <Card className="border border-border bg-card shadow-sm rounded-2xl overflow-hidden">
        <CardContent className="p-4 sm:p-5">
          <div className="flex gap-3">
            <Avatar className="size-10 border shrink-0">
              <AvatarImage src={user.avatar_url} alt={user.name} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 flex flex-col gap-3">
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's happening on campus? Share projects, announcements, hackathons, or questions..."
                className="min-h-[90px] border-0 bg-transparent p-0 text-sm focus-visible:ring-0 focus-visible:ring-offset-0 resize-none"
              />

              {showImageInput && (
                <div className="flex items-center gap-2">
                  <Input
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Paste image URL (Unsplash / Cloudinary / direct link)..."
                    className="h-8 text-xs"
                  />
                  {imageUrl && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 text-xs text-destructive"
                      onClick={() => setImageUrl("")}
                    >
                      Clear
                    </Button>
                  )}
                </div>
              )}

              {/* Tag community selection */}
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="text-muted-foreground font-medium flex items-center gap-1">
                  <Tag className="size-3" /> Tag:
                </span>
                {["General", "GDGC PCCOE", "ACM PCCOE", "OWASP", "SIH 2026", "Placements"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setCommunityTag(communityTag === tag ? "" : tag)}
                    className={`rounded-md px-2 py-0.5 font-medium transition-all ${
                      communityTag === tag
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border/60">
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2.5 text-xs text-muted-foreground hover:text-primary gap-1.5"
                    onClick={() => setShowImageInput(!showImageInput)}
                  >
                    <ImageIcon className="size-4 text-emerald-500" />
                    <span>Attach Image</span>
                  </Button>
                </div>

                <Button
                  onClick={handleCreatePost}
                  disabled={!content.trim() || submitting}
                  size="sm"
                  className="gap-1.5 rounded-lg px-4 text-xs font-semibold"
                >
                  <Send className="size-3.5" />
                  <span>{submitting ? "Posting..." : "Post to Feed"}</span>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feed Posts */}
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <Card key={post.id} className="border border-border/80 bg-card rounded-2xl overflow-hidden shadow-sm hover:border-border transition-all">
            <CardContent className="p-4 sm:p-5 flex flex-col gap-3">
              {/* Author Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="size-10 border">
                    <AvatarImage src={post.author_avatar} alt={post.author_name} />
                    <AvatarFallback>{post.author_name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-foreground">{post.author_name}</h4>
                      <span className="text-xs text-muted-foreground">@{post.author_username}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      {post.author_branch} • {post.created_at}
                    </p>
                  </div>
                </div>

                {post.community && (
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    {post.community}
                  </span>
                )}
              </div>

              {/* Post Content */}
              <div className="text-sm leading-relaxed text-foreground whitespace-pre-line">
                {post.content}
              </div>

              {/* Attached Image if any */}
              {post.image_url && (
                <div className="overflow-hidden rounded-xl border border-border bg-muted max-h-96">
                  <img
                    src={post.image_url}
                    alt="Post media"
                    className="size-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex gap-1.5 flex-wrap">
                  {post.tags.map((t, idx) => (
                    <span key={idx} className="text-xs font-medium text-primary hover:underline cursor-pointer">
                      #{t}
                    </span>
                  ))}
                </div>
              )}

              {/* Interaction Bar */}
              <div className="flex items-center justify-between border-t border-border/60 pt-3 text-muted-foreground">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                      post.is_liked ? "text-rose-500" : "hover:text-rose-500"
                    }`}
                  >
                    <Heart className={`size-4 ${post.is_liked ? "fill-rose-500 text-rose-500" : ""}`} />
                    <span>{post.likes_count}</span>
                  </button>

                  <button
                    onClick={() => setActiveReplyPostId(activeReplyPostId === post.id ? null : post.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold hover:text-primary transition-colors"
                  >
                    <MessageCircle className="size-4" />
                    <span>{post.replies_count || (post.replies?.length ?? 0)}</span>
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText?.(window.location.href);
                    }}
                    className="flex items-center gap-1.5 text-xs font-semibold hover:text-foreground transition-colors"
                  >
                    <Share2 className="size-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>

              {/* Replies Thread */}
              {post.replies && post.replies.length > 0 && (
                <div className="space-y-2 border-t border-border/40 pt-3 mt-1">
                  {post.replies.map((rep) => (
                    <div key={rep.id} className="flex gap-2.5 text-xs bg-muted/40 p-2.5 rounded-xl">
                      <Avatar className="size-6 border shrink-0">
                        <AvatarImage src={rep.author_avatar} alt={rep.author_name} />
                        <AvatarFallback>{rep.author_name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-foreground">{rep.author_name}</span>
                          <span className="text-[10px] text-muted-foreground">{rep.created_at}</span>
                        </div>
                        <p className="mt-0.5 text-muted-foreground leading-normal">{rep.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add reply input */}
              {activeReplyPostId === post.id && (
                <div className="flex gap-2 mt-2 pt-2 border-t border-border/40">
                  <Input
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleReplySubmit(post.id)}
                    placeholder="Write a comment / reply..."
                    className="h-8 text-xs"
                    autoFocus
                  />
                  <Button size="sm" className="h-8 text-xs shrink-0" onClick={() => handleReplySubmit(post.id)}>
                    Reply
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}