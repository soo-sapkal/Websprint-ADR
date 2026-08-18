"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const RECOMMENDED_COMMUNITIES = [
  { name: "Google Developer Groups", members: 482 },
  { name: "National Service Scheme", members: 391 },
  { name: "Institution's Innovation Council", members: 265 },
];

const FRIENDS = [
  { name: "C157_Shravan Kolhe", online: true, initial: "S" },
  { name: "FELINA MATHEW", online: false, initial: "F" },
  { name: "SHUJA MIRZA", online: true, initial: "S" },
];

const SUGGESTED = [
  { name: "C157_Shravan Kolhe", initial: "S" },
  { name: "FELINA MATHEW", initial: "F" },
  { name: "SHUJA MIRZA", initial: "S" },
];

export function RightSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col gap-6 overflow-y-auto border-l bg-background px-4 py-6 lg:flex">
      <section>
        <h2 className="mb-3 px-2 text-sm font-semibold">Communities</h2>
        <div className="flex flex-col gap-2">
          {RECOMMENDED_COMMUNITIES.map((community) => (
            <div
              key={community.name}
              className="rounded-lg border p-3 text-sm hover:bg-accent"
            >
              <p className="font-medium">{community.name}</p>
              <p className="text-xs text-muted-foreground">
                {community.members} members
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 px-2 text-sm font-semibold">Friends</h2>
        <div className="flex flex-col gap-2">
          {FRIENDS.map((friend) => (
            <div
              key={friend.name}
              className="flex items-center gap-3 rounded-lg p-2 hover:bg-accent"
            >
              <Avatar className="size-8">
                <AvatarImage src="" alt={friend.name} />
                <AvatarFallback>{friend.initial}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{friend.name}</p>
                <p className="text-xs text-muted-foreground">
                  {friend.online ? (
                    <span className="flex items-center gap-1 text-green-600">
                      <span className="size-1.5 rounded-full bg-green-600" />
                      Online
                    </span>
                  ) : (
                    "Offline"
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 px-2 text-sm font-semibold">Connect</h2>
        <div className="flex flex-col gap-2">
          {SUGGESTED.map((person) => (
            <div
              key={person.name}
              className="flex items-center gap-3 rounded-lg border p-2"
            >
              <Avatar className="size-8">
                <AvatarFallback>{person.initial}</AvatarFallback>
              </Avatar>
              <p className="min-w-0 flex-1 truncate text-sm">{person.name}</p>
              <Badge variant="outline">Connect</Badge>
              <Button variant="ghost" size="icon" className="size-8">
                Message
              </Button>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}