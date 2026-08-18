"use client";

const SPIDEY_STICKERS = [
  { src: "/assets/dark1.svg", alt: "", className: "spidey-1" },
  { src: "/assets/dark2.png", alt: "", className: "spidey-2" },
  { src: "/assets/dark3.svg", alt: "", className: "spidey-3" },
  { src: "/assets/dark4.svg", alt: "", className: "spidey-4" },
  { src: "/assets/dark5.png", alt: "", className: "spidey-5" },
  { src: "/assets/dark6.png", alt: "", className: "spidey-6" },
];

export function SpiderOverlay() {
  return (
    <div className="spidey-overlay-wrapper" aria-hidden="true">
      {SPIDEY_STICKERS.map(({ src, alt, className }) => (
        <img key={src} src={src} alt={alt} className={`spidey-img ${className}`} />
      ))}
    </div>
  );
}
