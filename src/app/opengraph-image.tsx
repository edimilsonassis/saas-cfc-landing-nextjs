import { ImageResponse } from "next/og"

export const runtime = "nodejs"
export const alt = "CanalCNH — Encontre seu CFC e agende aulas pelo celular"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Gera dinamicamente a og:image (card de compartilhamento) — mesmo visual do
// artboard "Social" do design. Sem assets externos: tudo desenhado aqui.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
          backgroundColor: "#0f1a12",
          backgroundImage:
            "radial-gradient(760px 500px at 92% -10%, rgba(47,174,116,0.38), transparent 60%)," +
            "radial-gradient(560px 420px at 6% 108%, rgba(63,119,78,0.34), transparent 60%)",
        }}
      >
        {/* brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "linear-gradient(150deg,#3F774E,#2fae74)",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            C
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>CanalCNH</div>
            <div style={{ fontSize: 15, color: "rgba(255,255,255,0.6)" }}>
              Gestão de CFCs e instrutores
            </div>
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              fontSize: 22,
              fontWeight: 600,
              color: "#c9f2da",
              background: "rgba(47,174,116,0.18)",
              border: "1px solid rgba(47,174,116,0.4)",
              padding: "8px 18px",
              borderRadius: 24,
              marginBottom: 26,
            }}
          >
            Para alunos · CFCs · instrutores autônomos
          </div>
          <div style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5 }}>
            Encontre seu CFC e agende suas aulas pelo celular
          </div>
        </div>

        {/* footer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 28 }}>
            {["14 dias grátis", "Sem cartão", "App para aluno e instrutor"].map((t) => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 20, color: "rgba(255,255,255,0.85)" }}>
                <span style={{ color: "#5fe0a0", fontSize: 24 }}>✓</span>
                {t}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 22, fontWeight: 700 }}>canalcnh.com.br</div>
        </div>
      </div>
    ),
    { ...size }
  )
}
