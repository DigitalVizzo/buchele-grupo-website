import Link from "next/link";
import Image from "next/image";
import { categorias } from "@/data/categorias";
import { contato, whatsappLink } from "@/data/contato";

export const metadata = { title: "Büchele Materiais Elétricos" };

const HERO = "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1920&q=80";

export default function MateriaisPage() {
  return (
    <main style={{ background: "#05091a" }}>

      {/* HERO */}
      <section style={{ position: "relative", height: "65svh", minHeight: 480, overflow: "hidden", paddingTop: 64 }}>
        <img src={HERO} alt="Materiais Elétricos" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(5,9,26,0.4) 0%, rgba(5,9,26,0.97) 100%)" }} />
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: "#F5C831" }} />

        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "clamp(28px, 4vw, 60px)", paddingBottom: "clamp(36px, 5vw, 72px)" }}>
          <Link href="/" style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, letterSpacing: 1, textDecoration: "none", fontWeight: 600, display: "block", marginBottom: 16 }}>
            ← GRUPO BÜCHELE
          </Link>
          <Image src="/logos/logo-materiais-branca.png" alt="Büchele Materiais Elétricos" width={300} height={90}
            style={{ height: "clamp(44px, 6vw, 64px)", width: "auto", objectFit: "contain", marginBottom: 16, filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.7))" }} priority />
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, maxWidth: 520, lineHeight: 1.6 }}>
            Distribuidora de materiais elétricos em Tijucas-SC e Canelinha-SC. Amplo estoque das melhores marcas.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-yellow">💬 Falar pelo WhatsApp</a>
            <Link href="/contato" className="btn btn-white">📍 Ver lojas</Link>
          </div>
        </div>
      </section>

      {/* UNIDADES */}
      <div style={{ background: "#080d1f", borderBottom: "1px solid rgba(245,200,49,0.15)", padding: "14px clamp(24px, 5vw, 60px)", display: "flex", flexWrap: "wrap", gap: 20 }}>
        <span style={{ color: "#64748b", fontSize: 13 }}>📍 {contato.materiaisTijucas.endereco}</span>
        <span style={{ color: "#334155" }}>·</span>
        <span style={{ color: "#64748b", fontSize: 13 }}>📍 {contato.materiaisCanelinha.endereco}</span>
      </div>

      {/* CATEGORIAS */}
      <section style={{ padding: "clamp(56px, 7vw, 96px) clamp(24px, 5vw, 80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: "clamp(36px, 4vw, 56px)" }}>
            <span className="tag tag-yellow" style={{ marginBottom: 16 }}>Em estoque</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900, color: "#fff", lineHeight: 1 }}>
              Nossas <span className="text-gold">categorias</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 0 }}>
            {categorias.map((cat) => (
              <div key={cat.titulo} className="service-card" style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <span style={{ fontSize: 24, flexShrink: 0, marginTop: 2 }}>{cat.emoji}</span>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{cat.titulo}</h3>
                  <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.5 }}>{cat.descricao}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="divider" />
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#F5C831", padding: "clamp(48px, 6vw, 80px) clamp(24px, 5vw, 80px)", clipPath: "polygon(0 6%, 100% 0, 100% 100%, 0 100%)", marginTop: -16 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 56px)", fontWeight: 900, color: "#05091a", marginBottom: 12, lineHeight: 1 }}>
            Visite uma das nossas lojas
          </h2>
          <p style={{ color: "rgba(5,9,26,0.55)", fontSize: 16, marginBottom: 28, maxWidth: 420 }}>
            Tijucas-SC e Canelinha-SC. Ou fale pelo WhatsApp.
          </p>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-dark">
            💬 Falar pelo WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
