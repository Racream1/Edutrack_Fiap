// Gera o pitch deck do e-DUC (Entregável Parcial 04) em PowerPoint editável.
//
// Como regenerar (a partir da raiz do repositório):
//   npm install pptxgenjs            (uma vez, em qualquer pasta; depois aponte NODE_PATH para ela)
//   NODE_PATH=<pasta>/node_modules node pitch/build/build_deck.js
//   python3 pitch/build/aplicar_tema.py pitch/e-DUC_Entregavel_Parcial_04_Pitch.pptx
//   soffice --headless --convert-to pdf --outdir pitch pitch/e-DUC_Entregavel_Parcial_04_Pitch.pptx
//
// O texto de cada slide e as notas do apresentador estão neste arquivo. As capturas de tela vêm de
// pitch/telas/. Todos os números vêm de docs/CONTEXTO.md (P01, P03) e de
// pitch/PESQUISA_MERCADO_CONCORRENCIA.md (mercado e concorrência).

const path = require("path");
const pptxgen = require("pptxgenjs");

const ROOT = path.resolve(__dirname, "..");
const TELAS = path.join(ROOT, "telas");
const OUT = path.join(ROOT, "e-DUC_Entregavel_Parcial_04_Pitch.pptx");

// ---------- identidade visual (igual à do protótipo) ----------
const NAVY = "14213D", TEAL = "0E7C7B", AMBER = "F4A261", RED = "D1495B", BG = "F7F8FA", WHITE = "FFFFFF";
const GRAY = "5B6475", LINE = "DDE1E7", MUTED = "8A93A3";
const TEAL_T = "E2F0F0", AMBER_T = "FDEEDF", RED_T = "FBE6E9", GRAY_T = "EEF0F3", AMBER_D = "8A4B14", RED_D = "9E2A3B";
const FONT = "Calibri";

const THEME = {
  name: "e-DUC",
  headFontFace: FONT,
  bodyFontFace: FONT,
  colors: {
    dk1: NAVY, lt1: WHITE, dk2: NAVY, lt2: BG,
    accent1: TEAL, accent2: AMBER, accent3: RED, accent4: NAVY, accent5: GRAY, accent6: TEAL_T,
    hlink: TEAL, folHlink: GRAY,
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13,333 x 7,5 pol
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };
pres.title = "e-DUC — Entregável Parcial 04 — Protótipo + Pitch";
pres.author = "Douglas Santos Oliveira, Juan Souza de Paiva, Marcelo Vinicius Santos Moura";
pres.company = "FIAP MBA 2026";
pres.subject = "Pitch deck consolidado do e-DUC";

const W = 13.333, H = 7.5, MX = 0.6, CW = W - 2 * MX;
const FOOT = "e-DUC  ·  Entregável Parcial 04 — Protótipo + Pitch  ·  FIAP MBA 2026";

// ---------- layouts ----------
function titlePh(color) {
  return { placeholder: { options: { name: "title", type: "title", x: MX, y: 0.62, w: CW, h: 1.0, fontFace: FONT, fontSize: 26, bold: true, color, align: "left", valign: "top", margin: 0 }, text: "" } };
}
function kickerPh(color) {
  return { placeholder: { options: { name: "kicker", type: "body", x: MX, y: 0.28, w: 8, h: 0.3, fontFace: FONT, fontSize: 12, bold: true, color, charSpacing: 1.5, margin: 0, valign: "top" }, text: "" } };
}
const numStyle = (color) => ({ x: W - MX - 0.8, y: 7.0, w: 0.8, h: 0.3, fontFace: FONT, fontSize: 11, color, align: "right", valign: "middle", margin: 0 });

pres.defineSlideMaster({
  title: "Capa", background: { color: NAVY },
  objects: [],
});
pres.defineSlideMaster({
  title: "Conteudo", background: { color: BG },
  objects: [
    kickerPh(TEAL), titlePh(NAVY),
    { text: { text: FOOT, options: { x: MX, y: 7.0, w: 9, h: 0.3, fontFace: FONT, fontSize: 9, color: MUTED, margin: 0, valign: "middle" } } },
  ],
  slideNumber: numStyle(GRAY),
});
pres.defineSlideMaster({
  title: "Apendice", background: { color: WHITE },
  objects: [
    kickerPh(TEAL), titlePh(NAVY),
    { text: { text: "Apêndice  ·  " + FOOT, options: { x: MX, y: 7.0, w: 9, h: 0.3, fontFace: FONT, fontSize: 9, color: MUTED, margin: 0, valign: "middle" } } },
  ],
  slideNumber: numStyle(GRAY),
});
pres.defineSlideMaster({
  title: "Escuro", background: { color: NAVY },
  objects: [
    kickerPh(AMBER), titlePh(WHITE),
    { text: { text: FOOT, options: { x: MX, y: 7.0, w: 9, h: 0.3, fontFace: FONT, fontSize: 9, color: "AEB6C6", margin: 0, valign: "middle" } } },
  ],
  slideNumber: numStyle("C9CFDB"),
});

// ---------- helpers ----------
const sh = () => ({ type: "outer", color: "14213D", opacity: 0.10, blur: 6, offset: 2, angle: 90 });
function txt(slide, text, o) {
  slide.addText(text, Object.assign({ fontFace: FONT, fontSize: 16, color: NAVY, margin: 0, isTextBox: true, valign: "top" }, o));
}
function card(slide, x, y, w, h, o = {}) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, Object.assign({ x, y, w, h, rectRadius: 0.08, fill: { color: WHITE }, line: { color: LINE, width: 0.75 }, shadow: sh() }, o));
}
const TAGS = {
  evid: { fill: TEAL, color: WHITE, line: TEAL },
  hip: { fill: AMBER, color: NAVY, line: AMBER },
  est: { fill: WHITE, color: NAVY, line: NAVY },
  demo: { fill: NAVY, color: WHITE, line: NAVY },
  fill: { fill: WHITE, color: RED_D, line: RED },
};
function tag(slide, text, x, y, kind, w) {
  const t = TAGS[kind];
  const ww = w || Math.max(1.2, 0.075 * text.length + 0.35);
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: ww, h: 0.3, rectRadius: 0.15, fill: { color: t.fill }, line: { color: t.line, width: 1 } });
  txt(slide, text, { x, y, w: ww, h: 0.3, fontSize: 10.5, bold: true, color: t.color, align: "center", valign: "middle", charSpacing: 0.5 });
  return ww;
}
function head(slide, kicker, title) {
  slide.addText(kicker, { placeholder: "kicker" });
  slide.addText(title, { placeholder: "title" });
}
function foot(slide, text, y = 6.62) {
  txt(slide, text, { x: MX, y, w: CW, h: 0.34, fontSize: 9.5, color: GRAY, valign: "bottom" });
}
// celular: proporção 780x1688
function phone(slide, file, x, y, h, caption, capH = 0.7) {
  const w = h * 780 / 1688, p = 0.07;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - p, y: y - p, w: w + 2 * p, h: h + 2 * p, rectRadius: 0.16, fill: { color: NAVY }, line: { color: NAVY, width: 0.5 }, shadow: sh() });
  slide.addImage({ path: path.join(TELAS, file), x, y, w, h, altText: caption || file });
  if (caption) txt(slide, caption, { x: x - 0.25, y: y + h + 0.16, w: w + 0.5, h: capH, fontSize: 13, align: "center", color: NAVY });
  return w;
}
// desktop: proporção 2880x1800 (1,6)
function desk(slide, file, x, y, w, alt) {
  const h = w / 1.6;
  slide.addShape(pres.shapes.RECTANGLE, { x: x - 0.04, y: y - 0.04, w: w + 0.08, h: h + 0.08, fill: { color: WHITE }, line: { color: LINE, width: 0.75 }, shadow: sh() });
  slide.addImage({ path: path.join(TELAS, file), x, y, w, h, altText: alt || file });
  return h;
}
function circleNum(slide, n, x, y, d, fill, color) {
  slide.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill } });
  txt(slide, String(n), { x, y, w: d, h: d, fontSize: d > 0.5 ? 16 : 13, bold: true, color, align: "center", valign: "middle" });
}
// motivo visual: a "trajetória" (pontos ligados por uma linha)
function trajectory(slide, x, y, w, labels, colorLine, colorDot, labelColor, brokenAt) {
  const n = labels.length, step = w / (n - 1);
  for (let i = 0; i < n - 1; i++) {
    const broken = brokenAt === i;
    slide.addShape(pres.shapes.LINE, { x: x + i * step, y, w: step, h: 0, line: { color: broken ? RED : colorLine, width: 2.5, dashType: broken ? "dash" : "solid" } });
  }
  labels.forEach((l, i) => {
    slide.addShape(pres.shapes.OVAL, { x: x + i * step - 0.11, y: y - 0.11, w: 0.22, h: 0.22, fill: { color: colorDot }, line: { color: colorDot } });
    if (l) txt(slide, l, { x: x + i * step - 0.6, y: y + 0.18, w: 1.2, h: 0.3, fontSize: 12, color: labelColor, align: "center" });
  });
}
// células de matriz
const MAT = {
  "Sim": { fill: TEAL_T, color: TEAL, bold: true },
  "Parcial": { fill: AMBER_T, color: AMBER_D, bold: true },
  "Não enc.": { fill: GRAY_T, color: GRAY, bold: false },
  "—": { fill: GRAY_T, color: GRAY, bold: false },
  "Não": { fill: RED_T, color: RED_D, bold: true },
  "Fora do escopo": { fill: WHITE, color: GRAY, bold: false, italic: true },
};
function mcell(v, fs = 13) {
  const s = MAT[v] || { fill: WHITE, color: NAVY };
  return { text: v, options: { fill: { color: s.fill }, color: s.color, bold: !!s.bold, italic: !!s.italic, align: "center", valign: "middle", fontSize: fs } };
}
const hcell = (t, o = {}) => ({ text: t, options: Object.assign({ fill: { color: NAVY }, color: WHITE, bold: true, fontSize: 12.5, valign: "middle", align: "center" }, o) });
const lcell = (t, o = {}) => ({ text: t, options: Object.assign({ fill: { color: WHITE }, color: NAVY, bold: true, fontSize: 13, valign: "middle", align: "left" }, o) });
const TB = { fontFace: FONT, border: { type: "solid", pt: 0.75, color: LINE }, margin: [0.03, 0.08, 0.03, 0.08] };

let n = 0;
function newSlide(master, section) {
  n++;
  return pres.addSlide({ masterName: master, sectionTitle: section });
}

// =====================================================================
// CORPO PRINCIPAL
// =====================================================================
pres.addSection({ title: "Pitch" });

// 1 · Capa ------------------------------------------------------------
{
  const s = newSlide("Capa", "Pitch");
  txt(s, "e-DUC", { x: MX + 0.1, y: 1.15, w: 7, h: 1.2, fontSize: 66, bold: true, color: WHITE });
  txt(s, "plataforma de gestão do desenvolvimento do aluno", { x: MX + 0.1, y: 2.35, w: 9, h: 0.5, fontSize: 22, color: "9FD3D2" });
  txt(s, "A trajetória do aluno não precisa recomeçar do zero a cada ano.", { x: MX + 0.1, y: 3.0, w: 10, h: 0.5, fontSize: 20, italic: true, color: WHITE });
  trajectory(s, MX + 0.2, 4.05, 5.2, ["2024", "2025", "2026", "2027"], TEAL, AMBER, "C9CFDB");
  txt(s, "Entregável Parcial 04 — Protótipo + Pitch", { x: MX + 0.1, y: 5.0, w: 10, h: 0.4, fontSize: 18, bold: true, color: AMBER });
  txt(s, [
    { text: "Grupo: ", options: { bold: true } },
    { text: "Douglas Santos Oliveira (RM 371052) · Juan Souza de Paiva (RM 371359) · Marcelo Vinicius Santos Moura (RM 372395)", options: { breakLine: true } },
    { text: "Orientadora: ", options: { bold: true } },
    { text: "Camila Telles", options: { breakLine: true } },
    { text: "FIAP · MBA Startup One (Live) · Empreendedorismo & Inovação 2026", options: {} },
  ], { x: MX + 0.1, y: 5.5, w: 12, h: 1.2, fontSize: 14, color: "DDE2EA", paraSpaceAfter: 4 });
  s.addNotes("Abertura (15 s). Somos o grupo do e-DUC. Em vez de começar pelo produto, vamos começar por uma coisa que as professoras que entrevistamos descreveram e que acontece todo começo de ano: a escola esquece o que sabia sobre cada aluno.");
}

// 2 · Problema ---------------------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "PROBLEMA E CONTEXTO", "Todo ano, a escola esquece o que sabia sobre cada aluno");
  // história (esquerda)
  card(s, MX, 1.85, 5.6, 4.55);
  txt(s, "DEZEMBRO", { x: MX + 0.35, y: 2.15, w: 2.4, h: 0.3, fontSize: 13, bold: true, color: TEAL, charSpacing: 1 });
  txt(s, "A professora conhece cada aluno: o que funciona, as dificuldades, a saúde.", { x: MX + 0.35, y: 2.5, w: 4.9, h: 0.95, fontSize: 16 });
  trajectory(s, MX + 0.6, 3.85, 4.4, ["", "", ""], TEAL, TEAL, NAVY, 1);
  txt(s, "“conversa de corredor”", { x: MX + 2.75, y: 3.98, w: 2.6, h: 0.35, fontSize: 14, italic: true, color: RED_D, align: "center" });
  txt(s, "FEVEREIRO", { x: MX + 0.35, y: 4.6, w: 2.4, h: 0.3, fontSize: 13, bold: true, color: RED_D, charSpacing: 1 });
  txt(s, "A professora que recebe a turma recomeça do zero.", { x: MX + 0.35, y: 4.95, w: 4.9, h: 0.7, fontSize: 16, bold: true });
  // evidências (direita)
  const ex = MX + 6.0, ew = 2.95, eh = 1.95;
  const ev = [
    ["2 de 2", "professoras: a passagem é “conversa de corredor”"],
    ["6 de 6", "responsáveis: comunicação reativa e genérica"],
    ["até 5 h", "por semana registrando fora da sala (professoras)"],
    ["“não tem nada formal”", "diretora, sobre indicador pedagógico"],
  ];
  ev.forEach(([big, small], i) => {
    const x = ex + (i % 2) * (ew + 0.2), y = 1.85 + Math.floor(i / 2) * (eh + 0.2);
    card(s, x, y, ew, eh);
    txt(s, big, { x: x + 0.25, y: y + 0.22, w: ew - 0.4, h: 0.65, fontSize: i === 3 ? 22 : 32, bold: true, color: TEAL });
    txt(s, small, { x: x + 0.25, y: y + (i === 3 ? 1.22 : 0.95), w: ew - 0.4, h: i === 3 ? 0.6 : 0.9, fontSize: 14, color: NAVY });
  });
  tag(s, "EVIDÊNCIA P01", ex, 6.2, "evid", 1.65);
  txt(s, "9 entrevistas (2 professoras, 1 diretora, 6 responsáveis): sinal qualitativo, não estatística.", { x: ex + 1.8, y: 6.1, w: 4.3, h: 0.55, fontSize: 12, color: GRAY, valign: "middle" });
  s.addNotes("Problema (45 s). Em dezembro a professora sabe o que funciona com cada aluno, as dificuldades e os cuidados de saúde. Em fevereiro, quem recebe a turma recomeça do zero: o que passa adiante é conversa de corredor. Isso apareceu nas duas professoras que entrevistamos no P01. Os seis responsáveis disseram que a comunicação da escola é reativa e genérica; as professoras gastam até 5 horas por semana registrando fora da sala; e a diretora disse que não tem nada formal de indicador pedagógico. Deixar claro: são 9 entrevistas, é sinal qualitativo, e por isso o plano de validação vem adiante.");
}

// 3 · Por que agora ----------------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "OPORTUNIDADE · POR QUE AGORA", "Cresceu a exigência sobre o registro informal, e a escola já está no digital");
  const cols = [
    ["LGPD art. 14", "+ ECA Digital", "Dados de crianças: tratamento no seu melhor interesse. ECA Digital em vigor desde 17/03/2026.", "Caderno e WhatsApp não têm controle de acesso."],
    ["BNCC", "competências 8 a 10", "Socioemocionais obrigatórias também na rede privada.", "Elas não cabem na nota: pedem registro contínuo."],
    ["88%", "das escolas particulares", "usam sistemas digitais na gestão (TIC Educação 2025).", "O e-DUC entra como complemento, não como troca."],
  ];
  const cw = (CW - 0.6) / 3;
  cols.forEach(([big, sub, body, so], i) => {
    const x = MX + i * (cw + 0.3), y = 1.9;
    card(s, x, y, cw, 4.45);
    txt(s, big, { x: x + 0.35, y: y + 0.3, w: cw - 0.6, h: 0.8, fontSize: 36, bold: true, color: TEAL });
    txt(s, sub, { x: x + 0.35, y: y + 1.08, w: cw - 0.6, h: 0.4, fontSize: 16, bold: true, color: NAVY });
    txt(s, body, { x: x + 0.35, y: y + 1.65, w: cw - 0.6, h: 1.3, fontSize: 15, color: NAVY });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.25, y: y + 3.25, w: cw - 0.5, h: 0.95, rectRadius: 0.06, fill: { color: TEAL_T }, line: { color: TEAL_T } });
    txt(s, so, { x: x + 0.4, y: y + 3.25, w: cw - 0.8, h: 0.95, fontSize: 14, bold: true, color: TEAL, valign: "middle" });
  });
  foot(s, "Fontes: Lei 13.709/2018 (LGPD), art. 14; Lei 15.211/2025 (ECA Digital), Agência Senado, 17/03/2026; Resolução CNE/CP nº 2/2017 (BNCC); Cetic.br, TIC Educação 2025, indicador E1D. A aplicação do ECA Digital a uma ferramenta B2B ainda precisa de análise jurídica. Detalhes no apêndice.");
  s.addNotes("Por que agora (30 s). Três argumentos, todos com fonte. Um: a LGPD exige que dados de crianças sejam tratados no seu melhor interesse, e o ECA Digital entrou em vigor em março de 2026; não afirmamos que ele se aplica diretamente a uma ferramenta B2B, isso precisa de análise jurídica, mas o escrutínio aumentou e o caderno e o WhatsApp são o elo mais exposto. Dois: a BNCC tornou obrigatórias competências socioemocionais, que não cabem no boletim. Três: 88% das escolas particulares já usam sistemas digitais na gestão; a barreira de adoção caiu, mas a vaga de agenda e ERP está ocupada, então entramos como complemento.");
}

// 4 · Solução -----------------------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "SOLUÇÃO", "O e-DUC faz o registro caber na aula e transforma registros em trajetória");
  const steps = [
    ["Registrar", "Professora, durante a aula", "3 toques, sem digitar"],
    ["Preservar", "A escola, ano após ano", "Linha do tempo de vários anos"],
    ["Interpretar", "Professoras e família", "Síntese, devolutiva e dossiê de passagem"],
    ["Agir", "Diretora", "Painel de adoção e sinais de atenção"],
  ];
  const sw = 2.78, gap = 0.33;
  steps.forEach(([t, who, what], i) => {
    const x = MX + i * (sw + gap), y = 2.0;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: sw, h: 3.3, rectRadius: 0.1, fill: { color: i === 3 ? NAVY : WHITE }, line: { color: i === 3 ? NAVY : LINE, width: 0.75 }, shadow: sh() });
    circleNum(s, i + 1, x + 0.3, y + 0.3, 0.55, i === 3 ? AMBER : TEAL, i === 3 ? NAVY : WHITE);
    txt(s, t, { x: x + 0.3, y: y + 1.05, w: sw - 0.5, h: 0.55, fontSize: 24, bold: true, color: i === 3 ? WHITE : NAVY });
    txt(s, who, { x: x + 0.3, y: y + 1.65, w: sw - 0.5, h: 0.4, fontSize: 13, bold: true, color: i === 3 ? AMBER : TEAL });
    txt(s, what, { x: x + 0.3, y: y + 2.1, w: sw - 0.5, h: 1.0, fontSize: 15, color: i === 3 ? WHITE : NAVY });
    if (i < 3) s.addShape(pres.shapes.ISOSCELES_TRIANGLE, { x: x + sw + 0.0, y: y + 1.55, w: 0.34, h: 0.2, fill: { color: AMBER }, line: { color: AMBER }, rotate: 90 });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX, y: 5.65, w: CW, h: 0.75, rectRadius: 0.08, fill: { color: TEAL_T }, line: { color: TEAL_T } });
  txt(s, [
    { text: "Complementa a agenda ou o ERP da escola. ", options: { bold: true, color: TEAL } },
    { text: "Fora do escopo: financeiro, matrícula, chat.", options: { color: NAVY } },
  ], { x: MX + 0.3, y: 5.65, w: CW - 0.6, h: 0.75, fontSize: 15, valign: "middle" });
  s.addNotes("Solução (30 s). O e-DUC é a plataforma de gestão do desenvolvimento do aluno, em quatro passos. Registrar: a professora registra durante a aula, em três toques. Preservar: os registros formam a linha do tempo do aluno, que atravessa os anos e as professoras. Interpretar: no fechamento, a síntese sai dos registros, vira devolutiva para a família e vira o dossiê para quem recebe o aluno. Agir: a diretora passa a ter um indicador pedagógico. Não competimos com agenda nem ERP: somos complemento. Agora vamos ao protótipo.");
}

// 5 · Demo: Registrar -----------------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "DEMONSTRAÇÃO · REGISTRAR", "Registrar leva 3 toques, para caber numa pausa da aula");
  tag(s, "DEMONSTRAÇÃO AO VIVO", W - MX - 2.6, 0.28, "demo", 2.6);
  const ph = 4.1, y = 1.85;
  const caps = ["1. Escolhe a dimensão", "2. Toca o marcador", "3. Salvo, com o tempo medido"];
  const files = ["m02_registrar.png", "m02b_marcador.png", "m02c_confirmacao.png"];
  let x = MX + 0.3;
  files.forEach((f, i) => { const w = phone(s, f, x, y, ph, caps[i]); x += w + 0.75; });
  // painel de valor
  const px = 8.75, pw = W - MX - px;
  card(s, px, 1.85, pw, 4.65);
  txt(s, "VALOR", { x: px + 0.3, y: 2.1, w: pw - 0.6, h: 0.3, fontSize: 13, bold: true, color: TEAL, charSpacing: 1 });
  txt(s, "Objetivo: registrar na aula, em vez de até 5 h por semana fora da sala.", { x: px + 0.3, y: 2.45, w: pw - 0.6, h: 1.25, fontSize: 17, bold: true });
  txt(s, "Registro em lote: a turma toda em um toque, mais as exceções.", { x: px + 0.3, y: 3.75, w: pw - 0.6, h: 0.9, fontSize: 15 });
  tag(s, "HIPÓTESE H1 · CRÍTICA", px + 0.3, 4.85, "hip", 2.4);
  txt(s, "Em teste: a professora consegue registrar em até 15 s, sem ajuda?", { x: px + 0.3, y: 5.25, w: pw - 0.6, h: 0.9, fontSize: 14, color: GRAY });
  foot(s, "Telas reais do protótipo navegável (dados fictícios). O tempo exibido na confirmação é o da sessão de captura, não um resultado de teste.");
  s.addNotes("DEMONSTRAÇÃO AO VIVO (cerca de 2 min 30 s, cobrindo os slides 5 a 7). Abrir e-DUC_prototipo.html em tela cheia; antes, clicar em Restaurar dados. Roteiro: Minha turma (8 alunos sem registro) → + ao lado do Lucas → Aprendizagem → avanço: 3 toques, sem digitar → mostrar Registro em lote. Frase-chave: é aqui que mora a hipótese crítica: se a professora não registrar na aula, nada do resto gera valor. O tempo na tela de confirmação é o desta captura, não um resultado de teste. Se a demo falhar, usar estes três slides como apoio.");
}

// 6 · Demo: Preservar e Interpretar ---------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "DEMONSTRAÇÃO · PRESERVAR E INTERPRETAR", "A trajetória acompanha o aluno e chega a quem o recebe");
  tag(s, "DEMONSTRAÇÃO AO VIVO", W - MX - 2.6, 0.28, "demo", 2.6);
  const ph = 4.1, y = 1.85;
  const caps = ["Linha do tempo: 3 anos, 3 professoras", "Síntese do período a partir dos registros, editável", "Dossiê de passagem para a professora de 2027"];
  const files = ["m04_aluno.png", "m05_fechamento.png", "m07_dossie.png"];
  let x = MX + 0.3;
  files.forEach((f, i) => { const w = phone(s, f, x, y, ph, caps[i], 0.75); x += w + 0.75; });
  const px = 8.75, pw = W - MX - px;
  card(s, px, 1.85, pw, 4.65);
  txt(s, "VALOR", { x: px + 0.3, y: 2.1, w: pw - 0.6, h: 0.3, fontSize: 13, bold: true, color: TEAL, charSpacing: 1 });
  txt(s, "No lugar da “conversa de corredor”: o que funciona, atenções e pendências, por escrito.", { x: px + 0.3, y: 2.45, w: pw - 0.6, h: 1.5, fontSize: 17, bold: true });
  txt(s, "No fechamento, a síntese vira devolutiva para a família.", { x: px + 0.3, y: 3.95, w: pw - 0.6, h: 0.8, fontSize: 15 });
  tag(s, "HIPÓTESES H2 E H3", px + 0.3, 4.85, "hip", 2.1);
  txt(s, "Em teste: o dossiê é útil na troca de turma? A síntese poupa tempo?", { x: px + 0.3, y: 5.25, w: pw - 0.6, h: 0.9, fontSize: 14, color: GRAY });
  foot(s, "Telas reais do protótipo (dados fictícios). Síntese, devolutiva e dossiê: textos escritos de antemão para os alunos principais (como o Lucas) e montados por regras para os demais; sem IA. Sempre pedem revisão da professora.");
  s.addNotes("Continuação da demo. Linha do tempo do Lucas: três anos, três professoras, a alergia a amendoim na ficha de atenções. Fechamento: a síntese aparece como baseada em 10 registros, a professora edita e gera a devolutiva para a família. Passagem: Minha turma de 2027 → dossiê do Theo, com diabetes tipo 1: a professora sabe antes do primeiro dia. Esta é a dor principal e o nosso diferencial. Honestidade: no protótipo, a síntese do Lucas foi escrita de antemão a partir dos registros dele (para os demais alunos, o texto é montado por regras); não há IA.");
}

// 7 · Demo: Agir (gestão + LGPD) ------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "DEMONSTRAÇÃO · AGIR", "A diretora ganha um indicador pedagógico, com privacidade por padrão");
  tag(s, "DEMONSTRAÇÃO AO VIVO", W - MX - 2.6, 0.28, "demo", 2.6);
  const dw = 5.85, y = 1.9;
  const h1 = desk(s, "d01_gestao.png", MX + 0.04, y, dw, "Painel da gestão");
  desk(s, "d03_gestao_aluno.png", MX + dw + 0.45, y, dw, "Visão da gestão de um aluno, com dado de saúde oculto");
  txt(s, [
    { text: "Painel da gestão: ", options: { bold: true } },
    { text: "adoção dos registros por turma, alunos com sinais de atenção e fechamentos pendentes." },
  ], { x: MX, y: y + h1 + 0.25, w: dw, h: 0.75, fontSize: 15 });
  txt(s, [
    { text: "Dado de saúde oculto por padrão: ", options: { bold: true } },
    { text: "mostrar exige um clique, e o acesso fica registrado." },
  ], { x: MX + dw + 0.45, y: y + h1 + 0.25, w: dw, h: 0.75, fontSize: 15 });
  tag(s, "HIPÓTESE H4", MX, 6.45, "hip", 1.5);
  txt(s, "Em teste: a gestão vê valor suficiente para pagar? Telas com dados fictícios.", { x: MX + 1.65, y: 6.45, w: 8, h: 0.3, fontSize: 12, color: GRAY, valign: "middle" });
  s.addNotes("Fim da demo. Trocar para o perfil Gestão: adoção de 83% das professoras na semana (dado fictício), com 1º B e 6º A sem registros; sinais de atenção; fechamentos pendentes. Clicar no 4º B → Lucas: o dado de saúde fica oculto e, ao mostrar, o acesso é registrado na tela de Privacidade e LGPD. Isso responde ao feedback do P02 sobre dados de crianças. Voltar ao deck.");
}

// 8 · Funcionalidades x dor x valor -----------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "FUNCIONALIDADES-CHAVE", "Cada funcionalidade responde a uma dor do P01 ou a um feedback");
  const rows = [
    ["Registrar", "Registro rápido (3 toques) e em lote", "Até 5 h/semana registrando fora da sala", "Registro feito na aula"],
    ["Preservar", "Linha do tempo plurianual e ficha de atenções", "“Conversa de corredor” (2 de 2 professoras); ficha de saúde em pasta", "Histórico que não depende da memória"],
    ["Interpretar", "Síntese, devolutiva e dossiê de passagem", "Comunicação reativa e genérica (6 de 6 responsáveis)", "Síntese como ponto de partida; família informada"],
    ["Agir", "Painel da gestão", "“Não tem nada formal” (diretora)", "Indicador pedagógico para decidir"],
    ["Transversal", "Perfis de acesso, dado sensível oculto, registro de acessos", "Risco de LGPD (feedback do P02)", "Dados de crianças protegidos"],
  ];
  const data = [[hcell("Passo", { align: "left" }), hcell("Funcionalidade", { align: "left" }), hcell("Dor que responde", { align: "left" }), hcell("Valor entregue", { align: "left" })]];
  rows.forEach((r, i) => data.push([
    lcell(r[0], { color: i === 4 ? GRAY : TEAL, fontSize: 15 }),
    { text: r[1], options: { fontSize: 14, color: NAVY, valign: "middle" } },
    { text: r[2], options: { fontSize: 14, color: NAVY, valign: "middle" } },
    { text: r[3], options: { fontSize: 14, color: NAVY, bold: true, valign: "middle", fill: { color: TEAL_T } } },
  ]));
  s.addTable(data, Object.assign({}, TB, { x: MX, y: 1.85, w: CW, colW: [1.7, 3.5, 3.9, 3.03], rowH: [0.5, 0.78, 0.86, 0.78, 0.7, 0.78], fill: { color: WHITE } }));
  foot(s, "Dores: evidência das entrevistas do P01 (9 pessoas). Valor entregue: proposta de valor do P02, ainda em teste com o protótipo (H1 a H4).");
  s.addNotes("Funcionalidades (15 s, pode ser pulado na versão de 7 min). Este quadro amarra o que mostramos às dores do P01. Nada no protótipo está aí só porque era fácil de fazer: cada funcionalidade responde a uma dor ouvida ou a um feedback do professor, como o da LGPD.");
}

// 9 · Mercado --------------------------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "MERCADO E PÚBLICO-ALVO", "Recorte de ~13 mil escolas; a meta do Ano 3 é menos de 0,5% delas");
  // círculos concêntricos
  const cx = MX + 2.55, cy = 4.15;
  [[2.3, "D7E0EA"], [1.55, "9FD3D2"], [0.62, AMBER]].forEach(([r, c]) => s.addShape(pres.shapes.OVAL, { x: cx - r, y: cy - r + (2.3 - r), w: 2 * r, h: 2 * r, fill: { color: c }, line: { color: WHITE, width: 1.5 } }));
  txt(s, "TAM", { x: cx - 0.6, y: cy - 2.1, w: 1.2, h: 0.4, fontSize: 18, bold: true, color: NAVY, align: "center" });
  txt(s, "SAM", { x: cx - 0.6, y: cy - 0.6, w: 1.2, h: 0.4, fontSize: 18, bold: true, color: NAVY, align: "center" });
  txt(s, "SOM", { x: cx - 0.6, y: cy + 1.48, w: 1.2, h: 0.4, fontSize: 16, bold: true, color: NAVY, align: "center" });
  const rx = 6.1, rw = W - MX - rx;
  const items = [
    ["TAM", "24,7 mil escolas privadas com ensino fundamental", "≈ R$ 137 mi/ano", "4,77 mi de matrículas × R$ 2,40 × 12", "Dado oficial (INEP 2025)", "evid"],
    ["SAM", "≈ 13 mil escolas de 100 a 800 alunos", "≈ R$ 93 mi/ano", "12.950 escolas × R$ 600 × 12", "ESTIMATIVA do grupo", "est"],
    ["SOM", "59 escolas no fim do Ano 3 (P03)", "0,46% do SAM", "≈ 14,8 mil alunos (59 × 250)", "Meta do P03", "hip"],
  ];
  items.forEach(([k, a, big, conta, src, kind], i) => {
    const y = 1.85 + i * 1.55;
    card(s, rx, y, rw, 1.4);
    txt(s, a, { x: rx + 0.3, y: y + 0.18, w: 3.55, h: 0.75, fontSize: 16, bold: true });
    txt(s, conta, { x: rx + 0.3, y: y + 0.92, w: 3.6, h: 0.35, fontSize: 12.5, color: GRAY });
    txt(s, big, { x: rx + 3.85, y: y + 0.18, w: rw - 4.05, h: 0.55, fontSize: 22, bold: true, color: TEAL, align: "right" });
    tag(s, src.toUpperCase(), rx + rw - 0.2 - 2.45, y + 0.88, kind, 2.45);
  });
  foot(s, "Fontes: INEP, Censo Escolar 2025 — Notas Estatísticas (escolas e matrículas); Lumni Educação, porte das escolas privadas com microdados do Censo 2025. Não há dado oficial por porte: o SAM é estimativa do grupo. Contas no apêndice.");
  s.addNotes("Mercado (30 s). Usamos a conta mais prudente. TAM: 24,7 mil escolas privadas têm ensino fundamental (INEP 2025); pelas 4,77 milhões de matrículas a R$ 2,40 por aluno, são cerca de R$ 137 milhões por ano. SAM: nosso recorte de 100 a 800 alunos dá cerca de 13 mil escolas; é estimativa nossa, porque não existe dado oficial por porte, e o apêndice mostra a conta. SOM: a meta do P03 é 59 escolas no Ano 3, menos de meio por cento do recorte. Não precisamos de uma fatia grande do mercado para a tese funcionar.");
}

// 10 · Concorrência ----------------------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "DIFERENCIAIS E ALTERNATIVAS", "O espaço livre não é o registro em si: é a continuidade entre os anos");
  const cols = ["Comunicação com a família", "Gestão e financeiro", "Registro por aluno", "Trajetória de vários anos", "Dossiê de passagem"];
  const rows = [
    ["Agenda Edu", "Sim", "Parcial", "Parcial", "Parcial", "Não enc."],
    ["ClassApp / Meu Arco", "Sim", "Parcial", "Parcial", "Não enc.", "Não enc."],
    ["Proesc (ERP)", "Parcial", "Sim", "Sim", "Parcial", "Não enc."],
    ["Skolar (agenda com IA)", "Sim", "Não enc.", "Sim", "Parcial", "Não enc."],
    ["Caderno, planilha, WhatsApp", "Parcial", "Parcial", "Parcial", "Não", "Parcial"],
  ];
  const data = [[hcell("", { align: "left" })].concat(cols.map((c) => hcell(c)))];
  rows.forEach((r) => data.push([lcell(r[0])].concat(r.slice(1).map((v) => mcell(v)))));
  data.push([lcell("e-DUC (protótipo)", { color: WHITE, fill: { color: TEAL } }), mcell("Fora do escopo"), mcell("Fora do escopo"), mcell("Sim"), mcell("Sim"), mcell("Sim")]);
  s.addTable(data, Object.assign({}, TB, { x: MX, y: 1.8, w: CW, colW: [3.1, 1.8, 1.8, 1.8, 1.8, 1.83], rowH: [0.58, 0.42, 0.42, 0.42, 0.42, 0.42, 0.46] }));
  // posicionamento
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX, y: 5.15, w: CW, h: 1.05, rectRadius: 0.08, fill: { color: NAVY }, line: { color: NAVY } });
  txt(s, "Agendas e ERPs guardam o registro de cada ano. O e-DUC transforma esses registros na trajetória do aluno e a entrega a quem o recebe no ano seguinte.", { x: MX + 0.35, y: 5.15, w: CW - 0.7, h: 1.05, fontSize: 17, bold: true, color: WHITE, valign: "middle" });
  foot(s, "Já existe no mercado: registro por aluno (Proesc, ClipEscola, Sineta) e relatórios com IA (Skolar). “Não enc.” = não encontrado em fonte pública, o que não prova que não exista. Dados de fornecedores são autodeclarados; levantamento em 06/12/2026. Matriz com 15 alternativas no apêndice.", 6.3);
  s.addNotes("Concorrência (45 s). Pesquisamos 15 alternativas; aqui estão as 4 que melhor representam o mercado, mais o substituto real. Sendo honestos: comunicação e financeiro já estão resolvidos e baratos, e nem entramos nisso. Registro por aluno também existe: o Proesc tem relatório descritivo e ficha de habilidades, e o Skolar transforma relato falado em diário com IA. O que não encontramos em nenhuma delas é a trajetória de vários anos, juntando professoras diferentes, e o dossiê entregue a quem recebe a turma. Por isso o posicionamento: agendas e ERPs guardam o registro de cada ano; o e-DUC transforma esses registros na trajetória do aluno e a entrega a quem o recebe no ano seguinte. É um diferencial estreito, e precisa ser confirmado em demonstração dos concorrentes e no teste H2.");
}

// 11 · Modelo de negócio ------------------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "MODELO DE NEGÓCIO", "R$ 2,40 por aluno/mês: acima das alternativas, e é isso que vamos validar");
  card(s, MX, 1.85, 4.6, 4.6);
  txt(s, "R$ 2,40", { x: MX + 0.35, y: 2.05, w: 4, h: 0.95, fontSize: 54, bold: true, color: TEAL });
  txt(s, "por aluno/mês (preço de referência)", { x: MX + 0.35, y: 2.98, w: 4, h: 0.4, fontSize: 15, bold: true });
  txt(s, "≈ R$ 600/mês para uma escola de ~250 alunos", { x: MX + 0.35, y: 3.4, w: 4, h: 0.4, fontSize: 14, color: GRAY });
  const rolesY = 4.05;
  [["Paga", "a escola (decisora: hipótese)"], ["Usa", "a professora regente"], ["Recebe", "a família, sem pagar"]].forEach(([k, v], i) => {
    txt(s, [{ text: k + ": ", options: { bold: true, color: TEAL } }, { text: v }], { x: MX + 0.35, y: rolesY + i * 0.5, w: 4.0, h: 0.45, fontSize: 14 });
  });
  txt(s, "Futuro: implantação e migração; módulos premium.", { x: MX + 0.35, y: 5.65, w: 4.0, h: 0.6, fontSize: 13, color: GRAY });
  // gráfico
  const cats = ["ClipEscola (promoção)", "Sculi", "SIS Educação", "Sineta", "e-DUC (P03)"];
  s.addChart(pres.charts.BAR, [
    { name: "Alternativas", labels: cats, values: [250, 300, 343, 419, 0] },
    { name: "e-DUC", labels: cats, values: [0, 0, 0, 0, 600] },
  ], {
    x: MX + 4.9, y: 1.85, w: CW - 4.9, h: 3.7, barDir: "bar", barGrouping: "stacked", barGapWidthPct: 55,
    chartColors: ["7C8596", TEAL], showLegend: false,
    showTitle: true, title: "Custo mensal estimado para uma escola de 250 alunos", titleFontSize: 14, titleColor: NAVY, titleFontFace: FONT,
    showValue: true, dataLabelPosition: "inEnd", dataLabelColor: WHITE, dataLabelFontSize: 13, dataLabelFontBold: true, dataLabelFontFace: FONT,
    dataLabelFormatCode: '"R$ "#,##0;;',
    catAxisLabelColor: NAVY, catAxisLabelFontSize: 13, catAxisLabelFontFace: FONT,
    valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" }, valAxisMaxVal: 650, valAxisMinVal: 0,
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX + 4.9, y: 5.65, w: CW - 4.9, h: 0.8, rectRadius: 0.08, fill: { color: AMBER_T }, line: { color: AMBER, width: 1 } });
  txt(s, "1,4 a 2,4× as alternativas com preço público. Validar com 5 a 10 decisoras (H5) antes de fixar o preço.",{ x: MX + 5.15, y: 5.65, w: CW - 5.4, h: 0.8, fontSize: 15, bold: true, color: AMBER_D, valign: "middle" });
  foot(s, "Preços públicos conferidos nos sites dos fornecedores em 06/12/2026; conta do grupo para 250 alunos (ClipEscola: promoção dos 12 primeiros meses; Sineta: sem desconto do plano anual; SIS: plano anual). Decisão do grupo sobre o preço: 06/12/2026.", 6.55);
  s.addNotes("Modelo de negócio (30 s). Cobramos SaaS por aluno: o preço de referência é R$ 2,40 por aluno por mês, cerca de R$ 600 para uma escola de 250 alunos. Quem paga é a escola; quem usa é a professora; a família recebe sem pagar. Somos transparentes: isso é 1,4 a 2,4 vezes o que custam as alternativas com preço público, e seríamos um custo a mais, não uma troca. A aposta é que a trajetória e o dossiê, que ninguém entrega, justificam o valor. É exatamente isso que vamos testar com as decisoras na hipótese H5; se não se sustentar, o preço cai e o P03 é refeito.");
}

// 12 · Viabilidade -------------------------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "VIABILIDADE · P03 CONSERVADOR", "No cenário conservador, o EBITDA fica positivo no Ano 3, sem captação externa");
  s.addChart(pres.charts.BAR, [
    { name: "Receita", labels: ["Ano 1", "Ano 2", "Ano 3"], values: [39, 131, 266] },
    { name: "EBITDA", labels: ["Ano 1", "Ano 2", "Ano 3"], values: [-27, -12, 15] },
  ], {
    x: MX, y: 1.8, w: 6.4, h: 4.75, barDir: "col", barGrouping: "clustered", barGapWidthPct: 70,
    chartColors: [TEAL, AMBER], showLegend: true, legendPos: "b", legendFontSize: 13, legendFontFace: FONT, legendColor: NAVY,
    showTitle: true, title: "Receita e EBITDA por ano (R$ mil)", titleFontSize: 14, titleColor: NAVY, titleFontFace: FONT,
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: NAVY, dataLabelFontSize: 13, dataLabelFontBold: true, dataLabelFontFace: FONT,
    dataLabelFormatCode: '"R$ "#,##0" mil";"−R$ "#,##0" mil"',
    catAxisLabelColor: NAVY, catAxisLabelFontSize: 13, catAxisLabelFontFace: FONT, catAxisLineShow: true,
    valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" }, valAxisMinVal: -60, valAxisMaxVal: 300,
  });
  const kx = MX + 6.7, kw = (CW - 6.7 - 0.25) / 2, kh = 1.35;
  const kpis = [
    ["Escolas ativas", "11 · 31 · 59"],
    ["Ticket por escola/mês", "R$ 600 · 700 · 750"],
    ["Churn mensal", "2% · 1,5% · 1,5%"],
    ["Caixa", "sempre positivo"],
  ];
  kpis.forEach(([k, v], i) => {
    const x = kx + (i % 2) * (kw + 0.25), y = 1.85 + Math.floor(i / 2) * (kh + 0.22);
    card(s, x, y, kw, kh);
    txt(s, k, { x: x + 0.22, y: y + 0.17, w: kw - 0.35, h: 0.32, fontSize: 13, color: GRAY, bold: true });
    txt(s, v, { x: x + 0.22, y: y + 0.55, w: kw - 0.35, h: 0.6, fontSize: 19, bold: true, color: i === 3 ? TEAL : NAVY });
  });
  const iy = 1.85 + 2 * (kh + 0.22);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: kx, y: iy, w: CW - 6.7, h: 1.55, rectRadius: 0.08, fill: { color: NAVY }, line: { color: NAVY } });
  txt(s, [
    { text: "Investimento inicial de R$ 21 mil", options: { bold: true, breakLine: true } },
    { text: "R$ 75 mil dos sócios · sem captação externa", options: { breakLine: true } },
    { text: "Valores por ano: Ano 1 · Ano 2 · Ano 3", options: { color: "AEB6C6", fontSize: 12 } },
  ], { x: kx + 0.3, y: iy, w: CW - 7.3, h: 1.55, fontSize: 16, color: WHITE, valign: "middle", paraSpaceAfter: 4 });
  foot(s, "Fonte: P03 — projeção financeira, versão conservadora (22/11/2026). A versão agressiva anterior foi descartada. Premissas completas no apêndice.");
  s.addNotes("Viabilidade (35 s). Estes são os números do P03, versão conservadora. Receita de R$ 39 mil, 131 mil e 266 mil nos três anos; 11, 31 e 59 escolas ativas; EBITDA de menos 27 mil, menos 12 mil e mais 15 mil no Ano 3. O caixa fica sempre positivo, com investimento inicial de R$ 21 mil e R$ 75 mil dos próprios sócios, sem captação externa. Ticket de R$ 600, 700 e 750 por escola e churn de 2%, 1,5% e 1,5% ao mês. Descartamos a versão agressiva do começo do projeto. A premissa que mais mexe aqui é o ticket, e por isso ele é a hipótese H5.");
}

// 13 · Validação: o que já aprendemos -----------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "VALIDAÇÕES E APRENDIZADOS", "As entrevistas e os feedbacks já mudaram o projeto três vezes");
  tag(s, "P01 · 9 ENTREVISTAS + FEEDBACK", MX, 1.8, "evid", 3.2);
  const vir = [
    ["Depois das entrevistas, os pais deixaram de ser clientes", "Modelo B2B: a escola paga"],
    ["Quatro dores mapeadas; feedback: priorizar uma", "Foco na perda do histórico na troca de turma"],
    ["EduTrack: comunicação, desenvolvimento e administrativo", "e-DUC: gestão do desenvolvimento do aluno"],
  ];
  vir.forEach(([a, b], i) => {
    const y = 2.3 + i * 1.33;
    card(s, MX, y, 6.0, 1.15);
    circleNum(s, i + 1, MX + 0.25, y + 0.3, 0.55, TEAL, WHITE);
    txt(s, a, { x: MX + 1.05, y: y + 0.14, w: 4.8, h: 0.4, fontSize: 13, color: GRAY });
    txt(s, b, { x: MX + 1.05, y: y + 0.52, w: 4.8, h: 0.5, fontSize: 17, bold: true });
  });
  const rx = MX + 6.4, rw = CW - 6.4;
  tag(s, "FEEDBACK DO PROFESSOR → RESPOSTA", rx, 1.8, "demo", 3.5);
  const fb = [
    ["Concorrentes com nome", "4 nomes + substituto informal; 15 no apêndice"],
    ["LGPD e dados de crianças", "Risco declarado e privacidade no protótipo"],
    ["Amostra pequena", "Testes H1–H5 e 5 a 10 decisoras"],
    ["Texto demais, numeração", "Títulos-mensagem, apêndice, numeração"],
  ];
  card(s, rx, 2.3, rw, 3.81);
  fb.forEach(([a, b], i) => {
    const y = 2.45 + i * 0.9;
    txt(s, a, { x: rx + 0.3, y, w: rw - 0.6, h: 0.35, fontSize: 14, color: GRAY });
    txt(s, "→ " + b, { x: rx + 0.3, y: y + 0.35, w: rw - 0.6, h: 0.4, fontSize: 16, bold: true, color: TEAL });
  });
  foot(s, "Validação do protótipo com professoras e decisoras: plano, critérios e resultados no próximo slide. Histórico completo das mudanças no apêndice.");
  s.addNotes("Validações (30 s). O que já é evidência: as 9 entrevistas do P01 e os feedbacks do professor mudaram o projeto três vezes. Depois das entrevistas, os pais deixaram de ser clientes e viramos B2B: quem paga é a escola. Das quatro dores mapeadas, e seguindo o feedback de priorizar uma, ficamos com a que o mercado não resolve, a perda do histórico na troca de turma. E o EduTrack, que juntava comunicação, desenvolvimento e administrativo, virou e-DUC. Também respondemos a cada feedback do professor: concorrentes com nome, LGPD como risco, slides enxutos com apêndice e numeração. A amostra continua pequena; por isso o próximo slide é o plano de testes.");
}

// 14 · Plano de testes + A PREENCHER --------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "VALIDAÇÃO DO PROTÓTIPO", "Cada hipótese tem teste, público e critério de sucesso definidos antes");
  const rows = [
    ["H1 · crítica", "A professora registra na aula?", "Professoras", "Mediana ≤ 15 s; ≥ 80% sem ajuda"],
    ["H2", "O dossiê ajuda na troca de turma?", "Professoras", "Lembram ≥ 2 de 3 pontos-chave, com a saúde"],
    ["H3", "A síntese poupa tempo no fechamento?", "Professoras", "≥ 80% usam como base; ≤ 5 min por aluno"],
    ["H4", "A gestão vê valor e decide?", "Diretoras", "≥ 60% citam decisão concreta sem sugestão"],
    ["H5", "R$ 2,40 por aluno é aceitável?", "Diretoras", "Aceitável para ≥ 60%; ≥ 1 compromisso forte"],
  ];
  const data = [[hcell("Hipótese", { align: "left" }), hcell("Pergunta", { align: "left" }), hcell("Com quem", { align: "left" }), hcell("Sucesso se…", { align: "left" })]];
  rows.forEach((r, i) => data.push([
    lcell(r[0], { color: i === 0 ? RED_D : NAVY, fontSize: 14 }),
    { text: r[1], options: { fontSize: 14, color: NAVY, valign: "middle" } },
    { text: r[2], options: { fontSize: 14, color: NAVY, valign: "middle" } },
    { text: r[3], options: { fontSize: 14, color: NAVY, valign: "middle" } },
  ]));
  s.addTable(data, Object.assign({}, TB, { x: MX, y: 1.8, w: 8.25, colW: [1.35, 2.85, 1.3, 2.75], rowH: [0.45, 0.68, 0.68, 0.68, 0.68, 0.68], fill: { color: WHITE } }));
  txt(s, "Meta: 5 professoras e 5 a 10 decisoras. Limite: o teste mostra se a professora consegue registrar rápido; o uso ao longo de semanas, só um piloto mostra.", { x: MX, y: 5.75, w: 8.25, h: 0.75, fontSize: 12.5, color: GRAY });
  // quadro a preencher
  const bx = MX + 8.6, bw = CW - 8.6;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: 1.8, w: bw, h: 4.7, rectRadius: 0.08, fill: { color: "FFF9F9" }, line: { color: RED, width: 2, dashType: "dash" } });
  tag(s, "A PREENCHER APÓS OS TESTES", bx + 0.2, 1.62, "fill", bw - 0.4);
  const fields = ["Participantes: __ professoras · __ decisoras", "H1: ________", "H2: ________", "H3: ________", "H4: ________", "H5: ________", "O que mudou no protótipo: ________"];
  txt(s, fields.map((f, i) => ({ text: f, options: { breakLine: i < fields.length - 1 } })), { x: bx + 0.3, y: 2.15, w: bw - 0.6, h: 3.4, fontSize: 14, color: RED_D, paraSpaceAfter: 8 });
  txt(s, "Resultados em “x de n”. Nenhum resultado foi preenchido antes das sessões reais.", { x: bx + 0.3, y: 5.55, w: bw - 0.6, h: 0.8, fontSize: 12, italic: true, color: GRAY });
  s.addNotes("Plano de testes (35 s). Para cada hipótese definimos, antes do teste, o que vamos medir, com quem e o que conta como sucesso. H1 é a crítica: a professora registra em até 15 segundos, sem ajuda? H2: depois de ler o dossiê, ela lembra os pontos-chave, incluindo a saúde? H3: a síntese serve de base para o fechamento? H4 e H5 são com diretoras: elas citam uma decisão concreta, e o preço de R$ 2,40 cai na faixa aceitável? O quadro à direita fica em branco até termos sessões reais; não vamos apresentar opinião de IA nem ensaio do grupo como validação. [Quando houver resultados: substituir pelo resultado real de cada hipótese, em x de n.]");
}

// 15 · Riscos -----------------------------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "RISCOS E MITIGAÇÃO", "Adoção, LGPD e preço são os maiores riscos; cada um tem teste ou defesa");
  const risks = [
    ["Professora não registrar na aula", "Hipótese crítica", "Registro em 3 toques; teste H1; depois, piloto em sala", RED],
    ["LGPD e dados de crianças", "Regulatório", "Privacidade no desenho do produto; análise jurídica antes do piloto", RED],
    ["Amostra pequena; decisora é hipótese", "Evidência", "Ouvir 5 a 10 decisoras (H4); mapear quem decide", AMBER],
    ["Preço acima das alternativas", "Comercial", "Validar R$ 2,40 (H5); plano de entrada se falhar", RED],
    ["Cópia por um concorrente grande", "Competitivo", "Foco na passagem de turma, base acumulada e integração", AMBER],
  ];
  risks.forEach(([r, cat, m, c], i) => {
    const y = 1.8 + i * 0.95;
    card(s, MX, y, CW, 0.82);
    s.addShape(pres.shapes.OVAL, { x: MX + 0.25, y: y + 0.26, w: 0.3, h: 0.3, fill: { color: c }, line: { color: c } });
    txt(s, r, { x: MX + 0.75, y: y + 0.1, w: 4.4, h: 0.4, fontSize: 16, bold: true });
    txt(s, cat, { x: MX + 0.75, y: y + 0.47, w: 4.4, h: 0.3, fontSize: 12, color: GRAY });
    txt(s, m, { x: MX + 5.3, y, w: CW - 5.6, h: 0.82, fontSize: 14.5, color: NAVY, valign: "middle" });
  });
  txt(s, [
    { text: "●  ", options: { color: RED } }, { text: "impacto alto, ainda não testado      " },
    { text: "●  ", options: { color: AMBER } }, { text: "impacto médio ou mitigação já desenhada" },
  ], { x: MX, y: 6.62, w: CW, h: 0.3, fontSize: 11, color: GRAY });
  s.addNotes("Riscos (30 s). O maior risco é a adoção: se a professora não registrar na aula, o produto não gera valor; por isso H1 é o primeiro teste e depois vem um piloto em sala. Segundo, LGPD: concentramos dados de crianças, inclusive de saúde; o protótipo já mostra perfis de acesso (simulados, sem login), dado sensível oculto e registro de acessos, e vamos buscar análise jurídica antes de qualquer piloto. Terceiro, a amostra é pequena e a decisora ainda é hipótese. Quarto, o preço: está acima das alternativas, é a premissa que mais pesa no P03 e ainda não foi testado. Quinto, cópia: nenhuma funcionalidade isolada é barreira; nossa defesa é foco, base acumulada ao longo dos anos, método pedagógico e integração com o sistema que a escola já tem.");
}

// 16 · Próximos passos ---------------------------------------------------------
{
  const s = newSlide("Conteudo", "Pitch");
  head(s, "PRÓXIMOS PASSOS", "Até a entrega final: testar, ouvir decisoras e consolidar o TCC");
  const steps = [
    ["Testar o protótipo", "H1 a H3 com professoras, incluindo 3 novas"],
    ["Ouvir 5 a 10 decisoras", "Valor, quem decide e preço (H4, H5)"],
    ["Ajustar", "Protótipo e, se o preço mudar, o P03"],
    ["Entrega final do TCC", "Business Deck, Business Plan, Pitch Investor e Vídeo Pitch (até 5 min)"],
  ];
  const y0 = 2.45, sw = CW / 4;
  s.addShape(pres.shapes.LINE, { x: MX + sw / 2, y: y0, w: CW - sw, h: 0, line: { color: TEAL, width: 3 } });
  steps.forEach(([t, d], i) => {
    const cx = MX + sw * i + sw / 2;
    circleNum(s, i + 1, cx - 0.35, y0 - 0.35, 0.7, i === 3 ? AMBER : TEAL, i === 3 ? NAVY : WHITE);
    card(s, cx - sw / 2 + 0.12, y0 + 0.65, sw - 0.24, 2.1);
    txt(s, t, { x: cx - sw / 2 + 0.35, y: y0 + 0.85, w: sw - 0.7, h: 0.75, fontSize: 18, bold: true, color: i === 3 ? NAVY : TEAL });
    txt(s, d, { x: cx - sw / 2 + 0.35, y: y0 + 1.6, w: sw - 0.7, h: 1.4, fontSize: 15 });
  });
  txt(s, "Cada resultado entra no deck como “x de n”, inclusive os negativos.", { x: MX, y: 5.5, w: CW, h: 0.35, fontSize: 14, italic: true, color: GRAY });
  s.addNotes("Próximos passos (20 s). Até a entrega final: rodar os testes com professoras, ouvir de 5 a 10 decisoras sobre valor, quem decide e preço, ajustar o protótipo e, se o preço mudar, refazer o P03. Com isso consolidamos os quatro materiais do TCC: Business Deck, Business Plan, Pitch Investor e o vídeo de até 5 minutos.");
}

// 17 · Acesso ao protótipo -------------------------------------------------------
{
  const s = newSlide("Escuro", "Pitch");
  head(s, "ACESSO AO PROTÓTIPO", "Experimente o e-DUC: a trajetória do aluno não recomeça do zero");
  const lx = MX, lw = 5.6;
  txt(s, [
    { text: "Arquivo: ", options: { bold: true, color: AMBER } },
    { text: "e-DUC_prototipo.html", options: { bold: true, breakLine: true } },
    { text: "Abre com duplo clique, sem internet nem instalação.", options: { breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 8 } },
    { text: "Melhor no computador, em tela cheia. O perfil Professora aparece numa moldura de celular; o roteiro de 3 min fica no painel ao lado.", options: { breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 8 } },
    { text: "Dados fictícios (Colégio Horizonte). Antes de apresentar, use “Restaurar dados”.", options: { color: "C9CFDB" } },
  ], { x: lx, y: 1.95, w: lw, h: 3.0, fontSize: 16, color: WHITE, paraSpaceAfter: 2 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx, y: 4.85, w: lw, h: 0.85, rectRadius: 0.08, fill: { color: "1E2D4F" }, line: { color: AMBER, width: 2, dashType: "dash" } });
  txt(s, [{ text: "Link: ", options: { bold: true, color: AMBER } }, { text: "[a preencher pelo grupo após publicar]", options: { color: WHITE } }], { x: lx + 0.3, y: 4.85, w: lw - 0.6, h: 0.85, fontSize: 16, valign: "middle" });
  const dw = CW - lw - 0.5;
  desk(s, "d06_prof_desktop.png", lx + lw + 0.5, 2.05, dw, "Protótipo no computador: perfil Professora com roteiro de demonstração");
  s.addNotes("Fechamento (15 s). O protótipo é um arquivo único, e-DUC_prototipo.html, que abre com duplo clique. [Grupo: colar aqui o link público depois de publicar.] Encerrar: todo ano a escola esquece o que sabia sobre o aluno; o e-DUC faz o registro caber na aula e entrega a trajetória a quem recebe o aluno. Obrigado, e ficamos abertos às perguntas.");
}

// =====================================================================
// APÊNDICE
// =====================================================================
pres.addSection({ title: "Apêndice" });

// 18 · Divisor ------------------------------------------------------------------
{
  const s = newSlide("Escuro", "Apêndice");
  head(s, "APÊNDICE", "Detalhes, contas e fontes");
  // [título, nº de slides] — a numeração é calculada a partir do slide atual
  const items = [["Matriz de concorrência completa", 1], ["Preços públicos das alternativas", 1], ["Por que agora: detalhes e ressalvas", 1], ["Mercado: contas de TAM, SAM e SOM", 1], ["Premissas do P03", 1], ["Matriz de hipóteses (H1 a H5)", 2], ["Business Model Canvas resumido", 1], ["Evolução do projeto desde o P01", 1], ["Fontes", 2]];
  let k = n + 1;
  const lines = items.map(([t, c]) => { const lab = c > 1 ? `${k}–${k + c - 1}` : `${k}`; k += c; return `${lab.padEnd(6, " ")} ${t}`; });
  txt(s, lines.map((t, i) => ({ text: t, options: { breakLine: i < lines.length - 1 } })), { x: MX, y: 2.0, w: 7, h: 4.6, fontSize: 17, color: WHITE, paraSpaceAfter: 6 });
  trajectory(s, 8.4, 4.0, 3.8, ["P01", "P02", "P03", "P04"], TEAL, AMBER, "C9CFDB");
  s.addNotes("Apêndice: material de consulta para perguntas da banca. Não é apresentado no tempo do pitch.");
}

// A · Matriz completa ------------------------------------------------------------
{
  const s = newSlide("Apendice", "Apêndice");
  head(s, "APÊNDICE · CONCORRÊNCIA", "Matriz completa: 15 alternativas e o e-DUC");
  const cols = ["Comunicação", "Gestão / financeiro", "Registro por aluno", "Trajetória plurianual", "Dossiê de passagem", "Indicadores p/ gestão"];
  const rows = [
    ["Agenda Edu (Bemobi)", "Sim", "Parcial", "Parcial", "Parcial", "—", "—"],
    ["ClassApp / Meu Arco", "Sim", "Parcial", "Parcial", "—", "—", "—"],
    ["ClipEscola", "Sim", "Parcial", "Sim", "Parcial", "—", "Parcial"],
    ["Skolar", "Sim", "—", "Sim", "Parcial", "—", "Parcial"],
    ["Sineta", "Sim", "Sim", "Sim", "Parcial", "—", "Parcial"],
    ["Sculi", "Sim", "—", "—", "—", "—", "—"],
    ["SIS Educação", "Parcial", "Parcial", "Sim", "Parcial", "—", "—"],
    ["Proesc", "Parcial", "Sim", "Sim", "Parcial", "—", "Parcial"],
    ["Layers", "Sim", "Parcial", "Parcial", "—", "—", "—"],
    ["Sponte (TOTVS)", "—", "Sim", "Sim", "Parcial", "—", "Parcial"],
    ["iScholar", "—", "Sim", "Sim", "—", "—", "Parcial"],
    ["Activesoft (Arco/isaac)", "Parcial", "Sim", "Sim", "—", "—", "—"],
    ["Escola em Movimento", "Sim", "Parcial", "Parcial", "—", "—", "—"],
    ["Geekie", "Parcial", "Não", "Não", "Parcial", "—", "Sim"],
    ["Caderno / planilha / WhatsApp", "Parcial", "Parcial", "Parcial", "Não", "Parcial", "Não"],
  ];
  const data = [[hcell("Alternativa", { align: "left", fontSize: 12 })].concat(cols.map((c) => hcell(c, { fontSize: 12 })))];
  rows.forEach((r) => data.push([lcell(r[0], { fontSize: 12 })].concat(r.slice(1).map((v) => mcell(v, 12)))));
  data.push([lcell("e-DUC (protótipo)", { color: WHITE, fill: { color: TEAL }, fontSize: 12 }), mcell("Fora do escopo", 12), mcell("Fora do escopo", 12), mcell("Sim", 12), mcell("Sim", 12), mcell("Sim", 12), mcell("Sim", 12)]);
  s.addTable(data, Object.assign({}, TB, { x: MX, y: 1.55, w: CW, colW: [3.0, 1.52, 1.52, 1.52, 1.52, 1.52, 1.53], rowH: [0.36].concat(Array(16).fill(0.285)), margin: [0.01, 0.06, 0.01, 0.06] }));
  foot(s, "“—” = não encontrado em fonte pública (não prova que não exista). Dados de fornecedores são autodeclarados; levantamento em 06/12/2026. Fonte: pitch/PESQUISA_MERCADO_CONCORRENCIA.md, seção 3.2.", 6.62);
  s.addNotes("Matriz completa. Pontos de atenção: o Proesc é o ERP com o pedagógico mais forte (relatório descritivo, ficha de habilidades, ocorrências por aluno); o Skolar é o mais próximo em registro rápido com IA; a Arco anunciou funções pedagógicas futuras no Meu Arco. A trajetória plurianual e o dossiê de passagem não foram encontrados em nenhuma alternativa, mas isso precisa ser confirmado em demonstração (Sineta grátis até 50 alunos, Skolar com 30 dias de teste).");
}

// A · Preços --------------------------------------------------------------------
{
  const s = newSlide("Apendice", "Apêndice");
  head(s, "APÊNDICE · PREÇOS", "Preços públicos das alternativas e custo para uma escola de 250 alunos");
  const rows = [
    ["ClipEscola", "Sob consulta; promoção de R$ 1/aluno/mês nos 12 primeiros meses", "Promoção confirmada", "~R$ 250"],
    ["Sculi", "R$ 300/mês para a escola inteira, sem fidelidade", "Confirmado", "R$ 300"],
    ["SIS Educação", "R$ 1,49 (mensal) / 1,43 (semestral) / 1,37 (anual) por matrícula; mínimo 50", "Confirmado", "~R$ 343"],
    ["Sineta", "Grátis até 50 alunos; R$ 2,90 / 1,99 / 1,49 / 0,99 por faixa; anual = 10 meses", "Confirmado", "~R$ 419 (~R$ 349 anual)"],
    ["Skolar", "R$ 179 (até 20) · 279 (até 100) · 379 (até 200); acima, sob consulta", "Confirmado", "Sob consulta"],
    ["ClassApp", "A partir de R$ 245/mês (Capterra); antigo: R$ 900 de adesão + R$ 1/aluno", "Não confirmado", "—"],
    ["Agenda Edu, Proesc, Layers, Sponte, iScholar, Activesoft, Escola em Movimento, Geekie", "Não publicado", "Não encontrado", "—"],
    ["e-DUC (P03)", "R$ 2,40 por aluno/mês (Ano 1); R$ 2,80 e R$ 3,00 nos Anos 2 e 3", "Decisão do grupo", "R$ 600 (Ano 1)"],
  ];
  const data = [[hcell("Alternativa", { align: "left" }), hcell("Preço público", { align: "left" }), hcell("Status", { align: "left" }), hcell("Custo/mês, 250 alunos", { align: "left" })]];
  rows.forEach((r, i) => {
    const last = i === rows.length - 1;
    data.push([
      lcell(r[0], { fontSize: 12.5, color: last ? WHITE : NAVY, fill: { color: last ? TEAL : WHITE } }),
      { text: r[1], options: { fontSize: 12.5, color: NAVY, valign: "middle" } },
      { text: r[2], options: { fontSize: 12.5, color: r[2].startsWith("Confirmado") || r[2].startsWith("Promo") ? TEAL : GRAY, bold: true, valign: "middle" } },
      { text: r[3], options: { fontSize: 13, color: NAVY, bold: true, valign: "middle" } },
    ]);
  });
  s.addTable(data, Object.assign({}, TB, { x: MX, y: 1.55, w: CW, colW: [3.1, 5.2, 1.8, 2.03], rowH: [0.4, 0.5, 0.45, 0.5, 0.5, 0.45, 0.5, 0.62, 0.48] }));
  foot(s, "Preços conferidos nos sites dos fornecedores em 06/12/2026. Custo para 250 alunos é conta do grupo (Sineta: faixas lidas como marginais). Leitura: a R$ 600, o e-DUC custaria 1,4 a 2,4× as alternativas com preço público e seria custo adicional ao sistema atual.", 6.55);
  s.addNotes("Preços. Se a banca perguntar por que pagar mais: a aposta é que ninguém entrega trajetória e dossiê; mas isso é hipótese (H5). Se as decisoras não aceitarem, o plano é testar preço de entrada, preço por escola ou cobrar implantação à parte, e refazer o P03.");
}

// A · Por que agora: detalhes ------------------------------------------------------
{
  const s = newSlide("Apendice", "Apêndice");
  head(s, "APÊNDICE · POR QUE AGORA", "Os argumentos de oportunidade, com as ressalvas de cada um");
  const rows = [
    ["Proteção de dados de crianças", "LGPD art. 14: melhor interesse; Enunciado CD/ANPD nº 1/2023. ECA Digital (Lei 15.211/2025) em vigor desde 17/03/2026, regulamentado pelo Decreto 12.880/2026; multas de até 10% do faturamento, limitadas a R$ 50 mi por infração.", "A aplicação direta a uma ferramenta B2B usada por professoras precisa de análise jurídica. Também é risco nosso."],
    ["BNCC e competências", "Resolução CNE/CP nº 2/2017: BNCC obrigatória também na rede privada; competências gerais 8, 9 e 10 são socioemocionais.", "Citar o trecho sobre avaliação formativa só depois de conferir no PDF oficial."],
    ["Escolas já digitalizadas", "TIC Educação 2025 (Cetic.br, E1D): 93% das escolas de EF e EM usam sistemas na gestão; 88% nas particulares; 81% nas de até 50 matrículas.", "A vaga de agenda e ERP está ocupada: o e-DUC entra como complemento."],
    ["Retenção de famílias", "Matrículas na rede privada caíram 2,9% de 2024 para 2025 (INEP).", "A ligação com o e-DUC é interpretação nossa; não encontramos estudo que mostre redução de evasão."],
    ["Janela de troca de contrato", "A diretora entrevistada relatou que o contrato do app atual termina no fim do ano.", "Um único caso; não encontramos dado público sobre a duração típica desses contratos."],
  ];
  const data = [[hcell("Argumento", { align: "left" }), hcell("O que diz a fonte", { align: "left" }), hcell("Ressalva", { align: "left" })]];
  rows.forEach((r, i) => data.push([
    lcell(r[0], { fontSize: 12.5 }),
    { text: r[1], options: { fontSize: 12, color: NAVY, valign: "middle" } },
    { text: r[2], options: { fontSize: 12, color: AMBER_D, valign: "middle", fill: { color: i < 3 ? WHITE : AMBER_T } } },
  ]));
  s.addTable(data, Object.assign({}, TB, { x: MX, y: 1.6, w: CW, colW: [2.4, 6.0, 3.73], rowH: [0.42, 1.15, 0.78, 0.78, 0.66, 0.66] }));
  foot(s, "Os três primeiros argumentos estão no slide principal; os dois últimos ficam só aqui, por serem interpretação nossa ou caso único. Fontes completas no slide de fontes.", 6.55);
  s.addNotes("Detalhes do por que agora. Os argumentos 4 e 5 ficaram fora do slide principal porque não têm força de evidência: um é interpretação nossa e o outro é um único caso.");
}

// A · Mercado: contas ------------------------------------------------------------
{
  const s = newSlide("Apendice", "Apêndice");
  head(s, "APÊNDICE · MERCADO", "Como chegamos ao TAM, ao SAM e ao SOM");
  const blocks = [
    ["TAM", "≈ R$ 137 mi/ano", [
      "Escolas privadas com ensino fundamental: 24.683 (INEP 2025).",
      "Matrículas privadas no EF: 2.820.838 (anos iniciais) + 1.951.127 (anos finais) = 4.771.965.",
      "Conta prudente, por aluno: 4.771.965 × R$ 2,40 × 12 ≈ R$ 137,4 mi/ano.",
      "Por escola, seria maior: 24.683 × R$ 7.200 ≈ R$ 177,7 mi/ano (escolas pequenas não pagariam R$ 600).",
    ], "evid", "DADO OFICIAL + PREÇO"],
    ["SAM", "≈ R$ 93 mi/ano", [
      "Escolas privadas por porte (Lumni, microdados do Censo 2025): 101–200 = 10.448; 201–500 = 9.484; 501–1.000 = 3.278.",
      "Premissas: mesma fatia de porte nas escolas com EF; 60% da faixa 501–1.000 têm até 800 alunos.",
      "10.448 + 9.484 + 1.967 = 21.899 = 52,5% de 41.746 → 24.683 × 52,5% ≈ 12.950 escolas.",
      "12.950 × R$ 600 × 12 ≈ R$ 93 mi/ano. Teto possível: ≈ 21.900 escolas.",
    ], "est", "ESTIMATIVA"],
    ["SOM", "59 escolas", [
      "Escolas ativas no fim do Ano 3 do P03.",
      "59 ÷ 12.950 = 0,46% do SAM (0,24% do TAM).",
      "≈ 14.750 alunos (59 × 250), 0,31% das matrículas privadas do EF.",
    ], "hip", "META DO P03"],
  ];
  const bw = (CW - 0.5) / 3;
  blocks.forEach(([k, big, lines, kind, lab], i) => {
    const x = MX + i * (bw + 0.25), y = 1.6;
    card(s, x, y, bw, 4.85);
    txt(s, k, { x: x + 0.25, y: y + 0.2, w: 1.2, h: 0.5, fontSize: 22, bold: true, color: NAVY });
    tag(s, lab, x + bw - 0.25 - 2.1, y + 0.27, kind, 2.1);
    txt(s, big, { x: x + 0.25, y: y + 0.75, w: bw - 0.5, h: 0.55, fontSize: 22, bold: true, color: TEAL });
    txt(s, lines.map((l, j) => ({ text: l, options: { bullet: true, breakLine: j < lines.length - 1 } })), { x: x + 0.25, y: y + 1.4, w: bw - 0.45, h: 3.35, fontSize: 12.5, color: NAVY, paraSpaceAfter: 6 });
  });
  foot(s, "Fontes: INEP, Censo Escolar 2025 — Notas Estatísticas; Lumni Educação, porte das escolas privadas (Censo 2025). O INEP não publica escolas por porte; por isso o SAM é estimativa. Preço: R$ 2,40 por aluno/mês ou R$ 600 por escola/mês (Ano 1 do P03).", 6.55);
  s.addNotes("Contas de mercado. O TAM usa o preço de referência de R$ 2,40 por aluno, a conta mais prudente. O SAM depende de duas premissas nossas, porque o INEP não publica escolas por porte. Antes da banca, conferir no PDF das Notas Estatísticas 2025 os totais de 41.746 escolas privadas e de 24.683 escolas privadas com EF.");
}

// A · Premissas P03 ---------------------------------------------------------------
{
  const s = newSlide("Apendice", "Apêndice");
  head(s, "APÊNDICE · VIABILIDADE", "Premissas e resultados do P03, versão conservadora");
  const rows = [
    ["Ticket por escola/mês (~250 alunos)", "R$ 600", "R$ 700", "R$ 750"],
    ["Equivalente por aluno/mês", "R$ 2,40", "R$ 2,80", "R$ 3,00"],
    ["Escolas novas por mês", "1", "2", "3"],
    ["Churn mensal", "2%", "1,5%", "1,5%"],
    ["Pessoal (R$/mês)", "2.000", "5.000", "9.000"],
    ["Marketing (R$/mês)", "1.000", "1.500", "2.500"],
    ["Vendas (R$/mês)", "600", "1.400", "2.100"],
    ["Tecnologia (R$/mês)", "600", "900", "1.300"],
    ["Administrativo (R$/mês)", "400", "500", "700"],
    ["Impostos · COGS", "6% · 20%", "6% · 18%", "6% · 18%"],
  ];
  const res = [
    ["Receita", "R$ 39 mil", "R$ 131 mil", "R$ 266 mil"],
    ["Escolas ativas", "11", "31", "59"],
    ["EBITDA", "−R$ 27 mil", "−R$ 12 mil", "+R$ 15 mil"],
  ];
  const data = [[hcell("Premissa", { align: "left" }), hcell("Ano 1"), hcell("Ano 2"), hcell("Ano 3")]];
  rows.forEach((r) => data.push([lcell(r[0], { bold: false, fontSize: 12.5 })].concat(r.slice(1).map((v) => ({ text: v, options: { align: "center", fontSize: 12.5, color: NAVY, valign: "middle" } })))));
  res.forEach((r) => data.push([lcell(r[0], { fontSize: 13, fill: { color: TEAL_T } })].concat(r.slice(1).map((v) => ({ text: v, options: { align: "center", fontSize: 13, bold: true, color: v.startsWith("−") ? RED_D : TEAL, valign: "middle", fill: { color: TEAL_T } } })))));
  s.addTable(data, Object.assign({}, TB, { x: MX, y: 1.55, w: 8.2, colW: [3.5, 1.56, 1.57, 1.57], rowH: [0.36].concat(Array(13).fill(0.33)) }));
  const bx = MX + 8.6, bw = CW - 8.6;
  card(s, bx, 1.55, bw, 4.65);
  txt(s, [
    { text: "Financiamento", options: { bold: true, color: TEAL, breakLine: true } },
    { text: "Investimento inicial de R$ 21 mil.", options: { bullet: true, breakLine: true } },
    { text: "R$ 75 mil aportados pelos sócios.", options: { bullet: true, breakLine: true } },
    { text: "Sem captação externa; caixa sempre positivo.", options: { bullet: true, breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 8 } },
    { text: "Mudanças desde a primeira versão", options: { bold: true, color: TEAL, breakLine: true } },
    { text: "A versão agressiva (R$ 1,8 mi no Ano 3, captação de R$ 650 mil) foi descartada.", options: { bullet: true, breakLine: true } },
    { text: "Preço de referência de R$ 2,40 por aluno/mês, decidido em 06/12/2026, no lugar da faixa de R$ 2,50 a 3,00.", options: { bullet: true } },
  ], { x: bx + 0.3, y: 1.75, w: bw - 0.55, h: 4.3, fontSize: 13.5, color: NAVY, paraSpaceAfter: 5 });
  foot(s, "Fonte: P03 — projeção financeira, versão conservadora (22/11/2026).", 6.55);
  s.addNotes("Premissas do P03. Números exatamente como no Business Case conservador. A premissa mais sensível é o ticket, ligada à hipótese H5.");
}

// A · Hipóteses (2 slides) ------------------------------------------------------------
const HIP = [
  ["H1 · crítica\nRegistro em aula", "Professoras · tarefas T1 (3 a 5 registros) e T2 (lote); tempos no modo teste", "Mediana ≤ 15 s (sem o 1º); ≥ 80% sem ajuda; lote ≤ 60 s", "Mediana > 30 s ou < 60% sem ajuda", "Reprojetar o registro: menos campos, voz ou “marcar agora, completar depois”"],
  ["H2\nHistórico na troca de turma", "Professoras · T3 (achar o histórico de 2024) e T5 (ler o dossiê por 2 min e contar o que lembra)", "≥ 80% acham em ≤ 90 s; lembram ≥ 2 de 3 pontos (com a saúde); ≥ 60% citam ação concreta", "< 60% lembram 2 pontos, ou a maioria já resolve de outro jeito", "Mudar o formato do dossiê; se o problema for valor, rever a dor principal"],
  ["H3\nSíntese no fechamento", "Professoras · T4 (fechar o período e gerar a devolutiva), comparada ao tempo atual declarado", "≥ 80% usam a síntese como base; T4 ≤ 5 min e ≤ 50% do tempo atual", "≥ 60% reescrevem ou descartam a síntese", "Tratar a síntese como lista de evidências, não texto pronto"],
  ["H4\nValor para a gestão", "Diretoras · problemas antes da demo, decisão concreta depois, quem decide, compromisso", "≥ 60% citam decisão concreta sem sugestão; ≥ 40% aceitam compromisso médio ou forte", "≤ 1 cita uso concreto, “o sistema atual já faz” ou ninguém aceita passo concreto", "Rever a tese de que a gestão paga pelo pedagógico e o diferencial"],
  ["H5\nPreço do P03", "Diretoras · faixas de preço (Van Westendorp simplificado) antes de revelar R$ 2,40", "R$ 2,40/aluno na faixa aceitável para ≥ 60%; ≥ 1 compromisso forte", "R$ 2,40 ≥ “caro demais” para ≥ 50% ou nenhum compromisso", "Refazer o P03 com ticket menor; preço por escola ou plano de entrada"],
];
[[0, 3, "Hipóteses com professoras (H1 a H3)"], [3, 5, "Hipóteses com diretoras (H4 e H5) e limites do teste"]].forEach(([a, b, title]) => {
  const s = newSlide("Apendice", "Apêndice");
  head(s, "APÊNDICE · MATRIZ DE HIPÓTESES", title);
  const data = [[hcell("Hipótese", { align: "left" }), hcell("Como testar · com quem", { align: "left" }), hcell("Sucesso", { align: "left" }), hcell("Fracasso", { align: "left" }), hcell("Se fracassar", { align: "left" })]];
  HIP.slice(a, b).forEach((r, i) => data.push([
    lcell(r[0], { fontSize: 13, color: a + i === 0 ? RED_D : NAVY }),
    { text: r[1], options: { fontSize: 12, color: NAVY, valign: "middle" } },
    { text: r[2], options: { fontSize: 12, color: TEAL, bold: true, valign: "middle", fill: { color: TEAL_T } } },
    { text: r[3], options: { fontSize: 12, color: RED_D, valign: "middle", fill: { color: RED_T } } },
    { text: r[4], options: { fontSize: 12, color: NAVY, valign: "middle" } },
  ]));
  const rh = b - a === 3 ? 1.2 : 1.25;
  s.addTable(data, Object.assign({}, TB, { x: MX, y: 1.6, w: CW, colW: [2.1, 3.0, 2.6, 2.3, 2.13], rowH: [0.42].concat(Array(b - a).fill(rh)) }));
  if (b === 5) {
    const y = 1.6 + 0.42 + 2 * rh + 0.3;
    card(s, MX, y, CW, 6.45 - y);
    txt(s, [
      { text: "O que estes testes não permitem concluir", options: { bold: true, color: TEAL, breakLine: true } },
      { text: "Não estimam taxas para o mercado: mostram direção e problemas. Resultados sempre em “x de n”.", options: { bullet: true, breakLine: true } },
      { text: "Não provam adoção ao longo de semanas (H1) nem disposição real a pagar (H5): isso só piloto e venda mostram.", options: { bullet: true, breakLine: true } },
      { text: "Com menos de 5 decisoras, H4 e H5 são sinal preliminar. Participantes do P01 tendem a ser gentis: comportamento e compromisso pesam mais que opinião.", options: { bullet: true } },
    ], { x: MX + 0.3, y: y + 0.15, w: CW - 0.6, h: 6.45 - y - 0.3, fontSize: 13, color: NAVY, paraSpaceAfter: 4 });
  }
  foot(s, "Critérios definidos pelo grupo antes das sessões (limiares de trabalho, não benchmarks de mercado). Fonte: validacao/01_matriz_hipoteses.md.", 6.55);
  s.addNotes(b === 3 ? "Hipóteses com professoras. Os limiares foram definidos antes de qualquer sessão: por exemplo, 15 segundos por registro dão cerca de 2,5 minutos por dia com 10 registros, contra até 5 horas por semana relatadas no P01." : "Hipóteses com diretoras e os limites do teste. Com menos de 5 decisoras, o resultado é sinal preliminar e assim será apresentado.");
});

// A · BMC resumido ------------------------------------------------------------------
{
  const s = newSlide("Apendice", "Apêndice");
  head(s, "APÊNDICE · MODELO DE NEGÓCIO", "Business Model Canvas resumido (P02, atualizado)");
  const x0 = MX, y0 = 1.55, cw = CW / 5, rh = 3.4, bh = 1.5;
  const B = (x, y, w, h, t, body, hl) => {
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: hl ? TEAL_T : WHITE }, line: { color: LINE, width: 1 } });
    txt(s, t, { x: x + 0.12, y: y + 0.08, w: w - 0.24, h: 0.3, fontSize: 12.5, bold: true, color: TEAL });
    txt(s, body, { x: x + 0.12, y: y + 0.4, w: w - 0.24, h: h - 0.48, fontSize: 12, color: NAVY });
  };
  B(x0, y0, cw, rh, "Parceiros-chave", "Escolas piloto; associações e redes de escolas; parceiros de tecnologia; mentoria");
  B(x0 + cw, y0, cw, rh / 2, "Atividades-chave", "Produto; onboarding; migração de dados; base longitudinal");
  B(x0 + cw, y0 + rh / 2, cw, rh / 2, "Recursos-chave", "Equipe de produto e tecnologia; arquitetura e LGPD");
  B(x0 + 2 * cw, y0, cw, rh, "Proposta de valor", "Transforma registros cotidianos na trajetória de cada aluno, entregue a quem o recebe no ano seguinte, para a escola acompanhar a evolução e decidir com dados", true);
  B(x0 + 3 * cw, y0, cw, rh / 2, "Relacionamento", "Implantação assistida; suporte B2B próximo");
  B(x0 + 3 * cw, y0 + rh / 2, cw, rh / 2, "Canais", "Venda direta; indicação de pilotos; redes e associações; integração com o sistema da escola; WhatsApp");
  B(x0 + 4 * cw, y0, cw, rh, "Segmentos", "Escolas privadas de ensino fundamental com 100 a 800 alunos. Decide: diretora/proprietária (hipótese). Usa: professora regente. Beneficia: família (não paga)");
  B(x0, y0 + rh, CW / 2, bh, "Estrutura de custos", "Desenvolvimento; cloud; suporte e onboarding; aquisição de clientes. P03: pessoal, marketing, vendas, tecnologia e administrativo; impostos 6%; COGS 18–20%");
  B(x0 + CW / 2, y0 + rh, CW / 2, bh, "Fontes de receita", "SaaS por aluno/mês (referência R$ 2,40); implantação e migração; módulos premium no futuro");
  foot(s, "Fonte: P02 (Business Model Canvas) e P03. Proposta de valor atualizada com o posicionamento ajustado pela pesquisa de concorrência.", 6.62);
  s.addNotes("BMC resumido. A única mudança de conteúdo em relação ao P02 é a proposta de valor, que agora incorpora a entrega da trajetória a quem recebe o aluno, e o preço de referência de R$ 2,40.");
}

// A · Evolução do projeto -------------------------------------------------------------
{
  const s = newSlide("Apendice", "Apêndice");
  head(s, "APÊNDICE · EVOLUÇÃO", "Como cada aprendizado e cada feedback foi respondido desde o P01");
  const rows = [
    ["P01", "Depois das entrevistas, os pais deixaram de ser clientes", "Modelo B2B: a escola paga"],
    ["P01", "Feedback: priorizar uma dor principal", "Perda do histórico na troca de turma, que o mercado não resolve"],
    ["P01", "Feedback: usar slides", "Entregas em slides, com roteiro de fala"],
    ["P02", "Concorrência com 3 a 5 nomes reais", "Matriz com 4 concorrentes e o substituto informal no corpo; 15 alternativas no apêndice"],
    ["P02", "Amostra de 9 pessoas é pequena", "Testes H1–H5 e meta de 5 a 10 decisoras (resultados no slide 14)"],
    ["P02", "Numeração fora de ordem; texto demais", "Numeração sequencial; títulos-mensagem; detalhe no apêndice"],
    ["P02", "LGPD e dados de crianças como risco", "Risco declarado; perfis de acesso (simulados), dado oculto e registro de acessos no protótipo"],
    ["P02", "Tese “o ERP registra a operação” não validada", "Pesquisa mostrou ERPs com registro pedagógico; posicionamento ajustado para a continuidade"],
    ["P03", "Versão agressiva pouco realista", "Versão conservadora, sem captação; preço de referência R$ 2,40"],
  ];
  const data = [[hcell("Etapa"), hcell("Aprendizado ou feedback", { align: "left" }), hcell("Como respondemos", { align: "left" })]];
  rows.forEach((r) => data.push([
    { text: r[0], options: { align: "center", bold: true, color: TEAL, fontSize: 13, valign: "middle" } },
    { text: r[1], options: { fontSize: 12.5, color: NAVY, valign: "middle" } },
    { text: r[2], options: { fontSize: 12.5, color: NAVY, bold: true, valign: "middle" } },
  ]));
  s.addTable(data, Object.assign({}, TB, { x: MX, y: 1.55, w: CW, colW: [1.0, 4.9, 6.23], rowH: [0.38].concat(Array(rows.length).fill(0.5)), fill: { color: WHITE } }));
  foot(s, "Fontes: docs/CONTEXTO.md (feedbacks do P01 e do P02) e pitch/PESQUISA_MERCADO_CONCORRENCIA.md.", 6.62);
  s.addNotes("Evolução. Útil para a pergunta: o que vocês mudaram por causa dos feedbacks? Cada linha liga um feedback ou aprendizado a uma decisão.");
}

// A · Fontes (2 slides) -----------------------------------------------------------------
const FONTES1 = [
  "INEP. Censo Escolar da Educação Básica 2025: Notas Estatísticas. download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_basica_2025.pdf",
  "INEP. Censo Escolar 2025: divulgação dos resultados. download.inep.gov.br/censo_escolar/resultados/2025/apresentacao_coletiva.pdf",
  "INEP. Censo Escolar da Educação Básica 2024: Notas Estatísticas. download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_da_educacao_basica_2024.pdf",
  "Cetic.br. TIC Educação 2025, indicador E1D. cetic.br/pt/tics/educacao/2025/escolas/E1D/expandido/",
  "Brasil. Lei 13.709/2018 (LGPD), art. 14. planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
  "ANPD. Enunciado CD/ANPD nº 1/2023. gov.br/anpd/pt-br/assuntos/deliberacoes-do-conselho-diretor-1/cds-ano-2023/cd-11-2023-votos.pdf",
  "Agência Senado. ECA Digital entra em vigor (17/03/2026). www12.senado.leg.br/noticias/materias/2026/03/17/eca-digital-para-protecao-on-line-de-criancas-e-adolescentes-entra-em-vigor",
  "Machado Meyer. Estatuto Digital da Criança e do Adolescente (Lei 15.211/2025). machadomeyer.com.br (Inteligência Jurídica, Direito Digital)",
  "Data Privacy Brasil. Análise dos atos normativos de implementação do ECA Digital (mar/2026). dataprivacybr.org",
  "MEC/CNE. Resolução CNE/CP nº 2/2017 (institui a BNCC). gov.br/mec/pt-br/cne · BNCC: basenacionalcomum.mec.gov.br",
  "Lumni Educação. Porte das escolas privadas: estudo com dados do Censo Escolar 2025. lumnieducacao.com.br/porte-escolas-privadas-estudo-mercado-censo-escolar-2025/",
  "Jeduca. Censo Escolar 2025: para ir além da cobertura dos números gerais. jeduca.org.br",
  "Evidência do grupo: 9 entrevistas do P01 (2 professoras, 1 diretora, 6 responsáveis) e P03 conservador (22/11/2026).",
];
const FONTES2 = [
  "Agenda Edu: agendaedu.com; central de ajuda (Diário, histórico, ocorrências): atendimento.agendaedu.com · Bemobi: bemobi.com/solution/agenda-edu · Bett Brasil 2026 (release)",
  "ClassApp: classapp.com.br · Capterra: capterra.com/p/215229/ClassApp · TechTudo (preço antigo) · Meu Arco: abcdacomunicacao.com.br · OpenAI, caso Arco Education",
  "ClipEscola: clipescola.com (diário de classe, FAQ de preço, blog sobre ocorrências e agenda x ERP)",
  "Skolar: skolar.com.br (assistente de IA Sky, funcionalidades, blog de comandos de voz)",
  "Sineta: sineta.com.br (funcionalidades, agenda escolar digital) · Sculi: sculi.com.br · SIS Educação: siseducacao.com.br",
  "Proesc: proesc.com/blog (diário online, sistema de notas, gestão acadêmica) · suporte.proesc.com · Baguete e Startups.com.br (captação de R$ 8 mi) · Finsiders Brasil",
  "Layers: Suno e Startups.com.br (captação de R$ 112 mi) · Sponte: Portal ERP (Sponte Analytics) · iScholar: ischolar.com.br; Melhor Escola (blog)",
  "Activesoft: vagas do grupo isaac/Arco (job-boards.greenhouse.io/isaac) · Escola em Movimento: IT Forum (integração com Wpensar)",
  "Geekie: Salesforce (caso Geekie); geekie.com.br · Prática informal de relatório de transição: modelosdez.com.br/modelo-de-relatorio-escolar",
  "Acesso a todas as fontes em 06/12/2026. Endereços completos em pitch/PESQUISA_MERCADO_CONCORRENCIA.md, seção 7.",
];
[[FONTES1, "Fontes: dados oficiais, regulação e mercado"], [FONTES2, "Fontes: concorrentes (sites, centrais de ajuda e imprensa)"]].forEach(([list, title]) => {
  const s = newSlide("Apendice", "Apêndice");
  head(s, "APÊNDICE · FONTES", title);
  txt(s, list.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < list.length - 1 } })), { x: MX, y: 1.55, w: CW, h: 5.2, fontSize: 12, color: NAVY, paraSpaceAfter: 5 });
  s.addNotes("Fontes do deck. Acesso em 06/12/2026.");
});

// ---------- gravar ----------
(async () => {
  await pres.writeFile({ fileName: OUT });
  let applyTheme;
  try {
    ({ applyTheme } = require(process.env.APPLY_THEME || "./apply_theme.js"));
  } catch (e) { applyTheme = null; }
  if (applyTheme) { await applyTheme(OUT, THEME); console.log("tema aplicado"); }
  console.log("ok:", OUT, "slides:", n);
})();
