import Link from "next/link";
import Image from "next/image";
import { servicos } from "@/data/servicos";
import { contato, whatsappLink } from "@/data/contato";

export const metadata = { title: "Büchele Automação" };

const HERO = "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=1920&q=80";

export default function AutomacaoPage() {
  const c = contato.automacao;
  return (
    <main style={{ background: "#05091a" }}>

      {/* HERO */}
      <section style={{ position: "relative", height: "65svh", minHeight: 480, overflow: "hidden", paddingTop: 64 }}>
        <img src={HERO} alt="Automação Industrial" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(5,9,26,0.4) 0%, rgba(5,9,26,0.97) 100%)" }} />
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: "#35B0E5" }} />

        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "clamp(28px, 4vw, 60px)", paddingBottom: "clamp(36px, 5vw, 72px)" }}>
          <Link href="/" style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, letterSpacing: 1, textDecoration: "none", fontWeight: 600, display: "block", marginBottom: 16 }}>
            ← GRUPO BÜCHELE
          </Link>
          <Image src="/logos/logo-automacao-branca.png" alt="Büchele Automação" width={280} height={84}
            style={{ height: "clamp(44px, 6vw, 64px)", width: "auto", objectFit: "contain", marginBottom: 16, filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.7))" }} priority />
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, maxWidth: 520, lineHeight: 1.6 }}>
            Instalações elétricas, automação industrial e projetos completos em Santa Catarina.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-yellow">💬 Orçamento</a>
            <a href={`tel:${c.telefone}`} className="btn btn-white">📞 {c.telefone}</a>
          </div>
        </div>
      </section>

      {/* INFO BAR */}
      <div style={{ background: "#080d1f", borderBottom: "1px solid rgba(53,176,229,0.15)", padding: "14px clamp(24px, 5vw, 60px)", display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
        <span style={{ color: "#64748b", fontSize: 13 }}>📍 {c.endereco}</span>
        <span style={{ color: "#334155" }}>·</span>
        <a href={`tel:${c.telefone}`} style={{ color: "#64748b", fontSize: 13, textDecoration: "none" }}>📞 {c.telefone}</a>
        <span style={{ color: "#334155" }}>·</span>
        <a href={c.instagramUrl} target="_blank" rel="noreferrer" style={{ color: "#35B0E5", fontSize: 13, textDecoration: "none" }}>📸 {c.instagram}</a>
      </div>

      {/* SERVIÇOS */}
      <section style={{ padding: "clamp(56px, 7vw, 96px) clamp(24px, 5vw, 80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: "clamp(36px, 4vw, 56px)" }}>
            <span className="tag tag-blue" style={{ marginBottom: 16 }}>O que fazemos</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900, color: "#fff", lineHeight: 1 }}>
              Nossos <span className="text-blue">serviços</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 0 }}>
            {servicos.map((s) => (
              <div key={s.titulo} className="service-card">
                <div style={{ fontSize: 28, marginBottom: 12 }}>{s.emoji}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 6 }}>{s.titulo}</h3>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.65, marginBottom: 12 }}>{s.descricao}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  {s.bullets.map((b) => (
                    <div key={b} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                      <div style={{ width: 4, height: 4, background: "#35B0E5", borderRadius: "50%", marginTop: 6, flexShrink: 0 }} />
                      <span style={{ color: "#475569", fontSize: 13 }}>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="divider" />
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#35B0E5", padding: "clamp(48px, 6vw, 80px) clamp(24px, 5vw, 80px)", clipPath: "polygon(0 6%, 100% 0, 100% 100%, 0 100%)", marginTop: -16 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 56px)", fontWeight: 900, color: "#fff", marginBottom: 12, lineHeight: 1 }}>
            Solicite seu orçamento
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, marginBottom: 28, maxWidth: 420 }}>
            Atendemos projetos de todos os portes. Resposta em até 24h.
          </p>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-dark" style={{ border: "2px solid #05091a" }}>
            💬 Falar pelo WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
