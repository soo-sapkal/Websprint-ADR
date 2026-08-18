"use client";

import { TomTomConfig } from "@tomtom-org/maps-sdk/core";
import { TomTomMap } from "@tomtom-org/maps-sdk/map";
import { useEffect, useRef } from "react";

interface CampusMapProps {
  className?: string;
  center?: [number, number];
  zoom?: number;
}

export function CampusMap({
  className,
  center = [73.7653, 18.6505],
  zoom = 15,
}: CampusMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<TomTomMap | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const apiKey = process.env.NEXT_PUBLIC_TOMTOM_API_KEY ?? "";

    // Global config also feeds the /services bundle (search, geocoding, routing).
    TomTomConfig.instance.put({ apiKey });

    const map = new TomTomMap({
      apiKey,
      mapLibre: {
        container: containerRef.current,
        center,
        zoom,
      },
    });

    // Advanced markers/layers go through map.mapLibreMap.
    mapRef.current = map;

    return () => {
      map.mapLibreMap.remove();
      mapRef.current = null;
    };
  }, [center, zoom]);

  return <div ref={containerRef} className={className} />;
}