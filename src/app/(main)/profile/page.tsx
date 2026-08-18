"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  UserRound,
  Sparkles,
  Camera,
  Save,
  Check,
  GraduationCap,
  Briefcase,
  Globe,
  Award,
  Layers,
  Users,
  ShieldCheck,
  Mail,
  Calendar,
  ExternalLink,
  MessageCircle,
  ShoppingBag,
  Heart,
  Plus,
  Share2,
  Trash2,
  Phone,
  FileText,
  Bookmark,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AVATARS_BOYS,
  AVATARS_GIRLS,
  CURRENT_USER,
  UserProfile,
  INITIAL_CLUBS,
  INITIAL_POSTS,
  INITIAL_MARKETPLACE,
  Post,
  MarketplaceItem,
} from "@/lib/constants";
import {
  getActiveUser,
  updateUserProfile,
  getJoinedClubs,
  getPosts,
  getMarketplaceItems,
} from "@/lib/supabase-service";

interface Achievement {
  id: string;
  title: string;
  issuer: string;
  issue_date?: string;
  credential_url?: string;
  description?: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile>(CURRENT_USER);
  const [joinedClubSlugs, setJoinedClubSlugs] = useState<string[]>(["gdgc", "owasp", "upscmpsc"]);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [userItems, setUserItems] = useState<MarketplaceItem[]>([]);
  
  // Tabs & Modals
  const [activeTab, setActiveTab] = useState("posts");
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const [addCertModalOpen, setAddCertModalOpen] = useState(false);
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Edit form state
  const [name, setName] = useState(CURRENT_USER.name);
  const [username, setUsername] = useState(CURRENT_USER.username);
  const [branch, setBranch] = useState(CURRENT_USER.branch);
  const [year, setYear] = useState(CURRENT_USER.year);
  const [prn, setPrn] = useState(CURRENT_USER.prn || "122B1B049");
  const [bio, setBio] = useState(CURRENT_USER.bio);
  const [skillsString, setSkillsString] = useState(CURRENT_USER.skills.join(", "));
  const [linkedinUrl, setLinkedinUrl] = useState("https://linkedin.com/in/dnyaneshwari");
  const [phone, setPhone] = useState("+91 98765 43210");

  // Achievements / Flex State
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: "a1",
      title: "Google Cloud Certified: Cloud Digital Leader",
      issuer: "Google Cloud",
      issue_date: "Aug 2026",
      credential_url: "https://cloud.google.com/certification",
      description: "Demonstrated knowledge of cloud computing concepts and Google Cloud products and services.",
    },
    {
      id: "a2",
      title: "SIH Internal Hackathon — 1st Runner Up",
      issuer: "Smart India Hackathon PCCOE",
      issue_date: "Jul 2026",
      description: "Built an AI-driven student resource and mentorship portal for regional universities.",
    },
    {
      id: "a3",
      title: "AWS Academy Graduate — Cloud Foundations",
      issuer: "Amazon Web Services (AWS)",
      issue_date: "May 2026",
      credential_url: "https://aws.amazon.com/training/academy/",
      description: "Fundamental understanding of AWS Cloud infrastructure, security, and architectural best practices.",
    },
  ]);

  // New Achievement form state
  const [newCertTitle, setNewCertTitle] = useState("");
  const [newCertIssuer, setNewCertIssuer] = useState("");
  const [newCertDate, setNewCertDate] = useState("");
  const [newCertUrl, setNewCertUrl] = useState("");
  const [newCertDesc, setNewCertDesc] = useState("");

  // Downloaded asset collections
  const localAvatars = [
    "/assets/user1.jpg",
    "/assets/user2.jpg",
    "/assets/user4.jpg",
    "/assets/google-user1.jpg",
    "/assets/google-user2.jpg",
    "/assets/google-user3.jpg",
    "/assets/google-user4.jpg",
    "/assets/google-user5.jpg",
  ];

  const spidermanStickers = [
    { url: "/assets/dark1.svg", label: "Web Crawler" },
    { url: "/assets/dark2.png", label: "Stealth Hero" },
    { url: "/assets/dark3.svg", label: "Spider Crest" },
    { url: "/assets/dark4.svg", label: "Arachnid" },
    { url: "/assets/dark5.png", label: "Neon Weaver" },
    { url: "/assets/dark6.png", label: "Symbiote Mark" },
  ];

  useEffect(() => {
    getActiveUser().then((u) => {
      setUser(u);
      setName(u.name);
      setUsername(u.username);
      setBranch(u.branch);
      setYear(u.year);
      setPrn(u.prn || "122B1B049");
      setBio(u.bio);
      setSkillsString(u.skills.join(", "));
    });

    setJoinedClubSlugs(getJoinedClubs());

    getPosts().then((posts) => {
      // Filter for posts by this user or default to seed posts
      const mine = posts.filter(
        (p) => p.author_username === CURRENT_USER.username || p.author_name === CURRENT_USER.name
      );
      setUserPosts(mine.length > 0 ? mine : INITIAL_POSTS);
    });

    getMarketplaceItems().then((items) => {
      setUserItems(items.slice(0, 2));
    });
  }, []);

  const handleSaveProfile = async () => {
    const skills = skillsString
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const updated = await updateUserProfile({
      name,
      username,
      branch,
      year,
      prn,
      bio,
      skills,
    });

    setUser(updated);
    setEditProfileModalOpen(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleSelectAvatar = async (url: string) => {
    const updated = await updateUserProfile({ avatar_url: url });
    setUser(updated);
    setAvatarModalOpen(false);
  };

  const handleAddAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCertTitle.trim()) return;

    const newAch: Achievement = {
      id: "a_" + Date.now(),
      title: newCertTitle,
      issuer: newCertIssuer || "PCCOE",
      issue_date: newCertDate || "2026",
      credential_url: newCertUrl,
      description: newCertDesc,
    };

    setAchievements([newAch, ...achievements]);
    setNewCertTitle("");
    setNewCertIssuer("");
    setNewCertDate("");
    setNewCertUrl("");
    setNewCertDesc("");
    setAddCertModalOpen(false);
  };

  const joinedClubs = INITIAL_CLUBS.filter((c) =>
    joinedClubSlugs.includes(c.clubusername)
  );

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
      {/* Profile Header Hero Banner */}
      <div className="relative h-56 sm:h-64 w-full rounded-3xl bg-gradient-to-r from-primary via-accent to-primary p-6 sm:p-8 overflow-hidden shadow-2xl flex items-end">
        <div className="absolute inset-0 bg-black/25 backdrop-blur-[1px]" />

        {/* Themed Spider-Man Sticker overlay */}
        <img
          src="/assets/dark1.svg"
          alt="Badge"
          className="absolute top-4 right-6 size-28 opacity-40 pointer-events-none object-contain animate-pulse"
        />

        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between w-full gap-4">
          <div className="flex items-center gap-5">
            <div className="relative group">
              <Avatar className="size-20 sm:size-24 border-4 border-background shadow-2xl">
                <AvatarImage src={user.avatar_url} alt={user.name} className="object-cover" />
                <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                  {user.name[0]}
                </AvatarFallback>
              </Avatar>
              <button
                onClick={() => setAvatarModalOpen(true)}
                className="absolute inset-0 rounded-full bg-black/50 text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity gap-1"
                title="Change Avatar"
              >
                <Camera className="size-5" />
                <span className="text-[9px] font-bold">Edit Avatar</span>
              </button>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
                  {user.name}
                </h1>
                <span className="rounded-full bg-white/20 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
                  {user.year}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/90 font-mono mt-0.5">
                @{user.username} • {user.email}
              </p>
              <p className="text-xs text-white/80 mt-1 flex items-center gap-1.5">
                <GraduationCap className="size-3.5" />
                <span>{user.branch} • PRN: {user.prn || "122B1B049"}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              onClick={() => setEditProfileModalOpen(true)}
              size="sm"
              className="rounded-xl bg-white text-foreground hover:bg-white/90 font-bold text-xs shadow-lg"
            >
              Edit Profile Details
            </Button>
            <Button
              onClick={() => setAvatarModalOpen(true)}
              size="sm"
              variant="outline"
              className="rounded-xl bg-black/40 border-white/30 text-white hover:bg-black/60 font-bold text-xs"
            >
              <Camera className="size-3.5 mr-1" /> Avatars
            </Button>
          </div>
        </div>
      </div>

      {/* Profile Metrics & Bio Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Card: Quick Bio & Contact */}
        <Card className="border border-border bg-card rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
              About Student
            </h3>
            <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
              {user.bio}
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-border/80 text-xs">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="flex items-center gap-2">
                <Share2 className="size-3.5 text-primary" /> LinkedIn
              </span>
              <a href={linkedinUrl} target="_blank" rel="noreferrer" className="text-primary font-semibold hover:underline">
                View Profile
              </a>
            </div>
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="flex items-center gap-2">
                <Phone className="size-3.5 text-accent" /> Phone
              </span>
              <span className="font-mono text-foreground">{phone}</span>
            </div>
          </div>

          {/* Social Stats */}
          <div className="grid grid-cols-2 divide-x divide-border border-t border-border pt-4 text-center">
            <div>
              <p className="text-xl font-black font-heading text-primary">{user.followers}</p>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Connections</p>
            </div>
            <div>
              <p className="text-xl font-black font-heading text-accent">{user.following}</p>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Following</p>
            </div>
          </div>
        </Card>

        {/* Right 2 Columns: Skills & Joined Communities */}
        <Card className="md:col-span-2 border border-border bg-card rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-primary" /> Technical Skills & Badges
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="rounded-xl bg-primary/10 border border-primary/25 px-3 py-1 text-xs font-bold text-primary shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Joined Communities Badges */}
          <div className="border-t border-border/80 pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
              <Users className="size-3.5 text-primary" /> Joined Campus Communities ({joinedClubs.length})
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {joinedClubs.map((club) => (
                <Link
                  key={club.id}
                  href={`/communities/${club.clubusername}`}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-muted/40 p-2.5 hover:bg-muted hover:border-primary/50 transition-all group"
                >
                  <img
                    src={club.logolink}
                    alt={club.clubtitle}
                    className="size-8 rounded-lg object-contain bg-background p-1 border shadow-xs"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold truncate group-hover:text-primary transition-colors">
                      {club.clubtitle}
                    </p>
                    <p className="text-[10px] text-muted-foreground truncate">{club.category}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Main Activity Tabs */}
      <Tabs defaultValue="flex" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md bg-muted/60 p-1 rounded-2xl">
          <TabsTrigger value="flex" className="text-xs font-bold rounded-xl gap-1.5">
            <Award className="size-3.5 text-amber-500" /> Flex & Certificates
          </TabsTrigger>
          <TabsTrigger value="posts" className="text-xs font-bold rounded-xl gap-1.5">
            <FileText className="size-3.5 text-primary" /> Posts ({userPosts.length})
          </TabsTrigger>
          <TabsTrigger value="listings" className="text-xs font-bold rounded-xl gap-1.5">
            <ShoppingBag className="size-3.5 text-accent" /> Shop Listings ({userItems.length})
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Flex & Certifications */}
        <TabsContent value="flex" className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold font-heading">Achievements & Certifications</h3>
              <p className="text-xs text-muted-foreground">
                Verified hackathon wins, licenses, course completions, and student accolades.
              </p>
            </div>

            <Button
              onClick={() => setAddCertModalOpen(true)}
              size="sm"
              className="gap-1.5 font-bold text-xs rounded-xl shadow-sm"
            >
              <Plus className="size-3.5" /> Add Achievement
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((item) => (
              <Card
                key={item.id}
                className="border border-border bg-card rounded-2xl p-5 hover:border-primary/50 transition-all shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0 border border-amber-500/20">
                      <Award className="size-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-foreground">{item.title}</h4>
                      <p className="text-xs text-muted-foreground">
                        {item.issuer} • <span className="font-medium text-foreground">{item.issue_date}</span>
                      </p>
                    </div>
                  </div>

                  {item.credential_url && (
                    <a
                      href={item.credential_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors p-1"
                    >
                      <ExternalLink className="size-4" />
                    </a>
                  )}
                </div>

                {item.description && (
                  <p className="text-xs text-muted-foreground leading-relaxed pl-13">
                    {item.description}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Tab 2: User Posts */}
        <TabsContent value="posts" className="mt-6 space-y-4">
          <div className="space-y-4">
            {userPosts.map((post) => (
              <Card key={post.id} className="border border-border bg-card rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-9">
                      <AvatarImage src={post.author_avatar} alt={post.author_name} />
                      <AvatarFallback>{post.author_name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-xs font-bold">{post.author_name}</p>
                      <p className="text-[10px] text-muted-foreground">{post.created_at}</p>
                    </div>
                  </div>

                  {post.community && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {post.community}
                    </span>
                  )}
                </div>

                <p className="text-sm text-foreground whitespace-pre-line">{post.content}</p>

                {post.image_url && (
                  <div className="rounded-xl overflow-hidden max-h-60 border">
                    <img src={post.image_url} alt="Post" className="size-full object-cover" />
                  </div>
                )}

                <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t">
                  <span className="flex items-center gap-1 font-semibold text-rose-500">
                    <Heart className="size-3.5 fill-rose-500" /> {post.likes_count} likes
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="size-3.5" /> {post.replies_count} comments
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Tab 3: Shop Listings */}
        <TabsContent value="listings" className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {userItems.map((item) => (
              <Card key={item.id} className="border border-border bg-card rounded-2xl p-4 shadow-sm flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent">
                      {item.condition}
                    </span>
                    <span className="text-sm font-black font-heading text-primary">
                      ₹{item.price}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm">{item.itemname}</h4>
                  <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>
                </div>

                <div className="pt-3 mt-3 border-t flex items-center justify-between text-xs text-muted-foreground">
                  <span>{item.category}</span>
                  <Link href="/exchange">
                    <Button variant="outline" size="sm" className="h-7 text-[11px] rounded-lg">
                      View in Shop
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Modal 1: Choose Avatar & Stickers Gallery */}
      <Dialog open={avatarModalOpen} onOpenChange={setAvatarModalOpen}>
        <DialogContent className="max-w-2xl p-6 bg-card border border-border rounded-3xl shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold font-heading flex items-center gap-2">
              <Camera className="size-5 text-primary" />
              Choose Profile Avatar & Stickers
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-4 max-h-[65vh] overflow-y-auto no-scrollbar pr-1">
            {/* Section 1: User Avatars & Photos */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2.5 flex items-center gap-1.5">
                <Sparkles className="size-3.5" /> Google & Student Avatars
              </p>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
                {localAvatars.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectAvatar(url)}
                    className="size-16 rounded-2xl border-2 border-border p-1 hover:border-primary hover:scale-110 transition-all bg-muted overflow-hidden flex items-center justify-center shadow-sm"
                  >
                    <img src={url} alt={`Local Avatar ${i}`} className="size-full object-cover rounded-xl" />
                  </button>
                ))}
              </div>
            </div>

            {/* Section 2: Spider-Man Themed Stickers */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-rose-500 mb-2.5 flex items-center gap-1.5">
                <Award className="size-3.5" /> Spider-Man Themed Stickers
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {spidermanStickers.map((sticker, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectAvatar(sticker.url)}
                    className="h-20 rounded-2xl border-2 border-border p-2 hover:border-primary hover:scale-105 transition-all bg-muted/60 flex flex-col items-center justify-center shadow-sm gap-1"
                  >
                    <img src={sticker.url} alt={sticker.label} className="size-12 object-contain" />
                    <span className="text-[9px] font-bold text-muted-foreground">{sticker.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Section 3: Illustrated Characters Set A */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                Illustrated Characters — Series 1
              </p>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {AVATARS_GIRLS.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectAvatar(url)}
                    className="size-14 rounded-xl border-2 border-border p-1 hover:border-primary hover:scale-110 transition-all bg-muted overflow-hidden flex items-center justify-center"
                  >
                    <img src={url} alt={`Avatar G${i}`} className="size-full object-cover rounded-lg" />
                  </button>
                ))}
              </div>
            </div>

            {/* Section 4: Illustrated Characters Set B */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                Illustrated Characters — Series 2
              </p>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {AVATARS_BOYS.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectAvatar(url)}
                    className="size-14 rounded-xl border-2 border-border p-1 hover:border-primary hover:scale-110 transition-all bg-muted overflow-hidden flex items-center justify-center"
                  >
                    <img src={url} alt={`Avatar B${i}`} className="size-full object-cover rounded-lg" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal 2: Edit Profile Details */}
      <Dialog open={editProfileModalOpen} onOpenChange={setEditProfileModalOpen}>
        <DialogContent className="max-w-xl p-6 bg-card border border-border rounded-3xl shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold font-heading">
              Edit Student Profile
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2 max-h-[65vh] overflow-y-auto no-scrollbar pr-1">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase">Full Name</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase">Username</label>
                <Input value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase">Department</label>
                <Input value={branch} onChange={(e) => setBranch(e.target.value)} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase">Academic Year</label>
                <Input value={year} onChange={(e) => setYear(e.target.value)} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase">PRN Number</label>
                <Input value={prn} onChange={(e) => setPrn(e.target.value)} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase">Phone</label>
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1" />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-muted-foreground uppercase">LinkedIn Profile URL</label>
              <Input value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} className="mt-1" />
            </div>

            <div>
              <label className="text-xs font-bold text-muted-foreground uppercase">Skills (comma separated)</label>
              <Input value={skillsString} onChange={(e) => setSkillsString(e.target.value)} className="mt-1" />
            </div>

            <div>
              <label className="text-xs font-bold text-muted-foreground uppercase">Bio / About</label>
              <Textarea value={bio} onChange={(e) => setBio(e.target.value)} className="mt-1 min-h-[80px]" />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t">
              <Button variant="outline" size="sm" onClick={() => setEditProfileModalOpen(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleSaveProfile} className="gap-1.5 font-bold">
                <Save className="size-3.5" /> Save Profile
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal 3: Add Achievement / Flex */}
      <Dialog open={addCertModalOpen} onOpenChange={setAddCertModalOpen}>
        <DialogContent className="max-w-md p-6 bg-card border border-border rounded-3xl shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold font-heading flex items-center gap-2">
              <Award className="size-5 text-amber-500" /> Add Certification or Achievement
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleAddAchievement} className="space-y-4 mt-2">
            <div>
              <label className="text-xs font-bold text-muted-foreground uppercase">Certificate / Title *</label>
              <Input
                value={newCertTitle}
                onChange={(e) => setNewCertTitle(e.target.value)}
                placeholder="e.g. AWS Solutions Architect / SIH Finalist"
                required
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-muted-foreground uppercase">Issuing Organization *</label>
              <Input
                value={newCertIssuer}
                onChange={(e) => setNewCertIssuer(e.target.value)}
                placeholder="e.g. Google Cloud / PCCOE / HackerRank"
                required
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase">Issue Date</label>
                <Input
                  value={newCertDate}
                  onChange={(e) => setNewCertDate(e.target.value)}
                  placeholder="e.g. Aug 2026"
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase">Credential Link</label>
                <Input
                  value={newCertUrl}
                  onChange={(e) => setNewCertUrl(e.target.value)}
                  placeholder="https://..."
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-muted-foreground uppercase">Short Description</label>
              <Textarea
                value={newCertDesc}
                onChange={(e) => setNewCertDesc(e.target.value)}
                placeholder="Key skills demonstrated..."
                className="mt-1 min-h-[70px]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t">
              <Button type="button" variant="outline" size="sm" onClick={() => setAddCertModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm" className="gap-1.5 font-bold">
                <Plus className="size-3.5" /> Add to Flex
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
