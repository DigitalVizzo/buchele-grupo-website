import Link from "next/link";
import Image from "next/image";

const WA = "https://wa.me/5548991684594?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

// Unsplash images
const IMG_HERO      = "https://images.unsplash.com/photo-1504309092620-4d0ec726efa4?auto=format&fit=crop&w=1920&q=80";
const IMG_AUTOMACAO = "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=1200&q=80";
const IMG_MATERIAIS = "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=80";

const services = [
  { n: "01", title: "Automação Industrial", desc: "CLPs, IHMs, inversores e sistemas supervisórios (SCADA)." },
  { n: "02", title: "Instalações Elétricas", desc: "Residenciais, comerciais e industriais, com execução completa." },
  { n: "03", title: "Painéis Elétricos",    desc: "Painéis de comando, distribuição e CCMs sob medida." },
  { n: "04", title: "Projetos com ART",     desc: "Projetos elétricos conforme ABNT com laudo e assinatura." },
  { n: "05", title: "SPDA",                 desc: "Proteção contra descargas atmosféricas, NBR 5419." },
  { n: "06", title: "Manutenção Elétrica",  desc: "Preventiva e corretiva com diagnóstico e termografia." },
];

const stats = [
  { value: "15+",  label: "Anos de mercado" },
  { value: "500+", label: "Projetos entregues" },
  { value: "2",    label: "Lojas em SC" },
  { value: "100%", label: "ABNT" },
];

export default function Home() {
  return (
    <main>

      {/* ══════════════════════════════════════
          HERO — full screen, texto bottom-left
      ══════════════════════════════════════ */}
      <section style={{ position: "relative", height: "100svh", minHeight: 600, overflow: "hidden", paddingTop: 64 }}>
        {/* BG */}
        <img
          src={IMG_HERO}
          alt="Instalações elétricas industriais"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        {/* Overlay duplo: escuro geral + muito escuro no bottom */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(5,9,26,0.3) 0%, rgba(5,9,26,0.6) 50%, rgba(5,9,26,0.95) 100%)" }} />
        {/* Linha decorativa amarela esquerda */}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: "#F5C831", zIndex: 2 }} />

        {/* Conteúdo âncora bottom-left */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 3,
          padding: "clamp(32px, 5vw, 80px)",
          paddingBottom: "clamp(48px, 6vw, 100px)",
        }}>
          <div className="anim-1" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <Image
              src="/logos/logo-grupo-branca.png"
              alt="Grupo Büchele"
              width={140}
              height={42}
              style={{ height: 36, width: "auto", objectFit: "contain" }}
              priority
            />
            <div style={{ height: 1, width: 40, background: "rgba(255,255,255,0.3)" }} />
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, fontWeight: 600, textTransform: "uppercase" }}>
              Tijucas · Santa Catarina
            </span>
          </div>

          <h1 className="anim-2" style={{
            fontSize: "clamp(44px, 9vw, 110px)",
            fontWeight: 900,
            lineHeight: 0.92,
            letterSpacing: "-0.02em",
            color: "#fff",
            maxWidth: 900,
          }}>
            ENERGIA<br />
            <span style={{ color: "#F5C831" }}>&</span> AUTOMAÇÃO<br />
            INDUSTRIAL
          </h1>

          <p className="anim-3" style={{
            color: "rgba(255,255,255,0.55)",
            fontSize: "clamp(14px, 1.8vw, 17px)",
            maxWidth: 480,
            lineHeight: 1.6,
            marginTop: 20,
            marginBottom: 32,
          }}>
            Soluções completas em elétrica e automação para indústrias, comércios e residências em Santa Catarina.
          </p>

          <div className="anim-4 mobile-stack" style={{ gap: 12 }}>
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-yellow">
              💬 Solicitar Orçamento
            </a>
            <Link href="/automacao" className="btn btn-white">
              Nossos Serviços →
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute",
          bottom: 32,
          right: 40,
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          color: "rgba(255,255,255,0.3)",
          fontSize: 10,
          letterSpacing: 2,
          fontWeight: 600,
          textTransform: "uppercase",
        }}>
          <span>Scroll</span>
          <div style={{ width: 1, height: 40, background: "rgba(255,255,255,0.2)" }} />
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS — faixa amarela diagonal
      ══════════════════════════════════════ */}
      <section style={{
        background: "#F5C831",
        padding: "clamp(32px, 4vw, 52px) clamp(24px, 5vw, 80px)",
        clipPath: "polygon(0 8%, 100% 0, 100% 92%, 0 100%)",
        marginTop: -40,
        marginBottom: -24,
        position: "relative",
        zIndex: 2,
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
          gap: "24px 16px",
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(12px, 2vw, 24px) 0",
        }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{
              textAlign: "center",
              paddingLeft: i > 0 ? 16 : 0,
              borderLeft: i > 0 ? "1px solid rgba(5,9,26,0.15)" : "none",
            }}>
              <div style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 900, color: "#05091a", lineHeight: 1 }}>
                {s.value}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(5,9,26,0.55)", letterSpacing: 1, marginTop: 4, textTransform: "uppercase" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          BÜCHELE AUTOMAÇÃO — split, foto esquerda
      ══════════════════════════════════════ */}
      <section className="split split-55-45" style={{ minHeight: "clamp(500px, 70vh, 720px)", marginTop: 24 }}>
        {/* Foto */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img
            src={IMG_AUTOMACAO}
            alt="Büchele Automação"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, transparent 70%, #05091a)" }} />
          {/* Logo sobreposta na foto */}
          <div style={{ position: "absolute", bottom: 32, left: 32 }}>
            <Image
              src="/logos/logo-automacao-branca.png"
              alt="Büchele Automação"
              width={220}
              height={66}
              style={{ height: 52, width: "auto", objectFit: "contain", filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.6))" }}
            />
          </div>
        </div>

        {/* Texto */}
        <div style={{
          background: "#05091a",
          padding: "clamp(40px, 6vw, 80px) clamp(28px, 4vw, 60px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          borderLeft: "4px solid #35B0E5",
        }}>
          <span className="tag tag-blue" style={{ marginBottom: 20, width: "fit-content" }}>Automação Industrial</span>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 900, color: "#fff", lineHeight: 1.05, marginBottom: 16 }}>
            Elétrica e<br />automação<br />
            <span className="text-blue">sem limite</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.7, marginBottom: 28, maxWidth: 360 }}>
            Projetos, instalações, painéis e automação industrial com CLPs, IHMs e sistemas supervisórios.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
            {["Automação com CLPs, IHMs e inversores", "Painéis de comando e distribuição", "SPDA e aterramento industrial", "Projetos elétricos com ART"].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#35B0E5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                  <span style={{ fontSize: 10, color: "#fff", fontWeight: 900 }}>✓</span>
                </div>
                <span style={{ color: "#94a3b8", fontSize: 14 }}>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/automacao" className="btn btn-yellow">Ver serviços →</Link>
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-white">💬 WhatsApp</a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          BÜCHELE MATERIAIS — split invertido
      ══════════════════════════════════════ */}
      <section className="split split-45-55" style={{ minHeight: "clamp(500px, 70vh, 720px)" }}>
        {/* Texto */}
        <div style={{
          background: "#080d1f",
          padding: "clamp(40px, 6vw, 80px) clamp(28px, 4vw, 60px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          borderRight: "4px solid #F5C831",
          order: 1,
        }}>
          <span className="tag tag-yellow" style={{ marginBottom: 20, width: "fit-content" }}>Materiais Elétricos</span>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 900, color: "#fff", lineHeight: 1.05, marginBottom: 16 }}>
            Tudo que você<br />precisa,{" "}
            <span className="text-gold">em estoque</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.7, marginBottom: 28, maxWidth: 340 }}>
            Distribuidora com amplo estoque das melhores marcas. Tijucas-SC e Canelinha-SC.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px", marginBottom: 32 }}>
            {["💡 Iluminação", "🔌 Fios e Cabos", "🔲 Disjuntores", "⚙️ Automação", "☀️ Solar", "🛠️ Ferramentas"].map((cat) => (
              <div key={cat} style={{ color: "#94a3b8", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 4, height: 4, background: "#F5C831", borderRadius: "50%", flexShrink: 0 }} />
                {cat}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/materiais" className="btn btn-yellow">Ver produtos →</Link>
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-white">💬 WhatsApp</a>
          </div>
        </div>

        {/* Foto */}
        <div style={{ position: "relative", overflow: "hidden", order: 2 }}>
          <img
            src={IMG_MATERIAIS}
            alt="Büchele Materiais Elétricos"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to left, transparent 70%, #080d1f)" }} />
          <div style={{ position: "absolute", bottom: 32, right: 32 }}>
            <Image
              src="/logos/logo-materiais-branca.png"
              alt="Büchele Materiais Elétricos"
              width={240}
              height={72}
              style={{ height: 52, width: "auto", objectFit: "contain", filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.6))" }}
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SERVIÇOS — numerados, sem caixas
      ══════════════════════════════════════ */}
      <section style={{ padding: "clamp(64px, 8vw, 120px) clamp(24px, 5vw, 80px)", background: "#05091a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: "clamp(40px, 5vw, 64px)" }}>
            <div>
              <span className="tag tag-white" style={{ marginBottom: 16 }}>O que fazemos</span>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900, color: "#fff", lineHeight: 1 }}>
                Todos os<br />
                <span className="text-gold">serviços</span>
              </h2>
            </div>
            <Link href="/automacao" className="btn btn-white" style={{ alignSelf: "flex-end" }}>
              Ver detalhes →
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 0 }}>
            {services.map((s) => (
              <div key={s.n} className="service-card">
                <div className="service-num" style={{
                  fontSize: "clamp(48px, 6vw, 80px)",
                  fontWeight: 900,
                  color: "rgba(245,200,49,0.07)",
                  lineHeight: 1,
                  position: "absolute",
                  top: 16,
                  right: 20,
                  letterSpacing: "-0.03em",
                }}>
                  {s.n}
                </div>
                <h3 style={{ fontSize: "clamp(16px, 2vw, 20px)", fontWeight: 700, color: "#fff", marginBottom: 8, position: "relative" }}>{s.title}</h3>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.6, position: "relative" }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="divider" style={{ marginTop: 0 }} />
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA — fundo amarelo, inverte o tema
      ══════════════════════════════════════ */}
      <section style={{
        background: "#F5C831",
        padding: "clamp(64px, 8vw, 100px) clamp(24px, 5vw, 80px)",
        clipPath: "polygon(0 6%, 100% 0, 100% 100%, 0 100%)",
        marginTop: -32,
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 28 }}>
          <Image
            src="/logos/logo-grupo-branca.png"
            alt="Grupo Büchele"
            width={140}
            height={42}
            style={{ height: 36, width: "auto", objectFit: "contain", filter: "brightness(0)" }}
          />
          <h2 style={{ fontSize: "clamp(36px, 6vw, 80px)", fontWeight: 900, color: "#05091a", lineHeight: 0.95, letterSpacing: "-0.02em" }}>
            PRONTO PARA<br />COMEÇAR?
          </h2>
          <p style={{ color: "rgba(5,9,26,0.55)", fontSize: "clamp(15px, 2vw, 18px)", maxWidth: 480, lineHeight: 1.6 }}>
            Solicite seu orçamento sem compromisso. Atendemos projetos de todos os portes em Santa Catarina.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-dark">
              💬 Falar pelo WhatsApp
            </a>
            <Link href="/contato" className="btn" style={{ background: "rgba(5,9,26,0.1)", color: "#05091a", border: "2px solid rgba(5,9,26,0.2)" }}>
              Ver contatos →
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
