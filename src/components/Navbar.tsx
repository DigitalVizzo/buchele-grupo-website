"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/automacao", label: "Automação" },
  { href: "/materiais", label: "Materiais" },
  { href: "/contato", label: "Contato" },
];

const WA = "https://wa.me/5548991684594?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const navBg = scrolled ? "rgba(5,9,26,0.96)" : "rgba(5,9,26,0)";

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        height: 64,
        background: navBg,
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(245,200,49,0.12)" : "none",
        transition: "all 0.3s ease",
      }}>
        <div style={{
          maxWidth: 1400, margin: "0 auto",
          height: "100%", padding: "0 clamp(16px, 3vw, 40px)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <Link href="/">
            <Image src="/logos/logo-grupo-branca.png" alt="Grupo Büchele"
              width={130} height={40} style={{ height: 34, width: "auto", objectFit: "contain" }} priority />
          </Link>

          {/* Desktop */}
          <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="hidden-mobile">
            {links.map(({ href, label }) => (
              <Link key={href} href={href} style={{
                color: pathname === href ? "#F5C831" : "rgba(255,255,255,0.6)",
                fontSize: 13, fontWeight: 600, letterSpacing: 0.5,
                textDecoration: "none", transition: "color 0.2s",
              }}>
                {label}
              </Link>
            ))}
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-yellow"
              style={{ padding: "9px 20px", fontSize: 13 }}>
              Orçamento
            </a>
          </div>

          {/* Hamburger */}
          <button onClick={() => setOpen(v => !v)} aria-label="Menu"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 8, display: "none" }}
            className="show-mobile">
            <div style={{ width: 22, display: "flex", flexDirection: "column", gap: 5 }}>
              <span style={{ display: "block", height: 2, background: "#fff", borderRadius: 2, transition: "all 0.2s", transform: open ? "translateY(7px) rotate(45deg)" : "none" }} />
              <span style={{ display: "block", height: 2, background: "#fff", borderRadius: 2, transition: "all 0.2s", opacity: open ? 0 : 1 }} />
              <span style={{ display: "block", height: 2, background: "#fff", borderRadius: 2, transition: "all 0.2s", transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 99,
          background: "rgba(3,5,15,0.6)", backdropFilter: "blur(4px)",
        }} onClick={() => setOpen(false)}>
          <div style={{
            position: "absolute", top: 64, left: 0, right: 0,
            background: "#05091a",
            borderBottom: "1px solid #F5C831",
            padding: "20px 24px 28px",
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {links.map(({ href, label }) => (
                <Link key={href} href={href} style={{
                  color: pathname === href ? "#F5C831" : "rgba(255,255,255,0.7)",
                  fontSize: 18, fontWeight: 700, padding: "12px 8px",
                  textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}>
                  {label}
                </Link>
              ))}
              <a href={WA} target="_blank" rel="noreferrer"
                className="btn btn-yellow" style={{ marginTop: 16, justifyContent: "center" }}>
                💬 Solicitar Orçamento
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .hidden-mobile { display: flex !important; } .show-mobile { display: none !important; } }
        @media (max-width: 767px) { .hidden-mobile { display: none !important; } .show-mobile { display: block !important; } }
      `}</style>
    </>
  );
}
