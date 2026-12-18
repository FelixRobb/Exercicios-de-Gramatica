// Gera ../index.html a partir de template.html, data/*.json e materia.js.
// Uso: node src/build.js
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const ORDER = ["funcoes", "oracoes", "coesao", "deiticos", "atos", "fonologia", "recursos"];

const MATERIA = require("./materia.js");
const { toMarkdown } = require("./doc.js");
const TOPICS = ORDER.map((id) => JSON.parse(fs.readFileSync(path.join(__dirname, "data", id + ".json"), "utf8")));

const errors = [];
const sectionIds = new Set();
for (const m of MATERIA) for (const s of m.sections) {
  if (sectionIds.has(s.id)) throw new Error("Secção duplicada: " + s.id);
  sectionIds.add(s.id);
  const where = m.id + ":" + s.id;
  if (!s.def || !s.def.length) errors.push(where + ": sem definição");
  if (!s.exp) errors.push(where + ": sem explicação");
  if (!s.examples || s.examples.length < 3) errors.push(where + ": menos de 3 exemplos");
  (s.examples || []).forEach((ex, i) => {
    if (!ex.ex || !ex.why) errors.push(where + ": exemplo " + (i + 1) + " incompleto");
  });
  if (!s.tips || s.tips.length < 2) errors.push(where + ": menos de 2 dicas");
}


for (const t of TOPICS) {
  if (!MATERIA.some((m) => m.id === t.id)) errors.push(t.id + ": tema sem matéria");
  const ids = new Set();
  for (const q of t.questions) {
    const where = t.id + ":" + q.id;
    if (ids.has(q.id)) errors.push(where + ": id repetido");
    ids.add(q.id);
    if (new Set(q.options).size !== q.options.length) errors.push(where + ": opções repetidas");
    const correct = [].concat(q.correct);
    if (!correct.every((c) => q.options.includes(c))) errors.push(where + ": resposta certa não está nas opções");
    if (!!q.multi !== Array.isArray(q.correct)) errors.push(where + ": multi e correct não coincidem");
    if (q.g < 0 || q.g >= t.groups.length) errors.push(where + ": grupo inválido");
    if (!q.refs || !q.refs.length) errors.push(where + ": sem referência à matéria");
    for (const r of q.refs || []) if (!sectionIds.has(r)) errors.push(where + ": referência desconhecida " + r);
    if (q.options.length > 6) errors.push(where + ": mais de 6 opções");
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const json = (v) => JSON.stringify(v).replace(/<\//g, "<\\/");
const tpl = fs.readFileSync(path.join(__dirname, "template.html"), "utf8");
const out = tpl.replace("/*DATA*/[]", () => json(TOPICS)).replace("/*MATERIA*/[]", () => json(MATERIA));
fs.writeFileSync(path.join(ROOT, "index.html"), out);

const docPath = path.join(ROOT, "docs", "definicoes.md");
fs.mkdirSync(path.dirname(docPath), { recursive: true });
fs.writeFileSync(docPath, toMarkdown(MATERIA));

const n = TOPICS.reduce((a, t) => a + t.questions.length, 0);
const secs = MATERIA.reduce((a, m) => a + m.sections.length, 0);
const exemplos = MATERIA.reduce((a, m) => a + m.sections.reduce((b, s) => b + s.examples.length, 0), 0);
console.log("index.html: " + n + " questões, " + secs + " secções, " + exemplos + " exemplos");
console.log("docs/definicoes.md");
