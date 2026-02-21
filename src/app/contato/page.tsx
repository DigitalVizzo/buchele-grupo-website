import Link from "next/link";
import Image from "next/image";
import { contato, whatsappLink } from "@/data/contato";

export const metadata = { title: "Contato" };

export default function ContatoPage() {
  const aut = contato.automacao;
  const tj  = contato.materiaisTijucas;
  const cn  = contato.materiaisCanelinha;

  return (
    <main style={{ background: "#05091a", paddingTop: 64 }}>

      {/* HEADER */}
      <section style={{ padding: "clamp(56px, 7vw, 100px) clamp(24px, 5vw, 80px) clamp(40px, 5vw, 72px)", borderBottom: "3px solid #F5C831" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Link href="/" style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, letterSpacing: 1, textDecoration: "none", fontWeight: 600, display: "block", marginBottom: 20 }}>
            ← GRUPO BÜCHELE
          </Link>
          <span className="tag tag-yellow" style={{ marginBottom: 20 }}>Fale conosco</span>
          <h1 style={{ fontSize: "clamp(36px, 7vw, 88px)", fontWeight: 900, color: "#fff", lineHeight: 0.95, letterSpacing: "-0.02em" }}>
            VAMOS<br />TRABALHAR<br />
            <span className="text-gold">JUNTOS?</span>
          </h1>
        </div>
      </section>

      {/* CARDS */}
      <section style={{ padding: "clamp(48px, 6vw, 80px) clamp(24px, 5vw, 80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 2 }}>

          {/* Automação */}
          <div style={{ background: "#080d1f", padding: "clamp(28px, 4vw, 48px)", borderLeft: "4px solid #35B0E5" }}>
            <Image src="/logos/logo-automacao-branca.png" alt="Büchele Automação" width={200} height={60}
              style={{ height: 48, width: "auto", objectFit: "contain", marginBottom: 28 }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 28 }}>
              {[
                { icon: "📍", label: "Endereço", value: aut.endereco },
                { icon: "📞", label: "Telefone", value: aut.telefone, href: `tel:${aut.telefone}` },
                { icon: "📸", label: "Instagram", value: aut.instagram, href: aut.instagramUrl },
              ].map(row => (
                <div key={row.label}>
                  <p style={{ color: "#35B0E5", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 3 }}>{row.label}</p>
                  {row.href ? (
                    <a href={row.href} target={row.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                      style={{ color: "#94a3b8", fontSize: 14, textDecoration: "none" }}>{row.icon} {row.value}</a>
                  ) : (
                    <p style={{ color: "#94a3b8", fontSize: 14 }}>{row.icon} {row.value}</p>
                  )}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp" style={{ fontSize: 13 }}>💬 WhatsApp</a>
              <a href={`tel:${aut.telefone}`} className="btn btn-white" style={{ fontSize: 13 }}>📞 Ligar</a>
            </div>
          </div>

          {/* Materiais */}
          <div style={{ background: "#080d1f", padding: "clamp(28px, 4vw, 48px)", borderLeft: "4px solid #F5C831" }}>
            <Image src="/logos/logo-materiais-branca.png" alt="Büchele Materiais" width={220} height={66}
              style={{ height: 48, width: "auto", objectFit: "contain", marginBottom: 28 }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 28 }}>
              {[
                { nome: tj.nome.replace("Büchele Materiais Elétricos - ", ""), end: tj.endereco },
                { nome: cn.nome.replace("Büchele Materiais Elétricos - ", ""), end: cn.endereco },
              ].map(l => (
                <div key={l.nome}>
                  <p style={{ color: "#F5C831", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 3 }}>{l.nome}</p>
                  <p style={{ color: "#94a3b8", fontSize: 14 }}>📍 {l.end}</p>
                </div>
              ))}
            </div>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-yellow" style={{ fontSize: 13 }}>
              💬 Falar pelo WhatsApp
            </a>
          </div>

        </div>
      </section>
    </main>
  );
}
