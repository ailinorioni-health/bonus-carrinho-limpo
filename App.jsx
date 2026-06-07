import { useState, useEffect } from 'react'
import DespensaInteligente from './DespensaInteligente.jsx'
import LanchesSalvam from './LanchesSalvam.jsx'

const ACCESS_PASSWORD = "carrinho2026"

export default function App() {
  const [authed, setAuthed] = useState(false)
  const [pwd, setPwd] = useState("")
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)
  const [activeTool, setActiveTool] = useState(null)

  useEffect(() => {
    const saved = sessionStorage.getItem("bonus_auth")
    if (saved === "true") setAuthed(true)
    setLoading(false)
  }, [])

  const handleLogin = (e) => {
    e.preventDefault()
    if (pwd.trim() === ACCESS_PASSWORD) {
      sessionStorage.setItem("bonus_auth", "true")
      setAuthed(true)
    } else {
      setError(true)
      setPwd("")
    }
  }

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0B1426", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: "32px", height: "32px", border: "3px solid rgba(78,205,196,0.2)", borderTopColor: "#4ECDC4", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )

  // LOGIN
  if (!authed) return (
    <div style={{ minHeight: "100vh", background: "#0B1426", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "24px", fontFamily: "'Poppins', system-ui, sans-serif" }}>
      <div style={{ width: "100%", maxWidth: "380px", textAlign: "center" }}>
        <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "3px", color: "#4ECDC4", border: "1px solid rgba(78,205,196,0.4)", padding: "6px 16px", borderRadius: "20px", display: "inline-block", marginBottom: "28px" }}>SISTEMA CARRINHO LIMPO</div>
        <h1 style={{ fontSize: "24px", fontWeight: 700, color: "white", lineHeight: 1.3, marginBottom: "4px" }}>Ferramentas <span style={{ color: "#4ECDC4" }}>Bônus</span></h1>
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginBottom: "32px" }}>Área exclusiva para alunos</p>
        <div style={{ background: "#111D33", borderRadius: "20px", padding: "28px 24px", border: "1px solid rgba(78,205,196,0.1)" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "rgba(78,205,196,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "24px" }}>🔒</div>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", marginBottom: "20px", lineHeight: 1.5 }}>Digite a senha de acesso que você<br/>recebeu junto com sua compra.</p>
          <form onSubmit={handleLogin}>
            <input type="password" placeholder="Senha de acesso" value={pwd} onChange={(e) => { setPwd(e.target.value); setError(false) }} autoFocus style={{ width: "100%", padding: "14px 18px", background: "rgba(255,255,255,0.06)", border: error ? "2px solid #E05555" : "2px solid rgba(78,205,196,0.2)", borderRadius: "12px", fontSize: "16px", fontFamily: "'Poppins', sans-serif", color: "white", outline: "none", textAlign: "center", letterSpacing: "2px", boxSizing: "border-box" }} />
            {error && <p style={{ fontSize: "12px", color: "#E05555", marginTop: "8px", fontWeight: 500 }}>Senha incorreta.</p>}
            <button type="submit" style={{ width: "100%", padding: "14px", background: "#4ECDC4", color: "#0B1426", fontSize: "15px", fontWeight: 700, fontFamily: "'Poppins', sans-serif", border: "none", borderRadius: "12px", cursor: "pointer", marginTop: "16px", boxShadow: "0 4px 20px rgba(78,205,196,0.2)" }}>Acessar →</button>
          </form>
        </div>
        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.15)", marginTop: "24px", letterSpacing: "1px" }}>AILIN ORIONI · HEALTH COACH IIN</p>
      </div>
    </div>
  )

  // ACTIVE TOOL
  if (activeTool === "despensa") return (
    <div>
      <button onClick={() => setActiveTool(null)} style={{ position: "fixed", top: "12px", left: "12px", zIndex: 999, background: "rgba(11,20,38,0.85)", backdropFilter: "blur(8px)", border: "1px solid rgba(78,205,196,0.2)", color: "#4ECDC4", fontSize: "12px", fontWeight: 600, fontFamily: "'Poppins',sans-serif", padding: "8px 14px", borderRadius: "10px", cursor: "pointer" }}>← Menu</button>
      <DespensaInteligente />
    </div>
  )

  if (activeTool === "lanches") return (
    <div>
      <button onClick={() => setActiveTool(null)} style={{ position: "fixed", top: "12px", left: "12px", zIndex: 999, background: "rgba(11,20,38,0.85)", backdropFilter: "blur(8px)", border: "1px solid rgba(78,205,196,0.2)", color: "#4ECDC4", fontSize: "12px", fontWeight: 600, fontFamily: "'Poppins',sans-serif", padding: "8px 14px", borderRadius: "10px", cursor: "pointer" }}>← Menu</button>
      <LanchesSalvam />
    </div>
  )

  // HOME - TOOL SELECTION
  return (
    <div style={{ minHeight: "100vh", background: "#0B1426", fontFamily: "'Poppins', system-ui, sans-serif" }}>
      <div style={{ padding: "48px 24px 24px", textAlign: "center" }}>
        <div style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "3px", color: "#4ECDC4", border: "1px solid rgba(78,205,196,0.3)", padding: "5px 14px", borderRadius: "20px", display: "inline-block", marginBottom: "20px" }}>BÔNUS · SISTEMA CARRINHO LIMPO</div>
        <h1 style={{ fontSize: "26px", fontWeight: 700, color: "white", lineHeight: 1.2, marginBottom: "6px" }}>Suas Ferramentas</h1>
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Escolha a ferramenta que precisa agora.</p>
      </div>

      <div style={{ padding: "0 20px 40px" }}>
        {/* Despensa */}
        <button onClick={() => setActiveTool("despensa")} style={{ width: "100%", background: "#111D33", border: "1px solid rgba(78,205,196,0.12)", borderRadius: "18px", padding: "24px 20px", cursor: "pointer", textAlign: "left", marginBottom: "14px", display: "flex", alignItems: "flex-start", gap: "16px", fontFamily: "'Poppins',sans-serif", transition: "border 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(78,205,196,0.4)"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(78,205,196,0.12)"}>
          <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "linear-gradient(135deg, #E07A5F, #E07A5F88)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", flexShrink: 0 }}>🏠</div>
          <div>
            <div style={{ fontSize: "10px", fontWeight: 600, color: "#E07A5F", letterSpacing: "1.5px", marginBottom: "4px" }}>ANTES DO MERCADO</div>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "white", marginBottom: "6px" }}>Despensa Inteligente™</div>
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", lineHeight: 1.5, margin: 0 }}>Audite sua despensa, veja quais lanches estão disponíveis e gere sua lista de compras automaticamente.</p>
          </div>
        </button>

        {/* Lanches */}
        <button onClick={() => setActiveTool("lanches")} style={{ width: "100%", background: "#111D33", border: "1px solid rgba(78,205,196,0.12)", borderRadius: "18px", padding: "24px 20px", cursor: "pointer", textAlign: "left", marginBottom: "14px", display: "flex", alignItems: "flex-start", gap: "16px", fontFamily: "'Poppins',sans-serif", transition: "border 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(78,205,196,0.4)"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(78,205,196,0.12)"}>
          <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "linear-gradient(135deg, #4ECDC4, #4ECDC488)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", flexShrink: 0 }}>🍎</div>
          <div>
            <div style={{ fontSize: "10px", fontWeight: 600, color: "#4ECDC4", letterSpacing: "1.5px", marginBottom: "4px" }}>DURANTE A SEMANA</div>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "white", marginBottom: "6px" }}>Lanches que Salvam a Semana™</div>
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", lineHeight: 1.5, margin: 0 }}>Sua health coach de bolso. Diga o que está sentindo e receba o combo certo com o insight por trás.</p>
          </div>
        </button>

        {/* Connection note */}
        <div style={{ background: "rgba(78,205,196,0.06)", border: "1px solid rgba(78,205,196,0.1)", borderRadius: "14px", padding: "16px 18px", marginTop: "8px" }}>
          <p style={{ fontSize: "11px", color: "#4ECDC4", fontWeight: 600, marginBottom: "4px" }}>🔗 Como se conectam</p>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", lineHeight: 1.6, margin: 0 }}>A Despensa Inteligente mostra quais Lanches você pode fazer com o que tem. Os itens que faltam viram sua lista de compras pra usar na Rota Express 30™.</p>
        </div>

        <p style={{ textAlign: "center", fontSize: "9px", color: "rgba(255,255,255,0.15)", marginTop: "28px", letterSpacing: "1px" }}>AILIN ORIONI · HEALTH COACH IIN</p>
      </div>
    </div>
  )
}
