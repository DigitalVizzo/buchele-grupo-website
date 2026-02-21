"use client";
import { useEffect, useRef } from "react";

interface ParallaxHeroProps {
  imageUrl: string;
  badge?: string;
  badgeVariant?: "blue" | "gold";
  title: React.ReactNode;
  subtitle: string;
  ctas?: React.ReactNode;
  minHeight?: string;
  overlay?: string;
}

export default function ParallaxHero({
  imageUrl,
  badge,
  badgeVariant = "blue",
  title,
  subtitle,
  ctas,
  minHeight = "100svh",
  overlay = "linear-gradient(to bottom, rgba(5,9,26,0.65) 0%, rgba(5,9,26,0.5) 50%, rgba(5,9,26,0.92) 100%)",
}: ParallaxHeroProps) {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax só em telas grandes (sem parallax em mobile = evita layout bugs)
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.38}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight, paddingTop: 64 }}
    >
      {/* Parallax BG */}
      <div
        ref={bgRef}
        className="absolute inset-[-20%] bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0" style={{ background: overlay }} />

      {/* Noise */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 py-16 text-center">
        {badge && (
          <div
            className={`badge badge-${badgeVariant} animate-fade-up-delay-1 mx-auto mb-5`}
          >
            <span
              className="w-1.5 h-1.5 rounded-full inline-block flex-shrink-0"
              style={{ background: badgeVariant === "blue" ? "#35B0E5" : "#F5C831" }}
            />
            <span className="text-xs">{badge}</span>
          </div>
        )}

        <div className="animate-fade-up-delay-2 mb-5 flex justify-center">
          {title}
        </div>

        <p
          className="animate-fade-up-delay-3 text-slate-400 mx-auto mb-8 leading-relaxed"
          style={{ fontSize: "clamp(14px, 2.2vw, 17px)", maxWidth: 540 }}
        >
          {subtitle}
        </p>

        {ctas && (
          <div className="animate-fade-up-delay-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
            {ctas}
          </div>
        )}
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ height: 100, background: "linear-gradient(to bottom, transparent, #05091a)" }}
      />
    </section>
  );
}
