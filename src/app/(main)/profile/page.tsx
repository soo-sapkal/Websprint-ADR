"use client";

import { useEffect, useState } from "react";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
} from "@/lib/constants";
import { getActiveUser, updateUserProfile } from "@/lib/supabase-service";

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile>(CURRENT_USER);
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Form edit state
  const [name, setName] = useState(CURRENT_USER.name);
  const [username, setUsername] = useState(CURRENT_USER.username);
  const [branch, setBranch] = useState(CURRENT_USER.branch);
  const [year, setYear] = useState(CURRENT_USER.year);
  const [prn, setPrn] = useState(CURRENT_USER.prn || "122B1B049");
  const [bio, setBio] = useState(CURRENT_USER.bio);
  const [skillsString, setSkillsString] = useState(CURRENT_USER.skills.join(", "));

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
  }, []);

  const handleSave = async () => {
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
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleSelectAvatar = async (url: string) => {
    const updated = await updateUserProfile({ avatar_url: url });
    setUser(updated);
    setAvatarModalOpen(false);
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      {/* Profile Header Banner */}
      <div className="relative h-44 w-full rounded-3xl bg-gradient-to-r from-primary via-accent to-primary/80 p-6 overflow-hidden shadow-lg flex items-end">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 flex items-center justify-between w-full">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary-foreground/80">
              Student Profile
            </span>
            <h1 className="text-2xl font-black font-heading text-primary-foreground">
              {user.name}
            </h1>
            <p className="text-xs text-primary-foreground/90 font-mono">
              @{user.username} • {user.email}
            </p>
          </div>
        </div>
      </div>

      {/* Main Profile Info Card */}
      <Card className="border border-border bg-card rounded-2xl p-6 shadow-sm -mt-10 relative z-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-border/80">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Avatar className="size-20 border-4 border-background shadow-xl">
                <AvatarImage src={user.avatar_url} alt={user.name} />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              <button
                onClick={() => setAvatarModalOpen(true)}
                className="absolute inset-0 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                title="Change Avatar"
              >
                <Camera className="size-5" />
              </button>
            </div>

            <div>
              <h2 className="text-lg font-bold font-heading">{user.name}</h2>
              <p className="text-xs text-muted-foreground">{user.branch} • {user.year}</p>
              <div className="flex items-center gap-4 text-xs font-semibold text-foreground mt-2">
                <span>
                  <strong className="text-primary">{user.followers}</strong> connections
                </span>
                <span>
                  <strong className="text-primary">{user.following}</strong> following
                </span>
              </div>
            </div>
          </div>

          <Button
            onClick={() => setAvatarModalOpen(true)}
            variant="outline"
            size="sm"
            className="gap-2 text-xs font-semibold"
          >
            <Camera className="size-3.5" /> Choose Avatar
          </Button>
        </div>

        {/* Edit Form */}
        <div className="space-y-4 pt-6">
          <h3 className="text-sm font-bold font-heading uppercase tracking-wider text-muted-foreground">
            Academic & Personal Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-muted-foreground">Full Name</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 text-sm font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground">Username</label>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 text-sm font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground">Department / Branch</label>
              <Input
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="mt-1 text-sm font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground">Academic Year</label>
              <Input
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="mt-1 text-sm font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground">PRN Number</label>
              <Input
                value={prn}
                onChange={(e) => setPrn(e.target.value)}
                className="mt-1 text-sm font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground">
                Technical Skills (Comma separated)
              </label>
              <Input
                value={skillsString}
                onChange={(e) => setSkillsString(e.target.value)}
                className="mt-1 text-sm font-medium"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground">Bio / About Me</label>
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="mt-1 text-sm min-h-[90px]"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
            {savedSuccess && (
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <Check className="size-4" /> Profile updated successfully!
              </span>
            )}
            <Button onClick={handleSave} className="gap-2 font-semibold text-xs shadow-md">
              <Save className="size-3.5" /> Save Changes
            </Button>
          </div>
        </div>
      </Card>

      {/* Avatar Picker Modal */}
      <Dialog open={avatarModalOpen} onOpenChange={setAvatarModalOpen}>
        <DialogContent className="max-w-2xl p-6 bg-card border border-border rounded-2xl shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold font-heading">
              Select an Illustrated Avatar
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2 max-h-[60vh] overflow-y-auto no-scrollbar pr-1">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Characters — Set A
              </p>
              <div className="grid grid-cols-5 gap-3">
                {AVATARS_GIRLS.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectAvatar(url)}
                    className="size-16 sm:size-20 rounded-2xl border-2 border-border p-1 hover:border-primary hover:scale-105 transition-all bg-muted overflow-hidden flex items-center justify-center"
                  >
                    <img src={url} alt={`Avatar G${i}`} className="size-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Characters — Set B
              </p>
              <div className="grid grid-cols-5 gap-3">
                {AVATARS_BOYS.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectAvatar(url)}
                    className="size-16 sm:size-20 rounded-2xl border-2 border-border p-1 hover:border-primary hover:scale-105 transition-all bg-muted overflow-hidden flex items-center justify-center"
                  >
                    <img src={url} alt={`Avatar B${i}`} className="size-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
