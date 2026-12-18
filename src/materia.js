// Fonte única da matéria. O documento docs/definicoes.md é gerado a partir daqui.
// Cada secção:
//   id, t, head?, note?
//   def: [{ src, txt }]                 definição oficial (DT 2008 ou Programa) ou escolar
//   exp                                 como se reconhece
//   examples: [{ tag?, ex, why }]       pelo menos três
//   tips: [string]                      pelo menos duas
// O id da secção é usado nas questões (campo "refs").
// As definições do DT mantêm a grafia original, anterior ao Acordo Ortográfico.

module.exports = [
  require("./materia/funcoes"),
  require("./materia/oracoes"),
  require("./materia/coesao"),
  require("./materia/deiticos"),
  require("./materia/atos"),
  require("./materia/fonologia"),
  require("./materia/recursos"),
];
