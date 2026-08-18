"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Heart,
  ExternalLink,
  Share2,
  RefreshCw,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Flame,
  Bookmark,
  Check,
  LayoutGrid,
  Maximize2,
  Tv,
  ArrowUp,
  ArrowDown,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  fetchNicheContent,
  getLikedXDPostIds,
  toggleLikeXDPost,
  NICHE_LIST,
  XDMediaPost,
} from "@/lib/xd-service";

export default function XDMediaFeedPage() {
  const [selectedNiche, setSelectedNiche] = useState("Memes");
  const [posts, setPosts] = useState<XDMediaPost[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [bookmarkedPosts, setBookmarkedPosts] = useState<string[]>([]);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"reel" | "grid">("reel");

  // Load feed
  const loadPosts = useCallback(async (niche: string) => {
    setLoading(true);
    try {
      const data = await fetchNicheContent(niche);
      setPosts(data);
      setCurrentIndex(0);
    } catch (e) {
      console.error("Failed to load XD posts:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setLikedPosts(getLikedXDPostIds());
    loadPosts(selectedNiche);
  }, [selectedNiche, loadPosts]);

  // Keyboard navigation for reels
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== "reel") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "j") {
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "k") {
        handlePrev();
      } else if (e.key === "l" && posts[currentIndex]) {
        handleToggleLike(posts[currentIndex].id);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, posts, viewMode]);

  const handleNext = () => {
    if (currentIndex < posts.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Loop back or fetch new
      loadPosts(selectedNiche);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleToggleLike = (postId: string) => {
    const isLiked = toggleLikeXDPost(postId);
    if (isLiked) {
      setLikedPosts((prev) => [...prev, postId]);
    } else {
      setLikedPosts((prev) => prev.filter((id) => id !== postId));
    }
  };

  const handleToggleBookmark = (postId: string) => {
    setBookmarkedPosts((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const handleShare = async (post: XDMediaPost) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: `Check out this meme from ${post.subreddit} on Cohort PCCOE XD!`,
          url: post.permalink,
        });
        return;
      } catch (err) {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(post.permalink);
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2500);
    } catch {
      window.open(post.permalink, "_blank");
    }
  };

  const currentPost = posts[currentIndex];

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6 selection:bg-primary selection:text-primary-foreground">
      {/* Toast Notification */}
      {copiedNotification && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground shadow-2xl animate-in fade-in slide-in-from-top-4">
          <Check className="size-4" /> Link copied to clipboard!
        </div>
      )}

      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border/80 pb-4">
        {/* Left-Aligned Niche Selector Pill */}
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center text-white shadow-md">
            <Tv className="size-5" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black font-heading tracking-tight">XD Media Feed</h1>
              <span className="rounded-full bg-rose-500/10 px-2 py-0.5 text-[10px] font-bold text-rose-500 uppercase tracking-wider">
                Trending
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Discover viral engineering memes, developer jokes & tech highlights
            </p>
          </div>
        </div>

        {/* Action Controls & Niche Dropdown */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          {/* Niche Selector Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl border-primary/30 bg-primary/5 text-primary font-bold text-xs gap-1.5 shadow-sm hover:bg-primary/10"
              >
                <Sparkles className="size-3.5" />
                <span>#{selectedNiche}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44 rounded-2xl p-1.5">
              {NICHE_LIST.map((niche) => (
                <DropdownMenuItem
                  key={niche}
                  onClick={() => setSelectedNiche(niche)}
                  className={`cursor-pointer rounded-xl text-xs font-bold ${
                    selectedNiche === niche ? "bg-primary text-primary-foreground" : ""
                  }`}
                >
                  #{niche}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* View Mode Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setViewMode(viewMode === "reel" ? "grid" : "reel")}
            className="size-9 rounded-xl"
            title={viewMode === "reel" ? "Grid View" : "Reel View"}
          >
            <LayoutGrid className="size-4" />
          </Button>

          {/* Preferences Button */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => setPreferencesOpen(true)}
            className="size-9 rounded-xl"
            title="Feed Preferences"
          >
            <SlidersHorizontal className="size-4" />
          </Button>

          {/* Refresh Button */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => loadPosts(selectedNiche)}
            disabled={loading}
            className="size-9 rounded-xl"
            title="Refresh Feed"
          >
            <RefreshCw className={`size-4 ${loading ? "animate-spin text-primary" : ""}`} />
          </Button>
        </div>
      </div>

      {/* Main Feed Content */}
      {loading ? (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
          <div className="size-10 rounded-full border-3 border-primary border-t-transparent animate-spin" />
          <p className="text-xs font-bold text-muted-foreground animate-pulse">
            Fetching fresh memes from #{selectedNiche}...
          </p>
        </div>
      ) : posts.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center text-center p-8 border rounded-3xl bg-card">
          <Tv className="size-10 text-muted-foreground mb-2 opacity-50" />
          <h3 className="font-bold text-base">No media found in #{selectedNiche}</h3>
          <p className="text-xs text-muted-foreground mt-1 mb-4">
            Try switching categories or refreshing the stream.
          </p>
          <Button size="sm" onClick={() => loadPosts(selectedNiche)}>
            Try Again
          </Button>
        </div>
      ) : viewMode === "reel" ? (
        /* REEL / TIKTOK CARD VIEW */
        <div className="relative mx-auto flex w-full max-w-xl flex-col items-center">
          {/* Progress Header */}
          <div className="flex items-center justify-between w-full px-2 mb-3 text-xs text-muted-foreground font-semibold">
            <span className="flex items-center gap-1.5 text-primary font-bold">
              <Flame className="size-3.5" />
              {currentPost.subreddit}
            </span>
            <span>
              {currentIndex + 1} / {posts.length}
            </span>
          </div>

          {/* Main Reel Card Container */}
          <div className="relative w-full rounded-3xl border border-border/80 bg-card overflow-hidden shadow-2xl transition-all duration-300">
            {/* Header Caption */}
            <div className="p-4 sm:p-5 border-b border-border/60 bg-muted/20">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-bold text-muted-foreground">
                  Posted by <strong className="text-foreground">u/{currentPost.author}</strong>
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                  🔥 {currentPost.ups.toLocaleString()} upvotes
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-foreground leading-snug">
                {currentPost.title}
              </h2>
            </div>

            {/* Media Canvas */}
            <div className="relative min-h-[380px] sm:min-h-[480px] max-h-[560px] w-full bg-black/90 flex items-center justify-center overflow-hidden">
              <img
                src={currentPost.mediaUrl}
                alt={currentPost.title}
                className="max-h-[560px] w-full object-contain transition-transform hover:scale-[1.02] duration-300 select-none"
                loading="eager"
              />

              {/* Floating Side Action Bar (Vertical Stack on the Right) */}
              <div className="absolute bottom-6 right-4 flex flex-col items-center gap-3 z-30">
                {/* 1. Like Button */}
                <button
                  onClick={() => handleToggleLike(currentPost.id)}
                  className={`size-12 rounded-full flex flex-col items-center justify-center backdrop-blur-md shadow-xl transition-all active:scale-90 ${
                    likedPosts.includes(currentPost.id)
                      ? "bg-rose-500 text-white scale-110"
                      : "bg-black/60 text-white hover:bg-black/80 hover:text-rose-400"
                  }`}
                  title="Like post"
                >
                  <Heart
                    className={`size-5 transition-transform ${
                      likedPosts.includes(currentPost.id) ? "fill-white" : ""
                    }`}
                  />
                  <span className="text-[9px] font-black mt-0.5">
                    {(currentPost.ups + (likedPosts.includes(currentPost.id) ? 1 : 0)).toLocaleString()}
                  </span>
                </button>

                {/* 2. Source Button */}
                <a
                  href={currentPost.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="size-11 rounded-full bg-black/60 text-white hover:bg-black/80 hover:text-primary flex items-center justify-center backdrop-blur-md shadow-xl transition-all"
                  title="View on Reddit"
                >
                  <ExternalLink className="size-4" />
                </a>

                {/* 3. Share Button */}
                <button
                  onClick={() => handleShare(currentPost)}
                  className="size-11 rounded-full bg-black/60 text-white hover:bg-black/80 hover:text-accent flex items-center justify-center backdrop-blur-md shadow-xl transition-all active:scale-95"
                  title="Share post"
                >
                  <Share2 className="size-4" />
                </button>

                {/* 4. Bookmark Button */}
                <button
                  onClick={() => handleToggleBookmark(currentPost.id)}
                  className={`size-11 rounded-full flex items-center justify-center backdrop-blur-md shadow-xl transition-all ${
                    bookmarkedPosts.includes(currentPost.id)
                      ? "bg-amber-500 text-white"
                      : "bg-black/60 text-white hover:bg-black/80"
                  }`}
                  title="Save post"
                >
                  <Bookmark
                    className={`size-4 ${
                      bookmarkedPosts.includes(currentPost.id) ? "fill-white" : ""
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Bottom Card Navigation Bar */}
            <div className="p-3 bg-card border-t border-border/80 flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="gap-1 text-xs font-bold rounded-xl"
              >
                <ChevronLeft className="size-4" /> Previous
              </Button>

              <span className="text-[11px] font-mono text-muted-foreground">
                Tip: Press <kbd className="bg-muted px-1 rounded">↓</kbd> or <kbd className="bg-muted px-1 rounded">J</kbd> for next
              </span>

              <Button
                variant="default"
                size="sm"
                onClick={handleNext}
                className="gap-1 text-xs font-bold rounded-xl shadow-md glow-primary"
              >
                Next Meme <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <Card
              key={post.id}
              className="group border border-border/80 bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div
                  className="relative h-56 w-full bg-black/80 overflow-hidden cursor-pointer flex items-center justify-center"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setViewMode("reel");
                  }}
                >
                  <img
                    src={post.mediaUrl}
                    alt={post.title}
                    className="size-full object-cover transition-transform group-hover:scale-105 duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      <Maximize2 className="size-3.5" /> Open in Reel View
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-muted-foreground">
                    <span className="text-primary">{post.subreddit}</span>
                    <span>🔥 {post.ups.toLocaleString()}</span>
                  </div>
                  <h3 className="text-xs font-bold line-clamp-2 text-foreground">{post.title}</h3>
                </div>
              </div>

              <div className="p-4 pt-0 flex items-center justify-between border-t border-border/60 mt-2">
                <button
                  onClick={() => handleToggleLike(post.id)}
                  className={`text-xs font-bold flex items-center gap-1 ${
                    likedPosts.includes(post.id) ? "text-rose-500" : "text-muted-foreground hover:text-rose-500"
                  }`}
                >
                  <Heart className={`size-3.5 ${likedPosts.includes(post.id) ? "fill-rose-500" : ""}`} />
                  <span>Like</span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground p-1"
                    title="Source"
                  >
                    <ExternalLink className="size-3.5" />
                  </a>
                  <button
                    onClick={() => handleShare(post)}
                    className="text-muted-foreground hover:text-foreground p-1"
                    title="Share"
                  >
                    <Share2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Feed Preferences Dialog */}
      <Dialog open={preferencesOpen} onOpenChange={setPreferencesOpen}>
        <DialogContent className="max-w-md p-6 bg-card border border-border rounded-3xl shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold font-heading flex items-center gap-2">
              <SlidersHorizontal className="size-5 text-primary" />
              XD Feed Preferences
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2 text-xs">
            <div>
              <p className="font-bold text-foreground mb-2">Available Content Niches</p>
              <div className="flex flex-wrap gap-2">
                {NICHE_LIST.map((niche) => (
                  <button
                    key={niche}
                    onClick={() => {
                      setSelectedNiche(niche);
                      setPreferencesOpen(false);
                    }}
                    className={`rounded-xl px-3 py-1.5 font-bold transition-all ${
                      selectedNiche === niche
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "border border-border bg-muted hover:bg-muted/80 text-foreground"
                    }`}
                  >
                    #{niche}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-muted/40 p-3 space-y-2">
              <p className="font-bold text-foreground">Keyboard Shortcuts</p>
              <div className="grid grid-cols-2 gap-2 text-muted-foreground">
                <div><kbd className="bg-background px-1.5 py-0.5 rounded border">↓</kbd> / <kbd className="bg-background px-1.5 py-0.5 rounded border">J</kbd> Next</div>
                <div><kbd className="bg-background px-1.5 py-0.5 rounded border">↑</kbd> / <kbd className="bg-background px-1.5 py-0.5 rounded border">K</kbd> Prev</div>
                <div><kbd className="bg-background px-1.5 py-0.5 rounded border">L</kbd> Like</div>
                <div><kbd className="bg-background px-1.5 py-0.5 rounded border">Space</kbd> Play/Pause</div>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t">
              <Button size="sm" onClick={() => setPreferencesOpen(false)}>
                Done
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
