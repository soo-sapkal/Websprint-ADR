"use client";

import { useState, useEffect, useRef } from "react";
import {
  Gamepad2,
  Sparkles,
  Trophy,
  RotateCcw,
  Zap,
  Play,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ==========================================
// GAME 1: CLASSIC SNAKE
// ==========================================
function SnakeGame() {
  const [snake, setSnake] = useState<{ x: number; y: number }[]>([
    { x: 10, y: 10 },
  ]);
  const [food, setFood] = useState<{ x: number; y: number }>({ x: 5, y: 5 });
  const [dir, setDir] = useState<string>("RIGHT");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: Math.floor(Math.random() * 18), y: Math.floor(Math.random() * 18) });
    setDir("RIGHT");
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const interval = setInterval(() => {
      setSnake((prev) => {
        const head = { ...prev[0] };
        if (dir === "UP") head.y -= 1;
        if (dir === "DOWN") head.y += 1;
        if (dir === "LEFT") head.x -= 1;
        if (dir === "RIGHT") head.x += 1;

        // Wall collision (20x20 grid)
        if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
          setGameOver(true);
          setIsPlaying(false);
          return prev;
        }

        // Self collision
        if (prev.some((seg) => seg.x === head.x && seg.y === head.y)) {
          setGameOver(true);
          setIsPlaying(false);
          return prev;
        }

        const newSnake = [head, ...prev];

        // Food collision
        if (head.x === food.x && head.y === food.y) {
          setScore((s) => {
            const next = s + 10;
            if (next > highScore) setHighScore(next);
            return next;
          });
          setFood({
            x: Math.floor(Math.random() * 18),
            y: Math.floor(Math.random() * 18),
          });
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [isPlaying, gameOver, dir, food, highScore]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" && dir !== "DOWN") setDir("UP");
      if (e.key === "ArrowDown" && dir !== "UP") setDir("DOWN");
      if (e.key === "ArrowLeft" && dir !== "RIGHT") setDir("LEFT");
      if (e.key === "ArrowRight" && dir !== "LEFT") setDir("RIGHT");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [dir]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center justify-between w-full max-w-sm px-2">
        <div className="text-sm font-bold flex items-center gap-1.5 text-primary">
          <Trophy className="size-4" /> High: {highScore}
        </div>
        <div className="text-sm font-bold text-foreground">Score: {score}</div>
      </div>

      {/* Grid Canvas */}
      <div className="relative size-72 sm:size-80 rounded-2xl border-2 border-border bg-card shadow-inner overflow-hidden grid grid-cols-20 grid-rows-20">
        {/* Render Snake */}
        {snake.map((seg, i) => (
          <div
            key={i}
            style={{
              gridColumnStart: seg.x + 1,
              gridRowStart: seg.y + 1,
            }}
            className={`rounded-sm ${i === 0 ? "bg-primary" : "bg-primary/70"}`}
          />
        ))}

        {/* Render Food */}
        <div
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
          className="rounded-full bg-rose-500 animate-pulse"
        />

        {/* Overlay if not playing */}
        {!isPlaying && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
            <p className="text-base font-bold font-heading">
              {gameOver ? "Game Over! 💀" : "Classic Campus Snake"}
            </p>
            {gameOver && <p className="text-xs text-muted-foreground">Final Score: {score}</p>}
            <Button onClick={resetGame} size="sm" className="gap-2 font-semibold">
              <Play className="size-3.5" /> {gameOver ? "Play Again" : "Start Game"}
            </Button>
            <p className="text-[10px] text-muted-foreground">Use Arrow Keys to control</p>
          </div>
        )}
      </div>

      {/* Mobile Controls */}
      <div className="grid grid-cols-3 gap-2 w-48 sm:hidden mt-2">
        <div />
        <Button size="sm" variant="outline" onClick={() => dir !== "DOWN" && setDir("UP")}>
          ▲
        </Button>
        <div />
        <Button size="sm" variant="outline" onClick={() => dir !== "RIGHT" && setDir("LEFT")}>
          ◀
        </Button>
        <Button size="sm" variant="outline" onClick={() => dir !== "UP" && setDir("DOWN")}>
          ▼
        </Button>
        <Button size="sm" variant="outline" onClick={() => dir !== "LEFT" && setDir("RIGHT")}>
          ▶
        </Button>
      </div>
    </div>
  );
}

// ==========================================
// GAME 2: SPEED TYPING CHALLENGE
// ==========================================
function TypingGame() {
  const sampleTexts = [
    "PCCOE Pune is accredited with Grade A++ and fosters innovation across computer science and engineering disciplines.",
    "Cohort is the unified student platform bringing together over 30 clubs, peer connections, and campus utilities.",
    "Full stack development requires mastering data structures, algorithms, frontend reactivity, and cloud databases.",
  ];

  const [textIndex, setTextIndex] = useState(0);
  const [input, setInput] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const targetText = sampleTexts[textIndex];

  const handleInputChange = (val: string) => {
    if (!startTime) setStartTime(Date.now());
    setInput(val);

    if (val === targetText) {
      const timeTakenMinutes = (Date.now() - (startTime || Date.now())) / 60000;
      const wordCount = targetText.split(" ").length;
      const speed = Math.round(wordCount / Math.max(0.05, timeTakenMinutes));
      setWpm(speed);
      setCompleted(true);
    }
  };

  const resetTyping = () => {
    setTextIndex((prev) => (prev + 1) % sampleTexts.length);
    setInput("");
    setStartTime(null);
    setWpm(null);
    setCompleted(false);
  };

  return (
    <div className="flex flex-col items-center gap-4 max-w-lg mx-auto">
      <Card className="border border-border bg-card p-5 rounded-2xl w-full">
        <p className="text-sm font-medium leading-relaxed font-mono select-none text-muted-foreground bg-muted/50 p-4 rounded-xl border">
          {targetText}
        </p>

        <textarea
          value={input}
          onChange={(e) => handleInputChange(e.target.value)}
          disabled={completed}
          placeholder="Start typing the text above to test your WPM speed..."
          className="mt-4 w-full h-24 rounded-xl border border-input bg-transparent p-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />

        {completed && wpm !== null && (
          <div className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center">
            <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
              ⚡ Incredible! Typing Speed: {wpm} WPM
            </p>
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <Button onClick={resetTyping} size="sm" variant="outline" className="gap-1.5 text-xs">
            <RotateCcw className="size-3.5" /> Next Sentence
          </Button>
          {wpm && <span className="text-xs font-bold text-primary">Score: {wpm} WPM</span>}
        </div>
      </Card>
    </div>
  );
}

export default function ArcadePage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
          <Sparkles className="size-4" /> Study Break Arcade
        </div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">
          c/arcade — Campus Mini Games
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Take a short study break between lectures, solve number puzzles, play snake, or sharpen your typing speed!
        </p>
      </div>

      {/* Arcade Tabs */}
      <Tabs defaultValue="snake" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto bg-muted/60 p-1">
          <TabsTrigger value="snake" className="text-xs font-semibold gap-2">
            <Gamepad2 className="size-4" /> Classic Snake
          </TabsTrigger>
          <TabsTrigger value="typing" className="text-xs font-semibold gap-2">
            <Zap className="size-4" /> Speed Typing Test
          </TabsTrigger>
        </TabsList>

        <TabsContent value="snake" className="mt-6">
          <SnakeGame />
        </TabsContent>

        <TabsContent value="typing" className="mt-6">
          <TypingGame />
        </TabsContent>
      </Tabs>
    </div>
  );
}
