"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

interface CompanyCardProps {
  imageUrl: string;
  imageAlt: string;
  logoSrc: string;
  logoAlt: string;
  bullets: string[];
  bulletColor: string;
  borderColor: string;
  hoverClass: string;
  ctaHref: string;
  ctaLabel: string;
  ctaClass: string;
  description: string;
}

export default function CompanyCard({
  imageUrl,
  imageAlt,
  logoSrc,
  logoAlt,
  bullets,
  bulletColor,
  borderColor,
  hoverClass,
  ctaHref,
  ctaLabel,
  ctaClass,
  description,
}: CompanyCardProps) {
  const [imgHovered, setImgHovered] = useState(false);

  return (
    <div
      className={`glass card-hover ${hoverClass}`}
      style={{
        borderRadius: 20,
        overflow: "hidden",
        border: borderColor,
      }}
    >
      {/* Imagem */}
      <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
        <img
          src={imageUrl}
          alt={imageAlt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: imgHovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.6s ease",
          }}
          onMouseOver={() => setImgHovered(true)}
          onMouseOut={() => setImgHovered(false)}
        />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, transparent 40%, rgba(14,22,48,0.92))",
        }} />
        <div style={{ position: "absolute", bottom: 16, left: 20 }}>
          <Image
            src={logoSrc}
            alt={logoAlt}
            width={200}
            height={56}
            style={{ objectFit: "contain", height: 48, width: "auto", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.5))" }}
          />
        </div>
      </div>

      {/* Conteúdo */}
      <div style={{ padding: "28px 28px 32px" }}>
        <p style={{ color: "#94a3b8", lineHeight: 1.7, marginBottom: 20, fontSize: 14 }}>
          {description}
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
          {bullets.map((item) => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: bulletColor, flexShrink: 0 }} />
              <span style={{ color: "#cbd5e1", fontSize: 13 }}>{item}</span>
            </div>
          ))}
        </div>
        <Link href={ctaHref} className={ctaClass} style={{ width: "100%", justifyContent: "center" }}>
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
