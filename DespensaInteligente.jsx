import { useState, useMemo } from "react";

const CATEGORIES = [
  {
    id: "energia",
    name: "Energia & Combustível",
    emoji: "⚡",
    color: "#E6A64C",
    desc: "O que dá disposição imediata e sustentada ao longo do dia.",
    items: [
      { id: "banana", name: "Banana", why: "Potássio + triptofano. Energia rápida sem crash. Congele as maduras pra smoothies." },
      { id: "aveia", name: "Aveia em flocos", why: "Libera glicose devagar — a base do café da manhã que sustenta por horas." },
      { id: "mel", name: "Mel puro", why: "Adoçante natural com propriedades antibacterianas. 1 colher já transforma qualquer preparo." },
      { id: "tamara", name: "Tâmaras / Frutas secas", why: "Energia concentrada da natureza. Substituto real de bala, doce e barrinha." },
      { id: "batata-doce", name: "Batata-doce / Mandioca", why: "Carboidrato complexo. Energia que dura horas, não minutos. Base de refeição." },
      { id: "frutas-estacao", name: "Frutas frescas da estação", why: "Vitaminas + fibra + hidratação. Varie as cores — cada cor é um grupo de nutrientes." },
      { id: "cafe", name: "Café / Chá verde", why: "Cafeína natural com antioxidantes. Parte do ritual diário — use com consciência." },
    ],
  },
  {
    id: "saciedade",
    name: "Proteína & Saciedade",
    emoji: "🎯",
    color: "#4ECDC4",
    desc: "O que mantém você satisfeita por horas — sem picos nem quedas.",
    items: [
      { id: "ovos", name: "Ovos (caipira se possível)", why: "Proteína mais completa e acessível que existe. Versátil pra qualquer refeição do dia." },
      { id: "abacate", name: "Abacate", why: "Gordura monoinsaturada que sustenta e satisfaz. Anti-inflamatório natural." },
      { id: "castanhas", name: "Castanhas / Nozes / Amêndoas", why: "Gordura boa + minerais. 1 punhado = saciedade por 3-4 horas sem peso." },
      { id: "pasta-amendoim", name: "Pasta de amendoim (sem açúcar)", why: "Proteína + gordura boa. O coringa dos lanches rápidos — combina com tudo." },
      { id: "iogurte", name: "Iogurte natural integral", why: "Probiótico + proteína + cálcio. Só se tiver 2-3 ingredientes na lista." },
      { id: "frango", name: "Frango / Proteína animal", why: "Proteína magra e versátil. Cozinha rápido, congela bem, combina com tudo." },
      { id: "sardinha-lata", name: "Sardinha / Atum em lata", why: "Ômega-3 + proteína em formato prático. Estoque que dura meses na despensa." },
      { id: "tofu", name: "Tofu / Tempeh (se consumir)", why: "Proteína vegetal completa. Absorve temperos — fica delicioso quando bem preparado." },
    ],
  },
  {
    id: "base",
    name: "Base de Refeição",
    emoji: "🍚",
    color: "#7BC47F",
    desc: "Os pilares que transformam ingredientes soltos em refeição completa.",
    items: [
      { id: "arroz", name: "Arroz (integral ou branco)", why: "Base da refeição brasileira. Com feijão, forma proteína completa — ouro nutricional." },
      { id: "feijao", name: "Feijão / Lentilha / Grão de bico", why: "Proteína vegetal + fibra + ferro. O pilar mais subestimado da alimentação." },
      { id: "azeite", name: "Azeite extra virgem", why: "Gordura essencial. Transforma qualquer prato simples em refeição saborosa e nutritiva." },
      { id: "massa-integral", name: "Macarrão integral / Quinoa", why: "Variação pro arroz. Refeição completa em 15 minutos quando combina com vegetais." },
      { id: "molho-tomate", name: "Passata / Polpa de tomate", why: "Base de molhos rápidos. Ingrediente: tomate. Só. Nada de molho pronto com 15 ingredientes." },
      { id: "coco", name: "Leite de coco / Coco ralado", why: "Gordura boa que transforma pratos simples. Arroz com coco, curry, smoothies." },
      { id: "farinha-integral", name: "Farinha integral / Tapioca", why: "Base pra panquecas rápidas, crepiocas e preparos versáteis." },
    ],
  },
  {
    id: "vegetais",
    name: "Vegetais & Fibras",
    emoji: "🥬",
    color: "#5DAE63",
    desc: "Volume, nutrientes e fibra — metade do prato deveria ser isso.",
    items: [
      { id: "folhas", name: "Folhas verdes (alface, rúcula, espinafre)", why: "Ferro + clorofila + fibra. Base de qualquer salada — coma antes do prato quente." },
      { id: "legumes", name: "Cenoura / Abobrinha / Brócolis", why: "Fibra + vitaminas + volume. Refogue em 5 min com alho e azeite — acompanhamento instantâneo." },
      { id: "tomate", name: "Tomate", why: "Licopeno (antioxidante poderoso). Quanto mais cozido, mais biodisponível." },
      { id: "cebola-alho", name: "Cebola + Alho", why: "A dupla que transforma qualquer coisa. Alho é anti-inflamatório natural de alto impacto." },
      { id: "cenoura-pepino", name: "Cenoura / Pepino (pra palitos)", why: "Crocância real pra comer com pasta. Substitui chips quando o impulso é por textura." },
      { id: "limao-gengibre", name: "Limão + Gengibre", why: "Imunidade + digestão + sabor. Um limão espremido na água já muda o dia." },
    ],
  },
  {
    id: "emergencia",
    name: "Lanche de Emergência",
    emoji: "🆘",
    color: "#E07A5F",
    desc: "O que te salva entre refeições — sem recorrer ao ultraprocessado.",
    items: [
      { id: "chocolate", name: "Chocolate 70%+", why: "Magnésio + antioxidantes + prazer consciente. 2 quadradinhos cortam a vontade de doce." },
      { id: "pao-integral", name: "Pão integral (de verdade)", why: "Farinha integral como 1º ingrediente. Base do toast que vira refeição em 2 min." },
      { id: "leite", name: "Leite / Bebida vegetal", why: "Base pra smoothie rápido, café, mingau. Sempre ter 1L disponível." },
      { id: "pipoca", name: "Milho de pipoca (grão)", why: "O snack mais subestimado. Estoura em 3 min, integral, e 1 pacote dura semanas." },
      { id: "queijo", name: "Queijo fresco / Cottage", why: "Proteína + cálcio em formato prático. Fatia e come — zero preparo." },
      { id: "manteiga", name: "Manteiga (de verdade)", why: "Gordura real, não margarina. Pouca quantidade, muito sabor. Companheira do pão integral." },
    ],
  },
  {
    id: "temperos",
    name: "Temperos & Transformadores",
    emoji: "🌶️",
    color: "#C17BC4",
    desc: "Sem sabor, nenhum sistema se sustenta. Estes itens transformam comida básica em prazer.",
    items: [
      { id: "sal-pimenta", name: "Sal marinho + Pimenta-do-reino", why: "O par essencial. Sal de qualidade faz diferença real no sabor." },
      { id: "curcuma", name: "Cúrcuma (açafrão-da-terra)", why: "Anti-inflamatório mais potente da natureza. Use com pimenta preta pra ativar absorção." },
      { id: "canela", name: "Canela", why: "Estabiliza glicose e transforma frutas simples em sobremesa. Aliada do sono." },
      { id: "oregano-manjericao", name: "Orégano / Manjericão / Ervas secas", why: "Transformam arroz, ovos, legumes em algo que você QUER comer de novo." },
      { id: "vinagre-maca", name: "Vinagre de maçã", why: "Digestão + pH + tempero para saladas. 1 garrafa dura 1 mês+." },
      { id: "gergelim", name: "Gergelim / Linhaça / Chia", why: "Sementes poderosas. 1 colher/dia já impacta fibra, ômega-3 e minerais." },
      { id: "tahine", name: "Tahine (pasta de gergelim)", why: "Cálcio + gordura boa + sabor. Molho pra salada, cobertura, mergulho de vegetal." },
    ],
  },
];

const COMBOS = [
  { name: "O Salva-Manhã", needs: ["banana", "aveia", "pasta-amendoim"], moment: "Manhã corrida" },
  { name: "O Mata-Fome das 16h", needs: ["iogurte", "castanhas", "mel"], moment: "Tarde" },
  { name: "O Anti-Compulsão", needs: ["chocolate", "pasta-amendoim"], moment: "Vontade de doce" },
  { name: "O Pré-Treino Honesto", needs: ["banana", "mel", "aveia"], moment: "Antes de treinar" },
  { name: "O Crocante Real", needs: ["cenoura-pepino", "pasta-amendoim", "gergelim"], moment: "Quer crocância" },
  { name: "O Energético Natural", needs: ["tamara", "castanhas"], moment: "Cansaço" },
  { name: "O Smoothie de 1 Copo", needs: ["banana", "aveia", "leite"], moment: "Algo fresco" },
  { name: "O Toast Inteligente", needs: ["pao-integral", "abacate", "ovos"], moment: "Fome real" },
  { name: "O Resgate Noturno", needs: ["iogurte", "banana"], moment: "Fome antes de dormir" },
  { name: "O Bolso Cheio", needs: ["castanhas", "tamara", "chocolate"], moment: "Levar pra rua" },
];

const ALL_ITEMS = CATEGORIES.flatMap(c => c.items);

export default function DespensaInteligente() {
  const [screen, setScreen] = useState("audit");
  const [have, setHave] = useState({});

  const toggle = (id) => setHave(p => ({ ...p, [id]: !p[id] }));
  const haveCount = Object.values(have).filter(Boolean).length;
  const totalItems = ALL_ITEMS.length;
  const pct = Math.round((haveCount / totalItems) * 100);

  const missing = useMemo(() => ALL_ITEMS.filter(it => !have[it.id]), [have]);
  const missingByCategory = useMemo(() => {
    return CATEGORIES.map(cat => ({
      ...cat,
      missing: cat.items.filter(it => !have[it.id]),
    })).filter(c => c.missing.length > 0);
  }, [have]);

  const comboStatus = useMemo(() => {
    return COMBOS.map(combo => {
      const available = combo.needs.every(id => have[id]);
      const missingItems = combo.needs.filter(id => !have[id]);
      const partial = missingItems.length > 0 && missingItems.length < combo.needs.length;
      return { ...combo, available, partial, missingItems };
    });
  }, [have]);

  const availableCombos = comboStatus.filter(c => c.available);
  const almostCombos = comboStatus.filter(c => c.partial && c.missingItems.length === 1);

  const catScore = (cat) => {
    const checked = cat.items.filter(it => have[it.id]).length;
    return Math.round((checked / cat.items.length) * 100);
  };

  const getItemName = (id) => ALL_ITEMS.find(it => it.id === id)?.name || id;

  // AUDIT SCREEN
  if (screen === "audit") return (
    <div style={{ minHeight: "100vh", background: "#FAF6F1", fontFamily: "'Poppins',system-ui,sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#0B1426", padding: "24px 20px 16px" }}>
        <div style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "2px", color: "#4ECDC4", marginBottom: "6px" }}>BÔNUS · SISTEMA CARRINHO LIMPO</div>
        <h1 style={{ fontSize: "24px", fontWeight: 700, color: "white", marginBottom: "4px" }}>Despensa <span style={{ color: "#4ECDC4" }}>Inteligente™</span></h1>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", margin: 0 }}>Marque o que você já tem em casa</p>

        {/* Progress */}
        <div style={{ marginTop: "14px", display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ flex: 1, height: "6px", background: "rgba(255,255,255,0.08)", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: pct >= 80 ? "#4ECDC4" : pct >= 50 ? "#D4A574" : "#E07A5F", borderRadius: "3px", transition: "all 0.3s" }} />
          </div>
          <span style={{ fontSize: "13px", fontWeight: 700, color: pct >= 80 ? "#4ECDC4" : pct >= 50 ? "#D4A574" : "#E07A5F" }}>{haveCount}/{totalItems}</span>
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: "16px 20px" }}>
        {CATEGORIES.map(cat => (
          <div key={cat.id} style={{ marginBottom: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <span style={{ fontSize: "18px" }}>{cat.emoji}</span>
              <span style={{ fontSize: "15px", fontWeight: 700, color: "#0B1426" }}>{cat.name}</span>
              <span style={{ fontSize: "11px", color: "#B8A99A", marginLeft: "auto", fontWeight: 600 }}>{catScore(cat)}%</span>
            </div>
            <p style={{ fontSize: "11px", color: "#B8A99A", marginBottom: "10px", lineHeight: 1.4 }}>{cat.desc}</p>

            <div style={{ background: "white", borderRadius: "14px", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              {cat.items.map((item, i) => {
                const checked = have[item.id];
                return (
                  <div key={item.id} onClick={() => toggle(item.id)} style={{
                    display: "flex", alignItems: "center", gap: "12px", padding: "13px 14px",
                    borderBottom: i < cat.items.length - 1 ? "1px solid #f5f0ea" : "none",
                    cursor: "pointer", userSelect: "none", transition: "opacity 0.15s",
                    opacity: checked ? 0.5 : 1,
                  }}>
                    <div style={{
                      width: "22px", height: "22px", borderRadius: "7px", flexShrink: 0,
                      border: checked ? "none" : "2px solid #ddd5cc",
                      background: checked ? cat.color : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "all 0.15s",
                    }}>
                      {checked && <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M3 7L6 10L11 4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    </div>
                    <div style={{ flex: 1 }}>
                      <span style={{
                        fontSize: "14px", fontWeight: checked ? 400 : 600, color: checked ? "#B8A99A" : "#1A1A2E",
                        textDecoration: checked ? "line-through" : "none",
                      }}>{item.name}</span>
                      {!checked && <p style={{ fontSize: "11px", color: "#B8A99A", margin: "2px 0 0", lineHeight: 1.4 }}>{item.why}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom action */}
      <div style={{ padding: "0 20px 32px", position: "sticky", bottom: 0, background: "linear-gradient(transparent, #FAF6F1 30%)", paddingTop: "20px" }}>
        <button onClick={() => setScreen("result")} style={{
          width: "100%", padding: "16px", background: "#4ECDC4", color: "#0B1426",
          fontSize: "15px", fontWeight: 700, fontFamily: "'Poppins',sans-serif",
          border: "none", borderRadius: "14px", cursor: "pointer",
          boxShadow: "0 4px 20px rgba(78,205,196,0.3)",
        }}>
          Ver diagnóstico + lista de compras →
        </button>
      </div>
    </div>
  );

  // RESULT SCREEN
  if (screen === "result") return (
    <div style={{ minHeight: "100vh", background: "#FAF6F1", fontFamily: "'Poppins',system-ui,sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#0B1426", padding: "24px 20px", textAlign: "center" }}>
        <div style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "2px", color: "#4ECDC4", marginBottom: "8px" }}>DIAGNÓSTICO DA DESPENSA</div>
        <div style={{
          width: "88px", height: "88px", borderRadius: "50%", background: "white",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          margin: "0 auto 12px", border: `4px solid ${pct >= 80 ? "#4ECDC4" : pct >= 50 ? "#D4A574" : "#E07A5F"}`,
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        }}>
          <div style={{ fontSize: "26px", fontWeight: 700, color: "#0B1426", lineHeight: 1 }}>{pct}%</div>
          <div style={{ fontSize: "7px", color: "#B8A99A", fontWeight: 600, letterSpacing: "1px" }}>ABASTECIDA</div>
        </div>
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>
          {pct >= 80 ? "Despensa completa. Você está preparada pra semana." :
           pct >= 60 ? "Boa base. Alguns itens estratégicos faltando." :
           pct >= 40 ? "Precisa de reforço. Vários pilares descobertos." :
           "Despensa esvaziada. Hora de ir ao mercado com a Rota Express."}
        </p>
      </div>

      <div style={{ padding: "20px" }}>
        {/* Category breakdown */}
        <div style={{ background: "white", borderRadius: "14px", padding: "16px", marginBottom: "16px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <p style={{ fontSize: "9px", fontWeight: 700, color: "#B8A99A", letterSpacing: "1.5px", marginBottom: "12px" }}>POR CATEGORIA</p>
          {CATEGORIES.map(cat => {
            const score = catScore(cat);
            return (
              <div key={cat.id} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                <span style={{ fontSize: "16px", width: "24px", textAlign: "center" }}>{cat.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: "#1A1A2E" }}>{cat.name}</span>
                    <span style={{ fontSize: "11px", color: "#B8A99A" }}>{score}%</span>
                  </div>
                  <div style={{ height: "6px", background: "#f0ebe4", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${score}%`, background: cat.color, borderRadius: "3px", transition: "width 0.5s" }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Combos available */}
        <div style={{ background: "white", borderRadius: "14px", padding: "16px", marginBottom: "16px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <p style={{ fontSize: "9px", fontWeight: 700, color: "#B8A99A", letterSpacing: "1.5px", marginBottom: "6px" }}>🍎 LANCHES DISPONÍVEIS AGORA</p>
          <p style={{ fontSize: "11px", color: "#B8A99A", marginBottom: "12px" }}>Baseado no que você tem em casa</p>

          {availableCombos.length === 0 && <p style={{ fontSize: "13px", color: "#E07A5F", fontWeight: 500 }}>Nenhum combo completo disponível. Veja a lista abaixo.</p>}

          {availableCombos.map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", background: "#F0F9F0", borderRadius: "10px", marginBottom: "6px" }}>
              <span style={{ fontSize: "14px", color: "#4A9E4F", fontWeight: 700 }}>✓</span>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "#1A1A2E" }}>{c.name}</span>
                <span style={{ fontSize: "11px", color: "#B8A99A", marginLeft: "8px" }}>{c.moment}</span>
              </div>
            </div>
          ))}

          {almostCombos.length > 0 && (
            <>
              <p style={{ fontSize: "9px", fontWeight: 700, color: "#D4A574", letterSpacing: "1px", marginTop: "14px", marginBottom: "8px" }}>QUASE LÁ — FALTA 1 ITEM</p>
              {almostCombos.map((c, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", background: "#FDF8F3", borderRadius: "10px", marginBottom: "6px" }}>
                  <span style={{ fontSize: "14px", color: "#D4A574", fontWeight: 700 }}>○</span>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: "13px", fontWeight: 600, color: "#1A1A2E" }}>{c.name}</span>
                    <span style={{ fontSize: "11px", color: "#D4A574", marginLeft: "8px" }}>falta: {c.missingItems.map(getItemName).join(", ")}</span>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Shopping list */}
        {missing.length > 0 && (
          <div style={{ background: "white", borderRadius: "14px", padding: "16px", marginBottom: "16px", borderLeft: "3px solid #4ECDC4", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <p style={{ fontSize: "9px", fontWeight: 700, color: "#B8A99A", letterSpacing: "1.5px", marginBottom: "6px" }}>🛒 SUA LISTA DE COMPRAS</p>
            <p style={{ fontSize: "11px", color: "#B8A99A", marginBottom: "12px" }}>O que falta pra completar a despensa</p>

            {missingByCategory.map(cat => (
              <div key={cat.id} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                  <span style={{ fontSize: "12px" }}>{cat.emoji}</span>
                  <span style={{ fontSize: "11px", fontWeight: 700, color: cat.color }}>{cat.name}</span>
                </div>
                {cat.missing.map(item => (
                  <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 0", borderBottom: "1px solid #f5f0ea" }}>
                    <div style={{ width: "16px", height: "16px", border: "1.5px solid #ddd5cc", borderRadius: "4px", flexShrink: 0 }} />
                    <span style={{ fontSize: "13px", color: "#1A1A2E" }}>{item.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Connection note */}
        <div style={{ background: "#0B1426", borderRadius: "14px", padding: "18px 20px", marginBottom: "16px" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, color: "#4ECDC4", letterSpacing: "1.5px", marginBottom: "8px" }}>🔗 COMO TUDO SE CONECTA</p>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", lineHeight: 1.65, margin: 0, fontFamily: "'Georgia',serif" }}>
            Os itens desta despensa são os mesmos da Rota Express 30™ e os mesmos dos Lanches que Salvam a Semana™. Quando a despensa está completa, todos os combos estão disponíveis e a próxima ida ao mercado é só reposição — rápida, barata e sem estresse.
          </p>
        </div>

        {/* Actions */}
        <button onClick={() => { setScreen("audit"); }} style={{
          width: "100%", padding: "16px", background: "#4ECDC4", color: "#0B1426",
          fontSize: "15px", fontWeight: 700, fontFamily: "'Poppins',sans-serif",
          border: "none", borderRadius: "14px", cursor: "pointer", marginBottom: "8px",
          boxShadow: "0 4px 20px rgba(78,205,196,0.3)",
        }}>
          ← Refazer auditoria
        </button>

        <button onClick={() => { setHave({}); setScreen("audit"); }} style={{
          width: "100%", padding: "14px", background: "transparent", color: "#B8A99A",
          fontSize: "13px", fontWeight: 600, fontFamily: "'Poppins',sans-serif",
          border: "1.5px solid #E0D8CF", borderRadius: "14px", cursor: "pointer",
        }}>
          Limpar tudo e recomeçar
        </button>

        <p style={{ textAlign: "center", fontSize: "9px", color: "#B8A99A", marginTop: "20px", letterSpacing: "1px" }}>
          DESPENSA INTELIGENTE™ · AILIN ORIONI · HEALTH COACH IIN
        </p>
      </div>
    </div>
  );

  return null;
}
