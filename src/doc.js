// Gera docs/definicoes.md a partir da matéria.
// Uso interno: chamado por src/build.js.

function inline(html) {
  return String(html)
    .replace(/<span class="sc">([\s\S]*?)<\/span>/g, "*$1*")
    .replace(/<b>([\s\S]*?)<\/b>/g, "**$1**")
    .replace(/<i>([\s\S]*?)<\/i>/g, "*$1*")
    .replace(/<em>([\s\S]*?)<\/em>/g, "*$1*")
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function escolar(src) {
  return /escolar|sem entrada|habitual/i.test(src);
}

function toMarkdown(materia) {
  const lines = [];
  lines.push("# Definições, exemplos e dicas");
  lines.push("");
  lines.push("Documento central da matéria de Português do 12.º ano. Cada ponto traz a definição oficial, o modo de reconhecer o fenómeno, vários exemplos e dicas de estudo.");
  lines.push("");
  lines.push("As definições citam o Dicionário Terminológico (DGE, 2008), na grafia original, e o Programa e Metas Curriculares de Português do Ensino Secundário. Quando um termo não tem entrada no DT, a definição escolar fica identificada como tal.");
  lines.push("");
  lines.push("Este ficheiro é gerado a partir de `src/materia.js` por `node src/build.js`. Para alterar uma definição, um exemplo ou uma dica, edita a fonte e volta a gerar: o site e este documento leem os mesmos dados.");
  lines.push("");
  lines.push("## Índice");
  lines.push("");
  for (const m of materia) {
    const n = m.sections.length;
    lines.push("- " + m.title + " (" + n + (n === 1 ? " ponto" : " pontos") + ")");
  }
  lines.push("");

  for (const m of materia) {
    lines.push("## " + m.title);
    lines.push("");
    lines.push(inline(m.intro));
    lines.push("");
    let head = null;
    for (const s of m.sections) {
      if (s.head && s.head !== head) {
        head = s.head;
        lines.push("### " + head);
        lines.push("");
      }
      lines.push("#### " + s.t);
      lines.push("");
      if (s.note) {
        lines.push("*" + inline(s.note) + "*");
        lines.push("");
      }
      for (const d of s.def) {
        lines.push("**" + (escolar(d.src) ? "Definição escolar" : "Definição oficial") + "** — " + d.src);
        lines.push("");
        lines.push("> " + inline(d.txt));
        lines.push("");
      }
      lines.push("**Como se reconhece**");
      lines.push("");
      lines.push(inline(s.exp));
      lines.push("");
      lines.push("**Exemplos**");
      lines.push("");
      s.examples.forEach((item, i) => {
        const tag = item.tag ? "**" + item.tag + ".** " : "";
        lines.push((i + 1) + ". " + tag + inline(item.ex));
        lines.push("");
        if (item.why) lines.push("   " + inline(item.why));
        lines.push("");
      });
      if (s.tips && s.tips.length) {
        lines.push("**Dicas**");
        lines.push("");
        for (const tip of s.tips) lines.push("- " + inline(tip));
        lines.push("");
      }
    }
  }
  return lines.join("\n");
}

module.exports = { toMarkdown };
