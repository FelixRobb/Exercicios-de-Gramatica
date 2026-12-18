// Coesão textual. Definições: DT 2008 e Programa e Metas do Secundário.
const DT = "DT 2008";
const PMP = "Programa e Metas, Secundário";

module.exports = {
  id: "coesao",
  title: "Coesão textual",
  intro: `A coesão é o conjunto de mecanismos visíveis na superfície do texto que ligam as frases entre si. O Programa distingue a coesão lexical (escolha das palavras) da coesão gramatical (pronomes, concordância, conectores, tempos verbais). A coerência é outra coisa: o texto fazer sentido para quem lê. Em cada ponto: definição oficial, como reconhecer o mecanismo, vários exemplos e dicas.`,
  sections: [
    {
      id: "c-coesao", head: "Visão geral", t: "Coesão e coerência",
      def: [
        { src: DT + ", «Coesão textual»", txt: `Termo que designa os mecanismos linguísticos que na linearidade do texto instituem a continuidade do sentido entre os diversos elementos da estrutura de superfície textual. Esses mecanismos compreendem processos léxico-gramaticais, de entre os quais se destacam as cadeias de referência, as reiterações e substituições lexicais (coesão lexical), os conectores interfrásicos (coesão interfrásica) e a ordenação correlativa dos tempos verbais.` },
        { src: DT + ", «Coerência textual»", txt: `É estreita a interligação entre a coerência textual e a coesão textual, mas com uma diferença relevante: esta última é exclusivamente de âmbito intratextual e não depende da capacidade e das estratégias interpretativas do leitor/receptor.` },
      ],
      exp: `A coesão está no texto: são elos que se podem apontar (uma palavra repetida, um pronome, um conector, uma concordância, uma sequência de tempos). A coerência é o texto fazer sentido como um todo. O DT separa as duas porque a coesão não depende do que o leitor sabe do mundo; a coerência depende.`,
      examples: [
        { tag: "Vários elos num período", ex: `Baltasar chegou a Mafra em março. <b>Ali</b> encontrou trabalho; <b>contudo</b>, <b>o antigo soldado</b> nunca <b>esqueceu</b> Blimunda.`, why: `«Ali» retoma «Mafra» (referencial), «contudo» liga ideias em contraste (interfrásica), «o antigo soldado» substitui «Baltasar» (lexical) e «esqueceu» concorda com o sujeito (frásica).` },
        { tag: "Coesão sem coerência", ex: `A passarola, que era de pedra, voou porque os bois leram o desenho. <b>Por isso</b> o convento nasceu ontem.`, why: `Há conectores e relativos, logo há coesão. O texto não faz sentido: falta coerência. Uma não garante a outra.` },
        { tag: "Coerência além do texto", ex: `Blimunda comeu pão antes de abrir os olhos.`, why: `A frase é coesa, mas só é plenamente coerente para quem sabe, pelo romance ou por uma nota, que o pão lhe impede a visão. Essa parte depende do leitor, como diz o DT.` },
      ],
      tips: [
        `Coesão: apontas o mecanismo no texto. Coerência: dizes se o texto faz sentido. No exame, «mecanismo de coesão» pede o elo visível, não um juízo sobre o tema.`,
        `Quatro famílias gramaticais do Programa, mais a lexical: referencial, frásica, interfrásica, temporal, e a lexical (reiteração e substituição).`,
        `Um pronome, um conector ou uma repetição bastam para haver coesão. Não é preciso que o texto esteja bem escrito.`,
      ],
    },
    {
      id: "c-reiteracao", head: "Coesão lexical", t: "Reiteração",
      def: [{ src: PMP + ", 12.º ano", txt: `Coesão lexical: a) reiteração: simples repetição de um item lexical.` }],
      exp: `Há reiteração quando a mesma palavra (o mesmo item lexical) volta a aparecer para manter o referente presente. Não vale como reiteração um sinónimo nem um pronome: isso já é substituição ou coesão referencial.`,
      examples: [
        { tag: "Repetição do nome", ex: `A passarola estava escondida na quinta. Durante meses, ninguém viu <b>a passarola</b>.`, why: `«Passarola» repete-se tal e qual. O referente mantém-se pela repetição, não por um pronome.` },
        { tag: "Repetição verbal", ex: `Os homens <b>puxavam</b> a pedra, <b>puxavam</b> e tornavam a parar.`, why: `O item lexical repetido pode ser um verbo. A insistência em «puxavam» amarra as ações umas às outras.` },
        { tag: "Não confundir", ex: `D. João V mandou erguer o convento. <b>O monarca</b> acompanhava a obra.`, why: `«Monarca» retoma «D. João V» com outra palavra. É substituição lexical, não reiteração. Reiteração seria repetir «D. João V».` },
      ],
      tips: [
        `Reiteração = a mesma palavra. Se mudou a palavra e ficou o mesmo referente, é substituição.`,
        `Um pronome («ela», «o») não é reiteração lexical: é coesão referencial, mesmo quando retoma o nome da frase anterior.`,
        `A repetição pode ser estilística (ênfase) e, ao mesmo tempo, um mecanismo de coesão. As duas descrições não se excluem.`,
      ],
    },
    {
      id: "c-substituicao", t: "Substituição (sinónimos, hiperónimos, holónimos…)",
      def: [
        { src: PMP + ", 12.º ano", txt: `b) substituição: por meio de sinónimos, de hiperónimos, de hipónimos, de holónimos, de merónimos ou, ainda, por termos que, no contexto, têm o mesmo referente.` },
        { src: DT + ", «Hiperonímia»", txt: `Relação de hierarquia semântica entre palavras, em que o significado de uma (designada por hiperónimo), por ser mais geral, inclui o de outras (designadas por hipónimos).` },
        { src: DT + ", «Holonímia»", txt: `Relação de hierarquia semântica entre palavras, em que o significado de uma (designada de holónimo) refere um todo do qual a outra (designada de merónimo) é parte constituinte.` },
      ],
      exp: `Há substituição quando um referente volta ao texto noutra palavra. O Programa lista sinónimos, hiperónimos e hipónimos (género e espécie), holónimos e merónimos (todo e parte) e expressões que, naquele contexto, apontam para o mesmo ser. A palavra nova não precisa de ser sinónimo de dicionário: basta partilhar o referente no texto.`,
      examples: [
        { tag: "Mesmo referente", ex: `D. João V mandou erguer o convento. <b>O monarca</b> acompanhava a obra de longe.`, why: `«O monarca» não repete o nome: substitui-o por uma expressão com o mesmo referente. É o caso mais comum no exame.` },
        { tag: "Hiperónimo", ex: `Morreram bois às dezenas. <b>Os animais</b> não aguentavam o peso.`, why: `«Animais» é mais geral do que «bois»: todo o boi é um animal. «Animais» é hiperónimo; «bois» é hipónimo. A segunda frase retoma a primeira por essa relação.` },
        { tag: "Merónimo", ex: `A passarola ficou na quinta. As <b>asas</b>, essas, desmontaram-nas ao anoitecer.`, why: `«Asas» é parte da passarola. «Asas» é merónimo (a parte); «passarola» é holónimo (o todo). Não é uma espécie de passarola: é um pedaço dela.` },
        { tag: "Não confundir", ex: `A passarola ficou na quinta. Durante meses, ninguém viu <b>a passarola</b>.`, why: `A palavra é a mesma. Isso é reiteração, não substituição.` },
      ],
      tips: [
        `Hiperonímia ≠ holonímia. A sardinha é um tipo de peixe (hipónimo de «peixe»). A escama não é um tipo de peixe: é uma parte (merónimo). O exemplo é o do próprio DT, na entrada da holonímia.`,
        `Hiperónimo: a palavra mais geral (animal). Hipónimo: a mais específica (boi). Holónimo: o todo (passarola). Merónimo: a parte (asa).`,
        `«O antigo soldado» por «Baltasar» é substituição por expressão com o mesmo referente, mesmo não sendo sinónimo nem hiperónimo.`,
      ],
    },
    {
      id: "c-referencial", head: "Coesão gramatical", t: "Referencial (anáfora e catáfora)",
      def: [
        { src: PMP + ", 12.º ano", txt: `Coesão gramatical: a) referencial (uso anafórico de pronomes e de determinantes).` },
        { src: DT + ", «Anáfora (1)»", txt: `Expressão linguística (termo anafórico) cuja interpretação depende da relação de co-referência ou da relação sinedóquica ou meronímica que mantém com outra expressão (o antecedente) que figura anteriormente na linearidade do texto.` },
        { src: DT + ", «Catáfora»", txt: `Na linearidade textual, expressão colocada ulteriormente em relação a uma expressão anterior de que é co-referencial ou da qual desenvolve ou especifica o significado.` },
      ],
      exp: `A coesão referencial faz uma palavra depender de outra para se saber de quem ou de quê se fala. Se o termo depende do que já foi dito, é anáfora (o outro termo é o antecedente). Se depende do que ainda vai ser dito, é catáfora. Pronomes, determinantes demonstrativos e possessivos são os instrumentos mais frequentes.`,
      examples: [
        { tag: "Anáfora", ex: `Blimunda recolheu as vontades e guardou-<b>as</b> num frasco.`, why: `«As» só se interpreta voltando atrás: retoma «as vontades», o antecedente. Sem essa frase, «as» não tem referente no texto.` },
        { tag: "Determinante", ex: `Os bois pararam na lama. <b>Aquele</b> cansaço via-se à légua.`, why: `«Aquele» aponta para o cansaço de que o texto já falou. O determinante é anafórico: depende do que está antes.` },
        { tag: "Catáfora", ex: `O padre só queria <b>isto</b>: que a máquina voasse.`, why: `«Isto» ainda não tem conteúdo. Ganha-o com o que vem depois («que a máquina voasse»). A interpretação olha para a frente: é catáfora.` },
        { tag: "Não confundir", ex: `«<b>Eu</b> volto amanhã», disse Baltasar.`, why: `«Eu» interpreta-se por quem fala, não por um antecedente no texto. É deítico pessoal. Se a personagem fosse outra, «eu» mudava de referente.` },
      ],
      tips: [
        `Anáfora: olhas para trás (antecedente já dito). Catáfora: olhas para a frente (o referente ainda vai aparecer).`,
        `O Programa fala em «uso anafórico de pronomes e de determinantes». Possessivos e demonstrativos contam, não só os pronomes pessoais.`,
        `Não confundas esta anáfora com a anáfora figura de estilo (repetir uma palavra no início de cada membro da frase). São entradas diferentes do DT: «Anáfora (1)» e «Anáfora (2)».`,
      ],
    },
    {
      id: "c-frasica", t: "Frásica (concordância)",
      def: [
        { src: PMP + ", 12.º ano", txt: `b) frásica (concordância).` },
        { src: DT + ", «Concordância»", txt: `Processo gramatical em que duas ou mais palavras partilham traços flexionais de pessoa, género ou número por se encontrarem numa determinada configuração sintáctica. Existe concordância obrigatória nos seguintes contextos: entre sujeito e verbo flexionado no predicado; entre determinante e nome; entre quantificador e nome; entre nome e adjectivo; entre sujeito e predicativo do sujeito […]; entre sujeito e particípio passado em construções passivas.` },
      ],
      exp: `A coesão frásica é a concordância dentro da frase: palavras que partilham género, número ou pessoa porque a sintaxe as obriga a isso. Esses traços repetidos amarram sujeito e verbo, determinante e nome, nome e adjetivo, sujeito e predicativo, sujeito e particípio da passiva.`,
      examples: [
        { tag: "Vários elos", ex: `<b>As pedras</b> foram <b>levadas</b> para Mafra e ficaram <b>expostas</b> à chuva.`, why: `«As pedras» é feminino plural. Por isso o particípio da passiva («levadas») e o predicativo («expostas») estão no feminino plural. O verbo «ficaram» concorda no número.` },
        { tag: "Determinante e nome", ex: `<b>Esta obra</b> enorme cansava <b>os homens</b>.`, why: `«Esta» concorda com «obra» (feminino singular); «os» concorda com «homens» (masculino plural). É a concordância determinante–nome do DT.` },
        { tag: "Sujeito e verbo", ex: `<b>Baltasar e Blimunda</b> <b>guardavam</b> o segredo.`, why: `O sujeito composto impõe a 3.ª pessoa do plural. A desinência de «guardavam» é o elo frásico com o sujeito.` },
        { tag: "Não confundir", ex: `A obra era dura. <b>Contudo</b>, ninguém a abandonava.`, why: `«Contudo» liga duas frases. Isso já é coesão interfrásica, não concordância dentro de uma frase.` },
      ],
      tips: [
        `Frásica = dentro da frase, por concordância. Interfrásica = entre frases ou orações, por um conector.`,
        `Os seis contextos do DT chegam para o exame: sujeito–verbo, determinante–nome, quantificador–nome, nome–adjetivo, sujeito–predicativo, sujeito–particípio da passiva.`,
        `Se o verbo não concorda («havia pedras», «haviam pedras»), a coesão frásica está quebrada. «Havia» é que está certo, porque «pedras» não é sujeito.`,
      ],
    },
    {
      id: "c-interfrasica", t: "Interfrásica (conectores)",
      def: [
        { src: PMP + ", 12.º ano", txt: `c) interfrásica (uso de conectores).` },
        { src: DT + ", «Conectores discursivos»", txt: `São uma classe de marcadores discursivos, que ligam um enunciado a outro enunciado ou uma sequência de enunciados a outra sequência, estabelecendo uma relação semântica e pragmática entre os membros da cadeia discursiva […]. Conectores aditivos ou sumativos: além disso, ainda por cima, do mesmo modo, igualmente, etc; conectores conclusivos e explicativos: por consequência, logo, portanto, de modo que, donde se segue, etc; conectores contrastivos ou contra-argumentativos: sem embargo, não obstante, todavia, contudo, de qualquer modo, em todo o caso, etc.` },
      ],
      exp: `A coesão interfrásica explicita, com um conector, a relação entre enunciados: acrescentar, concluir, explicar ou contrastar. O conector não retoma um nome (isso seria referencial): diz que relação lógica há entre o que ficou dito e o que se segue.`,
      examples: [
        { tag: "Contraste", ex: `O trabalho era duríssimo; <b>contudo</b>, ninguém abandonava a obra.`, why: `«Contudo» avisa que a segunda frase contraria o que a primeira fazia esperar. O DT lista-o entre os contrastivos: todavia, contudo, não obstante.` },
        { tag: "Adição", ex: `Os salários eram baixos e, <b>além disso</b>, pagos com atraso.`, why: `«Além disso» soma um argumento no mesmo sentido. É aditivo, ou sumativo, na lista do DT.` },
        { tag: "Conclusão", ex: `A lama chegava ao eixo; <b>portanto</b>, os carros não passavam.`, why: `«Portanto» apresenta a segunda frase como consequência da primeira. Conclusivos do DT: por consequência, logo, portanto.` },
        { tag: "Dentro da frase", ex: `Os bois pararam <b>porque</b> a lama lhes chegava ao ventre.`, why: `A conjunção que liga uma oração subordinada à principal também conta como elo interfrásico: explicita a causa. Não é um pronome nem uma concordância.` },
      ],
      tips: [
        `Três grupos do DT para memorizar: aditivos («além disso», «igualmente»), conclusivos («logo», «portanto», «por consequência»), contrastivos («contudo», «todavia», «não obstante»).`,
        `O conector não substitui um nome. Se a palavra retoma «Mafra» ou «Baltasar», é referencial ou lexical, mesmo que esteja entre frases.`,
        `Também contam as conjunções que ligam orações («porque», «embora», «quando», «mas»). O Programa diz «uso de conectores», sem os limitar aos advérbios.`,
      ],
    },
    {
      id: "c-temporal", t: "Temporal",
      def: [
        { src: PMP + ", 12.º ano", txt: `d) temporal (expressões adverbiais ou preposicionais com valor temporal; correlação entre os tempos verbais).` },
        { src: DT + ", «Tempo»", txt: `A localização temporal pode ser estabelecida em função do momento em que um enunciado é produzido (funcionando deicticamente), ou em função de um valor temporal expresso que é tomado como ponto de referência ou perspectiva (funcionando anaforicamente). Através desta categoria, é possível estabelecer relações de ordem cronológica de simultaneidade, anterioridade ou posterioridade face ao tempo que é tomado como referência.` },
      ],
      exp: `A coesão temporal ordena os acontecimentos. Faz-se de duas maneiras, que o Programa junta: expressões de tempo («naquela manhã», «ao anoitecer», «no dia seguinte») e a correlação dos tempos verbais (o que é anterior, simultâneo ou posterior ao ponto de referência). No relato, esse ponto está muitas vezes no texto, não no momento em que falamos.`,
      examples: [
        { tag: "Expressões e tempos", ex: `<b>Naquela manhã</b>, quando o padre chegou à quinta, Blimunda já <b>tinha partido</b>; só <b>regressou</b> <b>ao anoitecer</b>.`, why: `«Naquela manhã» e «ao anoitecer» situam os factos. «Tinha partido» (mais-que-perfeito) é anterior à chegada; «regressou» é posterior.` },
        { tag: "Anterioridade", ex: `Quando Baltasar entrou, os pedreiros já <b>tinham erguido</b> a parede.`, why: `O mais-que-perfeito marca o que aconteceu antes do pretérito «entrou». A correlação, só por si, é coesão temporal.` },
        { tag: "Posterioridade", ex: `O padre prometeu que a máquina <b>voaria</b> na primavera.`, why: `O condicional «voaria» situa o voo depois da promessa, que é o ponto de referência do relato.` },
        { tag: "Não confundir", ex: `«<b>Amanhã</b> terei a asa pronta», disse Baltasar.`, why: `«Amanhã» conta a partir do dia em que Baltasar fala. É deítico temporal. «No dia seguinte», num relato, seria anafórico: contaria a partir de um dia já dito no texto.` },
      ],
      tips: [
        `Dois instrumentos: as expressões («naquela manhã», «três dias depois») e os tempos (mais-que-perfeito = anterior; pretérito = o ponto de referência do relato; condicional = posterior).`,
        `No relato, «na véspera» e «no dia seguinte» são anafóricos: o dia de referência está no texto. «Ontem» e «amanhã» são deíticos: o dia de referência é o dia em que se fala.`,
        `Uma sequência incoerente de tempos («prometeu que a máquina voou ontem no futuro») quebra a coesão temporal, mesmo que cada frase, isolada, esteja certa.`,
      ],
    },
  ],
};
