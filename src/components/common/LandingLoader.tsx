"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

const LIGHT_LOADER = "https://res.cloudinary.com/dgd5sfnrq/video/upload/v1771391872/coh-loader-light_pmzlpg.mp4";
const DARK_LOADER = "https://res.cloudinary.com/dgd5sfnrq/video/upload/v1771391874/coh-loader-dark_nhdslp.mp4";

interface LandingLoaderProps {
  onLoadingComplete: () => void;
}

export function LandingLoader({ onLoadingComplete }: LandingLoaderProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [fading, setFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setMounted(true);

    const video = videoRef.current;
    const targetDuration = 2.5;

    const handleLoadedMetadata = () => {
      if (video && video.duration) {
        video.playbackRate = Math.max(1, video.duration / targetDuration);
      }
    };

    if (video) {
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
    }

    // Safety timeout to dismiss loader after max 3.2 seconds
    const timer = setTimeout(() => {
      dismissLoader();
    }, 3200);

    return () => {
      if (video) {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      }
      clearTimeout(timer);
    };
  }, []);

  const dismissLoader = () => {
    setFading(true);
    setTimeout(() => {
      onLoadingComplete();
    }, 450);
  };

  const videoSrc = mounted && resolvedTheme === "dark" ? DARK_LOADER : LIGHT_LOADER;

  return (
    <div
      className={`fixed inset-0 z-[99999] h-screen w-screen bg-background flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        playsInline
        onEnded={dismissLoader}
        onError={dismissLoader}
        className="h-full w-full object-cover select-none"
      />
    </div>
  );
}
