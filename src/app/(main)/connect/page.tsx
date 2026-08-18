"use client";

import { useEffect, useState, useRef } from "react";
import {
  MessageCircle,
  Send,
  Shield,
  Clock,
  CheckCheck,
  Sparkles,
  Lock,
  Search,
  Timer,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { INITIAL_PEERS, CURRENT_USER, UserProfile } from "@/lib/constants";
import {
  EphemeralMessage,
  getEphemeralMessages,
  sendEphemeralMessage,
  markMessageReadWithTimer,
  getActiveUser,
} from "@/lib/supabase-service";

export default function ConnectPage() {
  const [peers, setPeers] = useState<UserProfile[]>(INITIAL_PEERS);
  const [selectedPeer, setSelectedPeer] = useState<UserProfile>(INITIAL_PEERS[0]);
  const [messages, setMessages] = useState<EphemeralMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [user, setUser] = useState<UserProfile>(CURRENT_USER);
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(() => Date.now());

  const loadMessages = async (peerId: string) => {
    const msgs = await getEphemeralMessages(peerId);
    setMessages(msgs);

    // Trigger ephemeral 30s timer for incoming unread messages
    msgs.forEach((m) => {
      if (m.recipient_id === "u_dnyaneshwari" && !m.read) {
        markMessageReadWithTimer(m.id, 30);
      }
    });
  };

  useEffect(() => {
    getActiveUser().then((activeUser) => {
      setUser(activeUser);
      void loadMessages(selectedPeer.id);
    });

    // Refresh every 1 second to update countdown timers and delete expired messages
    const interval = setInterval(() => {
      setNow(Date.now());
      void loadMessages(selectedPeer.id);
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedPeer.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim()) return;
    const sent = await sendEphemeralMessage(selectedPeer.id, inputText.trim());
    setMessages((prev) => [...prev, sent]);
    setInputText("");
  };

  const filteredPeers = peers.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.branch.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="mx-auto flex h-[calc(100vh-4rem)] lg:h-screen w-full max-w-6xl flex-col lg:flex-row gap-4 p-4 lg:p-6 overflow-hidden">
      {/* Left Chat List */}
      <div className="w-full lg:w-80 flex flex-col rounded-2xl border border-border bg-card shadow-sm overflow-hidden shrink-0">
        <div className="p-4 border-b border-border/80 flex flex-col gap-3 bg-muted/20">
          <div className="flex items-center justify-between">
            <h2 className="font-bold font-heading text-lg flex items-center gap-2">
              <MessageCircle className="size-5 text-primary" />
              Connect Chats
            </h2>
            <span className="flex items-center gap-1 text-[11px] font-bold text-accent bg-accent/15 px-2.5 py-0.5 rounded-full">
              <Timer className="size-3" /> 30s Ephemeral
            </span>
          </div>

          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="pl-8 h-8 text-xs bg-background"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1 no-scrollbar">
          {filteredPeers.map((peer) => {
            const isSelected = selectedPeer.id === peer.id;
            return (
              <button
                key={peer.id}
                onClick={() => setSelectedPeer(peer)}
                className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition-all ${
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "hover:bg-muted text-foreground"
                }`}
              >
                <div className="relative shrink-0">
                  <Avatar className="size-10 border">
                    <AvatarImage src={peer.avatar_url} alt={peer.name} />
                    <AvatarFallback>{peer.name[0]}</AvatarFallback>
                  </Avatar>
                  <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-emerald-500 ring-2 ring-card" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="truncate text-xs font-bold">{peer.name}</p>
                    <span className={`text-[10px] ${isSelected ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                      Online
                    </span>
                  </div>
                  <p className={`truncate text-[11px] ${isSelected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                    {peer.branch.split(" ")[0]} • {peer.year.split(" ")[0]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Active Chat Window */}
      <div className="flex flex-1 flex-col rounded-2xl border border-border bg-card shadow-sm overflow-hidden min-w-0">
        {/* Chat Header */}
        <div className="flex items-center justify-between border-b border-border p-4 bg-muted/20">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar className="size-10 border">
              <AvatarImage src={selectedPeer.avatar_url} alt={selectedPeer.name} />
              <AvatarFallback>{selectedPeer.name[0]}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <h3 className="font-bold text-sm truncate">{selectedPeer.name}</h3>
              <p className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                <span>@{selectedPeer.username} • {selectedPeer.branch}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border">
            <Lock className="size-3 text-emerald-600" />
            <span className="hidden sm:inline">Self-destructs in 30s</span>
          </div>
        </div>

        {/* Security & Ephemeral Notice Banner */}
        <div className="bg-primary/5 border-b border-primary/10 px-4 py-2 text-[11px] text-center text-primary font-medium flex items-center justify-center gap-2">
          <Shield className="size-3.5" />
          <span>Encrypted ephemeral chat: Received messages disappear 30 seconds after viewing.</span>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 no-scrollbar">
          {messages.map((msg) => {
            const isMe = msg.sender_id === "u_dnyaneshwari";
            const timeLeft = msg.expires_at ? Math.max(0, Math.ceil((msg.expires_at - now) / 1000)) : null;

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
              >
                <div
                  className={`relative max-w-[85%] sm:max-w-md rounded-2xl p-4 text-xs leading-relaxed shadow-sm ${
                    isMe
                      ? "bg-primary text-primary-foreground rounded-tr-none"
                      : "bg-muted text-foreground border border-border rounded-tl-none"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>

                  <div
                    className={`mt-2 flex items-center justify-end gap-2 text-[10px] ${
                      isMe ? "text-primary-foreground/70" : "text-muted-foreground"
                    }`}
                  >
                    <span>{msg.created_at}</span>
                    {timeLeft !== null && (
                      <span className="flex items-center gap-1 font-bold text-amber-500 bg-amber-500/15 px-1.5 py-0.5 rounded">
                        <Clock className="size-3 animate-spin" />
                        {timeLeft}s
                      </span>
                    )}
                    {isMe && <CheckCheck className="size-3.5 text-primary-foreground" />}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input Box */}
        <div className="border-t border-border p-4 bg-card flex items-center gap-3">
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder={`Message @${selectedPeer.username} (disappears in 30s)...`}
            className="text-sm h-10"
          />
          <Button onClick={handleSend} disabled={!inputText.trim()} size="icon" className="size-10 shrink-0">
            <Send className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
