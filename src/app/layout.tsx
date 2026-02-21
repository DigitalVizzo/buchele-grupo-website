import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  title: { default: "Grupo Büchele — Elétrica e Automação", template: "%s | Grupo Büchele" },
  description: "Büchele Automação e Büchele Materiais Elétricos — Soluções elétricas e automação industrial em Santa Catarina.",
};

const WA = "https://wa.me/5548991684594?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={montserrat.className}>
        <Navbar />
        {children}

        {/* FOOTER */}
        <footer style={{ background: "#020510", borderTop: "3px solid #F5C831", padding: "clamp(40px, 5vw, 64px) clamp(24px, 5vw, 80px)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, paddingBottom: 40, borderBottom: "1px solid rgba(255,255,255,0.06)", marginBottom: 28 }}>
              <div>
                <p style={{ color: "#F5C831", fontWeight: 900, fontSize: 20, letterSpacing: 1, marginBottom: 6 }}>BÜCHELE</p>
                <p style={{ color: "#334155", fontSize: 12, lineHeight: 1.6, maxWidth: 220 }}>
                  Elétrica e automação industrial em Santa Catarina desde 2010.
                </p>
              </div>
              <div>
                <p style={{ color: "#475569", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>Empresas</p>
                {[
                  { href: "/automacao", label: "Büchele Automação" },
                  { href: "/materiais", label: "Büchele Materiais Elétricos" },
                  { href: "/contato",   label: "Contato" },
                ].map(l => (
                  <a key={l.href} href={l.href} style={{ display: "block", color: "#334155", fontSize: 13, marginBottom: 8, textDecoration: "none" }}>{l.label}</a>
                ))}
              </div>
              <div>
                <p style={{ color: "#475569", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>Contato</p>
                <p style={{ color: "#334155", fontSize: 13, marginBottom: 6 }}>📞 (48) 99168-4594</p>
                <p style={{ color: "#334155", fontSize: 13, marginBottom: 6 }}>📍 Tijucas-SC · Canelinha-SC</p>
                <a href="https://instagram.com/bucheleautomacao" target="_blank" rel="noreferrer"
                  style={{ color: "#35B0E5", fontSize: 13, textDecoration: "none" }}>📸 @bucheleautomacao</a>
              </div>
              <div>
                <p style={{ color: "#475569", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>Orçamento</p>
                <a href={WA} target="_blank" rel="noreferrer" className="btn btn-yellow" style={{ fontSize: 13, padding: "10px 20px" }}>
                  💬 WhatsApp
                </a>
              </div>
            </div>
            <p style={{ color: "#1e293b", fontSize: 12, textAlign: "center" }}>
              © {new Date().getFullYear()} Grupo Büchele. Todos os direitos reservados.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
