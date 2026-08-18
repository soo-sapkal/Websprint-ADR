"use client";

import { useState } from "react";
import { Sparkles, X, Send, Bot, User, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BUDDY_IMAGE } from "@/lib/constants";

interface ChatMessage {
  sender: "buddy" | "user";
  text: string;
  timestamp: string;
}

export function BuddyWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "buddy",
      text: "Hi! I am your PCCOE Campus Buddy 🎓 Ask me anything about clubs, exams, canteen menu, library timings, or where to find classrooms!",
      timestamp: "Just now",
    },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = {
      sender: "user",
      text: input,
      timestamp: "Just now",
    };

    const query = input.toLowerCase();
    let replyText = "I'm here to help! You can check the Communities tab for student chapters, Calendar for SPPU exam schedules, or Map to find campus buildings.";

    if (query.includes("exam") || query.includes("insem") || query.includes("timetable")) {
      replyText = "📅 In-Sem exams for SE, TE, and BE begin on September 24th, 2026. Check the Calendar tab for the detailed branch-wise timetable.";
    } else if (query.includes("club") || query.includes("gdgc") || query.includes("acm") || query.includes("owasp")) {
      replyText = "🚀 PCCOE has 10+ active clubs including GDGC, ACM, OWASP, GFG, AIMSA, and Robotics! You can explore and join them in the Communities tab.";
    } else if (query.includes("canteen") || query.includes("food") || query.includes("nescafe")) {
      replyText = "🥪 The Student Cafeteria and Nescafe kiosk are located at the Central Campus Courtyard. Open 8:30 AM to 7:00 PM.";
    } else if (query.includes("library") || query.includes("reading hall")) {
      replyText = "📚 The Central Library is on the 3rd floor, Central Block. The Reading Hall is currently open 24x7 for upcoming exam preparations!";
    } else if (query.includes("drafter") || query.includes("calculator") || query.includes("buy") || query.includes("sell")) {
      replyText = "🛍️ Need drafters, scientific calculators, or books? Check out the Exchange (Shop) tab to buy and sell second-hand gear with peers!";
    } else if (query.includes("message") || query.includes("chat") || query.includes("connect")) {
      replyText = "💬 In the Connect tab, all direct chats are ephemeral and self-destruct 30 seconds after being read for privacy.";
    }

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "buddy",
          text: replyText,
          timestamp: "Just now",
        },
      ]);
    }, 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2 rounded-full bg-primary p-3 text-primary-foreground shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-primary/30"
          title="Ask Campus Buddy"
        >
          <img
            src={BUDDY_IMAGE}
            alt="Campus Buddy"
            className="size-8 object-contain transition-transform group-hover:rotate-12"
          />
          <span className="hidden pr-2 text-sm font-semibold sm:inline-block">
            Ask Buddy
          </span>
          <span className="absolute -top-1 -right-1 flex size-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex size-3 rounded-full bg-accent"></span>
          </span>
        </button>
      ) : (
        <div className="flex h-[480px] w-[340px] sm:w-[380px] flex-col rounded-2xl border border-border bg-card shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b bg-muted/50 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <img
                src={BUDDY_IMAGE}
                alt="Buddy"
                className="size-8 object-contain"
              />
              <div>
                <h3 className="text-sm font-bold flex items-center gap-1.5">
                  PCCOE Buddy <Sparkles className="size-3.5 text-accent" />
                </h3>
                <p className="text-[11px] text-muted-foreground">
                  AI Campus Assistant • Online
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              onClick={() => setIsOpen(false)}
            >
              <X className="size-4" />
            </Button>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2.5 ${
                  msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {msg.sender === "buddy" ? (
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Bot className="size-4" />
                  </div>
                ) : (
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <User className="size-4" />
                  </div>
                )}
                <div
                  className={`rounded-2xl px-3.5 py-2 max-w-[80%] text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-none"
                      : "bg-muted text-foreground rounded-tl-none border"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick suggestions */}
          <div className="px-3 py-1.5 flex gap-1.5 overflow-x-auto no-scrollbar border-t bg-muted/20">
            {["Exams Schedule", "Clubs Info", "Library Hours", "Marketplace"].map((chip) => (
              <button
                key={chip}
                onClick={() => {
                  setInput(chip);
                }}
                className="whitespace-nowrap rounded-full border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="border-t p-3 bg-card flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask anything about PCCOE..."
              className="text-xs h-9"
            />
            <Button size="icon" className="size-9 shrink-0" onClick={handleSend}>
              <Send className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
