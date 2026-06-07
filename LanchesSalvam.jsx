import { useState } from "react";

const FEELINGS = [
  { id: "fome", emoji: "🍽", label: "Fome real", sub: "Estômago roncando, faz horas que não como" },
  { id: "doce", emoji: "🍫", label: "Vontade de doce", sub: "Aquele impulso específico por algo doce" },
  { id: "cansaco", emoji: "😴", label: "Cansaço", sub: "Energia caindo, cabeça pesada" },
  { id: "ansiedade", emoji: "😰", label: "Inquietação", sub: "Tédio, ansiedade, vontade de comer sem fome" },
  { id: "rua", emoji: "🎒", label: "Preciso levar algo", sub: "Vou sair e preciso de um lanche portátil" },
];

const MOMENTS = {
  fome: [
    { id: "fome-3h", label: "Mais de 3 horas", sub: "A última refeição foi há bastante tempo" },
    { id: "fome-pouco", label: "Menos de 3 horas", sub: "Comi faz pouco mas já estou com fome" },
  ],
  doce: [
    { id: "doce-noite", label: "À noite", sub: "Depois do jantar, antes de dormir" },
    { id: "doce-tarde", label: "Durante o dia", sub: "No meio do trabalho, da rotina" },
  ],
  cansaco: [
    { id: "cansaco-pos", label: "Depois do almoço", sub: "Aquele peso das 14h" },
    { id: "cansaco-geral", label: "No geral", sub: "O dia todo sem energia" },
  ],
  ansiedade: null,
  rua: null,
};

const RESULTS = {
  "fome-3h": {
    title: "O Toast Inteligente",
    feeling_insight: "Fome real após 3+ horas é seu corpo pedindo reposição — é legítima e merece uma resposta completa, não um tapa-buraco.",
    why: "Esse combo tem os 3 macronutrientes: carboidrato complexo (pão), gordura monoinsaturada (abacate) e proteína completa (ovo). Sustenta 4-5 horas e mantém a mente focada.",
    ingredients: [
      { name: "Pão integral (de verdade)", qty: "1 fatia" },
      { name: "Abacate maduro", qty: "¼ un" },
      { name: "Ovo cozido ou mexido", qty: "1 un" },
    ],
    prep: "Toste o pão, amasse o abacate por cima, finalize com o ovo. Sal, pimenta, um fio de azeite.",
    time: "2 min",
    pattern: "Se essa fome aparece todo dia no mesmo horário, observe o que comeu na refeição anterior. Refeições sem proteína ou gordura boa geram fome rápido — o problema pode estar no almoço, não no lanche.",
    color: "#4ECDC4",
  },
  "fome-pouco": {
    title: "Pausa + Água + Observação",
    feeling_insight: "Fome menos de 3h depois de comer geralmente não é fome — é sede, hábito, ou uma refeição anterior que não sustentou.",
    why: "Antes do lanche, faça esse teste: beba um copo d'água e espere 10 minutos. Se a fome persistir, é real. Se passar, era sede disfarçada — isso acontece com frequência.",
    ingredients: [
      { name: "Água", qty: "1 copo cheio" },
      { name: "Se persistir: iogurte natural", qty: "½ pote" },
      { name: "Castanhas", qty: "1 punhado pequeno" },
    ],
    prep: "Beba a água primeiro. Espere 10 min. Se a fome voltar, vá pro iogurte com castanhas — leve e suficiente.",
    time: "1 min (+ 10 de espera)",
    pattern: "Fome precoce frequente pode indicar: pouca fibra nas refeições (o intestino não sinaliza saciedade), pouca proteína (digestão rápida demais), ou desidratação crônica. Observe o padrão por uma semana.",
    color: "#3ecfb8",
  },
  "doce-noite": {
    title: "O Anti-Compulsão Noturno",
    feeling_insight: "Vontade de doce à noite é um dos sinais mais comuns de energia mal distribuída ao longo do dia. Seu corpo está compensando o que não recebeu antes.",
    why: "Chocolate 70%+ tem magnésio (relaxa) e teobromina (satisfaz sem excitar). A pasta de amendoim adiciona gordura que prolonga a saciedade e corta o ciclo \"comi doce → quero mais doce\".",
    ingredients: [
      { name: "Chocolate 70%+", qty: "2 quadradinhos" },
      { name: "Pasta de amendoim", qty: "1 colher" },
    ],
    prep: "Passe a pasta sobre o chocolate. Coma devagar, com presença. O sabor + a gordura cortam o impulso em minutos.",
    time: "1 min",
    pattern: "Se isso acontece toda noite, investigue o dia: você pulou alguma refeição? Comeu pouca gordura boa? Teve um dia estressante? O doce noturno raramente é sobre doce — é sobre o que faltou no dia. A Rota Express resolve isso na raiz.",
    color: "#5cb392",
  },
  "doce-tarde": {
    title: "O Energético Natural",
    feeling_insight: "Vontade de doce durante o dia geralmente é seu cérebro pedindo glicose rápida — sinal de que a energia está caindo. É fisiológico, não falta de disciplina.",
    why: "Tâmara é a fruta mais concentrada em glicose natural — dá energia rápida sem os aditivos de uma barra industrializada. A castanha-do-pará adiciona selênio e gordura que estabilizam.",
    ingredients: [
      { name: "Tâmaras", qty: "2-3 un" },
      { name: "Castanha-do-pará", qty: "2 un" },
      { name: "Cacau em pó (opcional)", qty: "1 pitada" },
    ],
    prep: "Abra a tâmara, coloque a castanha dentro e feche. Polvilhe cacau. É como uma trufa natural.",
    time: "1 min",
    pattern: "Se o pico de vontade é sempre entre 15h-16h, pode ser o cortisol descendo — normal. Mas se é constante, reveja se o almoço tem carboidrato complexo suficiente (arroz, batata-doce). Sem ele, a queda de energia à tarde é inevitável.",
    color: "#D4A574",
  },
  "cansaco-pos": {
    title: "O Salva-Tarde",
    feeling_insight: "O \"coma pós-almoço\" é causado pelo pico de insulina após uma refeição rica em carboidrato refinado. Seu corpo não está com sono — está processando uma montanha de glicose.",
    why: "Banana tem potássio e triptofano (energia sem excitação). A aveia libera glicose devagar, mantendo o nível estável. A pasta de amendoim dá saciedade sem peso.",
    ingredients: [
      { name: "Banana madura", qty: "1 un" },
      { name: "Aveia em flocos", qty: "2 colheres" },
      { name: "Pasta de amendoim", qty: "1 colher" },
    ],
    prep: "Amasse a banana, misture aveia e pasta. Se quiser, aqueça 30s no micro-ondas — vira um mingau reconfortante.",
    time: "2 min",
    pattern: "Se o cansaço pós-almoço é diário, a solução não está no lanche — está no almoço. Experimente: mais salada ANTES do prato quente, e reduza o arroz branco por 1 semana. Observe a diferença.",
    color: "#4ECDC4",
  },
  "cansaco-geral": {
    title: "O Smoothie de Resgate",
    feeling_insight: "Cansaço crônico durante o dia inteiro pode ter raízes mais profundas: sono insuficiente, desidratação, deficiência de ferro ou B12, estresse acumulado. O lanche ajuda agora — mas vale investigar a causa.",
    why: "Banana congelada + aveia dão energia sustentada. O leite (ou vegetal) hidrata. Juntos, oferecem um boost sem a montanha-russa do café.",
    ingredients: [
      { name: "Banana congelada", qty: "1 un" },
      { name: "Aveia em flocos", qty: "2 colheres" },
      { name: "Leite ou bebida vegetal", qty: "200ml" },
    ],
    prep: "Bata tudo no liquidificador por 30 segundos. Variação: adicione 1 colher de cacau pra versão chocolate.",
    time: "3 min",
    pattern: "Cansaço persistente merece atenção além da alimentação. Três perguntas pra se fazer: estou dormindo 7h+? Estou bebendo 2L de água/dia? Meu último exame de sangue está em dia? Se a resposta pra qualquer uma é \"não\", comece por aí.",
    color: "#3BA99E",
  },
  ansiedade: {
    title: "Pausa Consciente (não é um lanche)",
    feeling_insight: "Se não tem fome física mas quer comer, seu corpo não está pedindo comida — está pedindo regulação emocional. Comer nesse momento resolve por 5 minutos e cria um ciclo.",
    why: "Em vez de um combo alimentar, aqui vai um combo de presença: 3 respirações profundas + 1 copo d'água + 10 minutos fazendo qualquer coisa que não seja comer (caminhar, tomar ar, trocar de ambiente). Se depois de 10 min a vontade persistir, aí sim é fome — e o combo abaixo serve.",
    ingredients: [
      { name: "Se persistir: cenoura ou pepino em palitos", qty: "1 un" },
      { name: "Pasta de amendoim", qty: "2 colheres" },
      { name: "Gergelim", qty: "1 pitada" },
    ],
    prep: "Corte em palitos, mergulhe na pasta, finalize com gergelim. A textura crocante satisfaz o impulso sensorial sem o ciclo do ultraprocessado.",
    time: "Pausa de 10 min + 1 min de preparo",
    pattern: "Se comer por ansiedade é um padrão frequente, não é sobre comida — é sobre o que está acontecendo na sua vida que está gerando essa necessidade de conforto. Não tem lanche que resolva isso. Mas ter consciência do padrão já é o primeiro passo. Considere conversar com alguém — terapeuta, coach, uma amiga de confiança.",
    color: "#E07A5F",
  },
  rua: {
    title: "O Bolso Cheio",
    feeling_insight: "Sair de casa sem lanche é se colocar à mercê do que o ambiente oferece — e o ambiente oferece ultraprocessado. Ter algo no bolso é uma estratégia, não frescura.",
    why: "Mix de castanhas + frutas secas + chocolate dá energia rápida e sustentada, não precisa de geladeira, não amassa, não estraga em horas. É o equivalente real da barrinha de cereal — sem a lista de 20 ingredientes.",
    ingredients: [
      { name: "Mix de castanhas", qty: "1 punhado" },
      { name: "Frutas secas (uva-passa, damasco)", qty: "1 punhado" },
      { name: "Chocolate 70%+ picado", qty: "2 quadradinhos" },
    ],
    prep: "Misture tudo num saquinho ou potinho. Prepare 5 porções no domingo e distribua pra semana. Zero preparo no dia.",
    time: "0 min (preparado antes)",
    pattern: "Monte esse kit todo domingo junto com o planejamento de compras. Depois da Rota Express, separe 5 min pra montar os potinhos da semana. Quando isso vira hábito, você nunca mais fica refém da máquina de snacks.",
    color: "#D4A574",
  },
};

export default function LanchesSalvam() {
  const [screen, setScreen] = useState("welcome");
  const [feeling, setFeeling] = useState(null);
  const [result, setResult] = useState(null);

  const selectFeeling = (f) => {
    setFeeling(f);
    if (MOMENTS[f.id]) {
      setScreen("moment");
    } else {
      setResult(RESULTS[f.id]);
      setScreen("result");
    }
  };

  const selectMoment = (mId) => {
    setResult(RESULTS[mId]);
    setScreen("result");
  };

  const reset = () => { setScreen("welcome"); setFeeling(null); setResult(null); };

  // WELCOME
  if (screen === "welcome") return (
    <div style={{ minHeight: "100vh", background: "#0B1426", fontFamily: "'Poppins',system-ui,sans-serif", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "48px 24px 24px", textAlign: "center" }}>
        <div style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "3px", color: "#4ECDC4", border: "1px solid rgba(78,205,196,0.3)", padding: "5px 14px", borderRadius: "20px", display: "inline-block", marginBottom: "20px" }}>BÔNUS · CARRINHO LIMPO</div>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "white", lineHeight: 1.15, marginBottom: "6px" }}>Lanches que Salvam<br/>a <span style={{ color: "#4ECDC4" }}>Semana™</span></h1>
        <div style={{ width: "40px", height: "2px", background: "#4ECDC4", margin: "12px auto" }} />
        <p style={{ fontSize: "14px", color: "#A8E6E0", fontStyle: "italic", fontFamily: "'Georgia',serif", lineHeight: 1.6 }}>Sua health coach de bolso pra<br/>aquele momento entre refeições.</p>
      </div>

      <div style={{ flex: 1, background: "#FAF6F1", borderRadius: "24px 24px 0 0", padding: "24px 20px 40px" }}>
        <p style={{ fontSize: "18px", fontWeight: 700, color: "#0B1426", marginBottom: "4px" }}>O que você está sentindo?</p>
        <p style={{ fontSize: "12px", color: "#B8A99A", marginBottom: "20px" }}>Toque na opção que mais se aproxima.</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {FEELINGS.map(f => (
            <button key={f.id} onClick={() => selectFeeling(f)} style={{
              display: "flex", alignItems: "center", gap: "14px", padding: "16px 18px",
              background: "white", border: "1.5px solid #E8E2D9", borderRadius: "14px",
              cursor: "pointer", textAlign: "left", transition: "all 0.15s",
              fontFamily: "'Poppins',sans-serif", width: "100%",
            }}
            onMouseDown={e => { e.currentTarget.style.transform = "scale(0.98)"; e.currentTarget.style.borderColor = "#4ECDC4" }}
            onMouseUp={e => { e.currentTarget.style.transform = "scale(1)" }}
            >
              <span style={{ fontSize: "28px", flexShrink: 0 }}>{f.emoji}</span>
              <div>
                <div style={{ fontSize: "15px", fontWeight: 600, color: "#0B1426", marginBottom: "2px" }}>{f.label}</div>
                <div style={{ fontSize: "12px", color: "#B8A99A", lineHeight: 1.4 }}>{f.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // MOMENT (sub-question)
  if (screen === "moment") {
    const moments = MOMENTS[feeling.id];
    return (
      <div style={{ minHeight: "100vh", background: "#0B1426", fontFamily: "'Poppins',system-ui,sans-serif", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "40px 24px 20px", textAlign: "center" }}>
          <span style={{ fontSize: "40px" }}>{feeling.emoji}</span>
          <h2 style={{ fontSize: "22px", fontWeight: 700, color: "white", marginTop: "12px", marginBottom: "4px" }}>{feeling.label}</h2>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>Me conta mais:</p>
        </div>

        <div style={{ flex: 1, background: "#FAF6F1", borderRadius: "24px 24px 0 0", padding: "28px 20px 40px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {moments.map(m => (
              <button key={m.id} onClick={() => selectMoment(m.id)} style={{
                display: "flex", flexDirection: "column", gap: "4px", padding: "18px 20px",
                background: "white", border: "1.5px solid #E8E2D9", borderRadius: "14px",
                cursor: "pointer", textAlign: "left", fontFamily: "'Poppins',sans-serif", width: "100%",
              }}
              onMouseDown={e => { e.currentTarget.style.transform = "scale(0.98)"; e.currentTarget.style.borderColor = "#4ECDC4" }}
              onMouseUp={e => { e.currentTarget.style.transform = "scale(1)" }}
              >
                <div style={{ fontSize: "16px", fontWeight: 600, color: "#0B1426" }}>{m.label}</div>
                <div style={{ fontSize: "12px", color: "#B8A99A" }}>{m.sub}</div>
              </button>
            ))}
          </div>

          <button onClick={reset} style={{ marginTop: "20px", background: "none", border: "none", color: "#B8A99A", fontSize: "13px", cursor: "pointer", fontFamily: "'Poppins',sans-serif", width: "100%", textAlign: "center" }}>← Voltar</button>
        </div>
      </div>
    );
  }

  // RESULT
  if (screen === "result" && result) return (
    <div style={{ minHeight: "100vh", background: "#FAF6F1", fontFamily: "'Poppins',system-ui,sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#0B1426", padding: "24px 20px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
          <span style={{ fontSize: "32px" }}>{feeling.emoji}</span>
          <div>
            <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)", letterSpacing: "1.5px", fontWeight: 600 }}>PARA: {feeling.label.toUpperCase()}</div>
            <div style={{ fontSize: "22px", fontWeight: 700, color: "white", lineHeight: 1.2 }}>{result.title}</div>
          </div>
        </div>
        <div style={{ fontSize: "11px", color: "#A8E6E0", display: "flex", gap: "12px" }}>
          <span>⏱ {result.time}</span>
          <span>🧾 {result.ingredients.length} ingredientes</span>
        </div>
      </div>

      <div style={{ padding: "20px" }}>
        {/* Coaching insight */}
        <div style={{ background: `${result.color}12`, border: `1px solid ${result.color}30`, borderRadius: "14px", padding: "16px 18px", marginBottom: "16px" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, color: result.color, letterSpacing: "1.5px", marginBottom: "6px" }}>O QUE SEU CORPO ESTÁ DIZENDO</p>
          <p style={{ fontSize: "14px", color: "#1A1A2E", lineHeight: 1.65, margin: 0, fontFamily: "'Georgia',serif" }}>{result.feeling_insight}</p>
        </div>

        {/* Why this combo */}
        <div style={{ background: "white", borderRadius: "14px", padding: "16px 18px", marginBottom: "16px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, color: "#B8A99A", letterSpacing: "1.5px", marginBottom: "6px" }}>POR QUE ESSE COMBO</p>
          <p style={{ fontSize: "13px", color: "#5A5A6E", lineHeight: 1.65, margin: 0 }}>{result.why}</p>
        </div>

        {/* Ingredients */}
        <div style={{ background: "white", borderRadius: "14px", padding: "16px 18px", marginBottom: "16px", borderLeft: `3px solid ${result.color}`, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, color: "#B8A99A", letterSpacing: "1.5px", marginBottom: "10px" }}>INGREDIENTES</p>
          {result.ingredients.map((ing, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < result.ingredients.length - 1 ? "1px solid #f5f0ea" : "none" }}>
              <span style={{ fontSize: "14px", fontWeight: 500, color: "#1A1A2E" }}>{ing.name}</span>
              <span style={{ fontSize: "12px", color: "#B8A99A", fontStyle: "italic" }}>{ing.qty}</span>
            </div>
          ))}
          <div style={{ marginTop: "12px", padding: "10px 12px", background: "#FAF6F1", borderRadius: "8px" }}>
            <p style={{ fontSize: "10px", fontWeight: 700, color: "#B8A99A", letterSpacing: "1px", marginBottom: "4px" }}>PREPARO</p>
            <p style={{ fontSize: "13px", color: "#5A5A6E", lineHeight: 1.55, margin: 0 }}>{result.prep}</p>
          </div>
        </div>

        {/* Pattern insight */}
        <div style={{ background: "#0B1426", borderRadius: "14px", padding: "18px 20px", marginBottom: "16px" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, color: "#4ECDC4", letterSpacing: "1.5px", marginBottom: "8px" }}>🔍 OLHAR MAIS PROFUNDO</p>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.75)", lineHeight: 1.7, margin: 0, fontFamily: "'Georgia',serif" }}>{result.pattern}</p>
        </div>

        {/* Bottom */}
        <button onClick={reset} style={{
          width: "100%", padding: "16px", background: result.color, color: "#0B1426",
          fontSize: "15px", fontWeight: 700, fontFamily: "'Poppins',sans-serif",
          border: "none", borderRadius: "14px", cursor: "pointer",
          boxShadow: `0 4px 20px ${result.color}40`, marginBottom: "8px",
        }}>
          Sentir outra coisa →
        </button>

        <p style={{ textAlign: "center", fontSize: "10px", color: "#B8A99A", marginTop: "16px", letterSpacing: "1px" }}>
          LANCHES QUE SALVAM A SEMANA™ · AILIN ORIONI · IIN
        </p>
      </div>
    </div>
  );

  return null;
}
