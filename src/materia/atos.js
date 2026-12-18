// Atos ilocutórios. Definições: DT 2008 (taxinomia de Searle), grafia original.
const DT = "DT 2008";

module.exports = {
  id: "atos",
  title: "Atos ilocutórios",
  intro: `Ao falar, fazemos coisas: afirmamos, pedimos, prometemos, agradecemos, nomeamos. O ato ilocutório é essa ação. Para o classificar, pergunta: <em>o que é que o locutor está a fazer com estas palavras, neste contexto?</em> O DT segue a taxinomia de Searle: assertivos, diretivos, compromissivos, expressivos e declarativos. Em cada ponto: definição oficial, vários exemplos e dicas.`,
  sections: [
    {
      id: "a-ato", head: "Visão geral", t: "Ato de fala e ato ilocutório",
      def: [
        { src: DT + ", «Acto de fala»", txt: `Produção de um enunciado num determinado contexto de interacção comunicativa, através do qual o emissor realiza ou intenta realizar uma acção, isto é, fazer algo com o enunciado produzido, sendo certo que determinadas acções – por exemplo, condenar ou absolver judicialmente, baptizar, casar, etc. – só se realizam mediante a proferição de enunciados estipulados, por quem de direito, num quadro institucional adequado.` },
        { src: DT + ", «Acto ilocutório»", txt: `Acto que consiste em realizar, ou pretender realizar, determinado objectivo (promessa, conselho, pedido, agradecimento, etc.) mediante a produção de um enunciado cujo conteúdo proposicional está marcado pela força ilocutória expressa por verbos performativos, pelo modo do verbo, pela ordem de palavras, pela entoação, por sinais de pontuação, por advérbios, por interjeições, etc., em conformidade com a intenção do emissor e num quadro contextual apropriado.` },
      ],
      exp: `Dizer uma frase é, ao mesmo tempo, produzir sons e fazer uma ação: prometer, pedir, afirmar, agradecer, condenar. Essa ação é o ato ilocutório. A força ilocutória — que ação é — marca-se pelo verbo («prometo»), pelo modo (imperativo), pela entoação, pela pontuação ou pelo contexto. O DT reparte os atos em cinco classes, as de Searle.`,
      examples: [
        { tag: "Verbo performativo", ex: `«<b>Prometo-te</b> que volto antes do inverno.»`, why: `Na 1.ª pessoa do presente, «prometer» não descreve uma promessa: faz a promessa. O verbo é performativo, uma das marcas que o DT enumera.` },
        { tag: "Modo verbal", ex: `«<b>Traz</b> as cordas.»`, why: `Não há verbo performativo. O imperativo, só por si, marca a força: o locutor procura que o outro aja. É um diretivo.` },
        { tag: "Contexto", ex: `Baltasar carrega uma trave e diz ao aprendiz que lhe tapa o caminho: «<b>Isto pesa muito.</b>»`, why: `À letra é uma afirmação. No contexto, a força predominante é um pedido. A intenção e o quadro contextual, que o DT exige, mudam o ato.` },
      ],
      tips: [
        `Classifica a ação, não a forma da frase. Uma afirmativa pode pedir; uma pergunta pode ordenar; uma exclamação pode agradecer.`,
        `Cinco classes do DT: assertivos, diretivos, compromissivos, expressivos, declarativos.`,
        `Verbos performativos típicos, na 1.ª pessoa do presente: prometo, peço, ordeno, agradeço, declaro, nomeio. Nem todo o ato os traz consigo.`,
      ],
    },
    {
      id: "a-assertivo", head: "Classes (Searle)", t: "Assertivo",
      def: [{ src: DT + ", «Acto ilocutório»", txt: `a) actos assertivos, nos quais o locutor compromete a sua responsabilidade sobre a existência de um estado de coisas e sobre a verdade da proposição enunciada (asserções, descrições, constatações, explicações, etc.).` }],
      exp: `No assertivo, o locutor apresenta um estado de coisas como verdadeiro e responsabiliza-se por essa verdade. A frase pode ser julgada verdadeira ou falsa. Descrições, constatações, explicações e asserções entram aqui. Não se pede nada ao interlocutor, não se promete uma ação futura nem se exprime, como ato principal, um sentimento.`,
      examples: [
        { tag: "Constatação", ex: `«A passarola está guardada na quinta do duque de Aveiro.»`, why: `O locutor compromete-se com um facto. A frase é verdadeira ou falsa. Não pede, não promete, não nomeia.` },
        { tag: "Descrição", ex: `«A asa esquerda tem dois palmos a mais do que a direita.»`, why: `Descrever também é assertivo: o DT inclui as descrições nesta classe. Há um estado de coisas pelo qual o locutor responde.` },
        { tag: "Explicação", ex: `«A máquina não subiu porque o vento caiu ao meio-dia.»`, why: `Explicar é apresentar como verdadeira uma razão. O DT lista as explicações entre os assertivos.` },
        { tag: "Não confundir", ex: `«Prometo que a máquina está pronta.»`, why: `Há um conteúdo que pode ser verdadeiro ou falso («está pronta»), mas a força principal é a promessa: o locutor obriga-se. O ato é compromissivo.` },
      ],
      tips: [
        `Pergunta: isto pode ser verdadeiro ou falso, e o locutor está a assumir essa verdade? Se sim, e se não faz mais nada com a frase, é assertivo.`,
        `Entram asserções, descrições, constatações e explicações. Não entrem, por si sós, as ordens, as promessas, os agradecimentos nem as sentenças.`,
        `Um assertivo pode estar ao serviço de outro ato. «Isto pesa muito», dito para que alguém saia da frente, tem a força predominante de um pedido: classifica-se esse, o indireto.`,
      ],
    },
    {
      id: "a-diretivo", t: "Diretivo",
      def: [{ src: DT + ", «Acto ilocutório»", txt: `b) actos directivos, cuja finalidade consiste em levar o interlocutor a agir de acordo com o conteúdo proposicional do acto de fala (ordens, pedidos, convites, sugestões, etc.).` }],
      exp: `No diretivo, o locutor procura que o interlocutor faça alguma coisa. O obrigado é o outro, não quem fala. Ordens, pedidos, convites, sugestões, conselhos e perguntas que pedem uma resposta são diretivos. O imperativo é a marca mais clara, mas não é a única.`,
      examples: [
        { tag: "Ordem", ex: `«Baltasar, <b>traz</b> as cordas e <b>prende</b> a vela.»`, why: `O imperativo procura uma ação do interlocutor. A finalidade é a do DT: levar o outro a agir de acordo com o que se diz.` },
        { tag: "Pedido", ex: `«<b>Podes</b> chegar-te um pouco para o lado?»`, why: `A forma é interrogativa, mas não se pergunta pela capacidade real do outro. Pede-se uma ação. Continua a ser diretivo.` },
        { tag: "Conselho", ex: `«Eu, no teu lugar, <b>não abria</b> o frasco ao sol.»`, why: `O locutor não se obriga a si: indica ao outro um comportamento. Conselhos e sugestões estão no grupo dos diretivos.` },
        { tag: "Não confundir", ex: `«Amanhã terei a asa pronta.»`, why: `A ação futura é do próprio locutor, que se compromete. Quem fica obrigado é quem fala: é compromissivo, não diretivo.` },
      ],
      tips: [
        `Diretivo: age o interlocutor. Compromissivo: age, no futuro, o próprio locutor. A pergunta «quem fica obrigado?» separa os dois.`,
        `São diretivos as ordens, os pedidos, os convites, as sugestões, os conselhos e as perguntas que pedem resposta («Que horas são?»).`,
        `«Podes fechar a porta?» quase nunca pergunta se a pessoa é capaz. É um pedido: diretivo indireto.`,
      ],
    },
    {
      id: "a-compromissivo", t: "Compromissivo",
      def: [{ src: DT + ", «Acto ilocutório»", txt: `c) actos compromissivos, nos quais o locutor se obriga a adoptar um determinado comportamento futuro (promessas, juramentos, ameaças, etc.).` }],
      exp: `No compromissivo, quem fala obriga-se a um comportamento futuro seu. Promessas, juramentos, ofertas que vinculam e ameaças entram aqui. A diferença para o diretivo é a pessoa obrigada: no compromissivo é o locutor; no diretivo é o interlocutor.`,
      examples: [
        { tag: "Promessa", ex: `«<b>Amanhã terei</b> a asa pronta, palavra de soldado.»`, why: `Baltasar compromete-se com uma ação futura sua. «Palavra de soldado» reforça o vínculo. Não pede nada a Blimunda.` },
        { tag: "Juramento", ex: `«<b>Juro</b> que ninguém ouvirá o segredo da minha boca.»`, why: `«Jurar», na 1.ª pessoa do presente, é performativo. O DT lista os juramentos entre os compromissivos.` },
        { tag: "Ameaça", ex: `«Se voltas a abrir o frasco, <b>conto tudo</b> ao padre.»`, why: `A ameaça também obriga o locutor a uma ação futura, em regra desfavorável ao outro. O DT inclui-a nesta classe, ao lado das promessas.` },
        { tag: "Não confundir", ex: `«<b>Não abras</b> o frasco.»`, why: `A ação pedida é do interlocutor. O locutor não se vincula a um comportamento seu. É diretivo.` },
      ],
      tips: [
        `Teste: depois da frase, o locutor ficou obrigado a fazer (ou a não fazer) alguma coisa? Se sim, é compromissivo.`,
        `Promessa, juramento e ameaça são os três nomes do DT. A ameaça não é diretivo: quem se compromete a agir é quem ameaça.`,
        `«Prometo que voltas cedo» é estranho precisamente porque uma promessa vincula quem fala, não o outro. Para obrigar o outro, usa-se um diretivo.`,
      ],
    },
    {
      id: "a-expressivo", t: "Expressivo",
      def: [{ src: DT + ", «Acto ilocutório»", txt: `d) actos expressivos, nos quais o locutor exprime o seu estado psicológico em relação ao estado de coisas especificado no conteúdo proposicional (agradecimentos, congratulações, condolências, desculpas, etc.).` }],
      exp: `No expressivo, o locutor manifesta um estado psicológico acerca de um facto, em regra já conhecido: agradece, elogia, pede desculpa, lamenta, felicita, dá os pêsames. Não informa (o facto não está em causa), não pede uma ação nem se compromete com uma. A exclamação é uma marca frequente, não obrigatória.`,
      examples: [
        { tag: "Elogio", ex: `«<b>Que bela asa fizeste!</b>»`, why: `Blimunda não informa Baltasar de que a asa existe: manifesta admiração. O facto está pressuposto. É um elogio, ato expressivo.` },
        { tag: "Agradecimento", ex: `«<b>Obrigado</b> por teres guardado o frasco.»`, why: `«Obrigado» exprime gratidão por um facto já ocorrido. O DT lista os agradecimentos nesta classe.` },
        { tag: "Desculpa", ex: `«<b>Peço desculpa</b> por ter chegado depois do sino.»`, why: `A desculpa exprime pesar em relação a um facto passado do próprio locutor. Não é uma promessa de chegar a horas no futuro.` },
        { tag: "Não confundir", ex: `«A asa ficou torta dois palmos.»`, why: `Isto responsabiliza o locutor pela verdade de uma descrição. Pode magoar, mas o ato é assertivo. O expressivo correspondente seria «Lamento que a asa tenha ficado torta».` },
      ],
      tips: [
        `Lista útil: agradecer, felicitar, elogiar, pedir desculpa, lamentar, dar os pêsames, dar as boas-vindas.`,
        `O facto de que se fala costuma ser pressuposto, não noticiado. «Obrigado por teres vindo» não informa que a pessoa veio: agradece isso.`,
        `Uma exclamação não chega para haver expressivo. «Que tarde que é!» pode ser, no contexto, um pedido para ir embora (diretivo indireto).`,
      ],
    },
    {
      id: "a-declarativo", t: "Declarativo",
      def: [{ src: DT + ", «Acto ilocutório»", txt: `e) actos declarativos, nos quais o locutor, mediante a realização com êxito de um acto de fala, modifica o estado de coisas do mundo ou cria um novo estado de coisas (baptismos, casamentos, nomeações, demissões, condenações, etc.).` }],
      exp: `No declarativo, dizer é fazer acontecer: a frase, proferida por quem tem autoridade, no quadro institucional certo, altera a realidade. Batizar, casar, nomear, demitir, condenar, absolver, inaugurar. Fora desse quadro, as mesmas palavras não produzem o efeito. Não basta a intenção do locutor.`,
      examples: [
        { tag: "Condenação", ex: `O inquisidor, no auto-de-fé: «<b>Declaro-te condenada</b> ao degredo.»`, why: `Dita por quem de direito, na cerimónia própria, a frase muda o estatuto da pessoa: passa a estar condenada. É o exemplo de tipo que o DT dá (condenar, absolver).` },
        { tag: "Nomeação", ex: `O rei, perante a corte: «<b>Nomeio-te</b> mestre da obra de Mafra.»`, why: `«Nomear» na 1.ª pessoa, dito pela autoridade competente, cria um estado de coisas novo. O interlocutor passa a ser mestre.` },
        { tag: "Quadro que falha", ex: `Um espectador, no meio da praça, grita: «<b>Declaro-te condenada</b> ao degredo.»`, why: `As palavras são as mesmas, mas falta «quem de direito» e o «quadro institucional adequado» de que fala a entrada «Acto de fala». O ato declarativo não se realiza.` },
        { tag: "Não confundir", ex: `«O inquisidor declarou-a condenada ao degredo.»`, why: `Isto relata um ato feito por outro. Quem fala descreve um facto e responsabiliza-se pela verdade: é assertivo. O declarativo seria o inquisidor a dizê-lo.` },
      ],
      tips: [
        `Declarativo: a frase, dita pela pessoa certa no quadro certo, muda o mundo (casar, batizar, nomear, demitir, condenar, absolver).`,
        `Se qualquer pessoa pode dizer a frase com o mesmo efeito, não é declarativo. «Prometo» funciona na boca de qualquer locutor; «condeno-te» não.`,
        `Contar que alguém foi nomeado é assertivo. Nomear, na cerimónia, é declarativo.`,
      ],
    },
    {
      id: "a-indireto", head: "Diretos e indiretos", t: "Atos de fala indiretos",
      def: [
        { src: DT + ", «Acto de fala directo»", txt: `Os actos de fala directos prototípicos são aqueles em que se empregam de modo explícito verbos performativos ou realizativos (pedir, exigir, ordenar, renunciar, etc.), realizando portanto o locutor o acto ilocutório designado pelo verbo performativo […].` },
        { src: DT + ", «Acto de fala indirecto»", txt: `Os actos de fala indirectos são aqueles em que um enunciado, na sua estrutura gramatical, na sua literalidade, veicula […] um acto ilocutório secundário, identificado com um enunciado literal, e através deste, à luz de factores contextuais, […] por inferência, […] veicula um acto ilocutório primário – um pedido, uma promessa, uma ameaça, etc. – que exprime a verdadeira intenção do locutor. O enunciado constativo "Já é muito tarde" […] pode ser dito e interpretado como um acto de fala indirecto […] para pedir ou ordenar às crianças que se retirem para dormir.` },
      ],
      exp: `No ato direto, a forma coincide com a força: «Peço-te que saias» é um pedido, e diz que o é. No ato indireto, a forma veicula um ato literal (muitas vezes um assertivo ou uma pergunta) e, pelo contexto, infere-se outro ato, que é o que o locutor quer mesmo fazer. Classifica-se o ato predominante no contexto, não a forma da frase.`,
      examples: [
        { tag: "O exemplo do DT", ex: `À noite, junto da fogueira, Blimunda diz a Baltasar: «<b>Já é muito tarde.</b>»`, why: `À letra, constata uma hora (assertivo). No contexto, pede ou sugere que se recolham, como no exemplo do DT: mandar as crianças dormir. O ato primário é diretivo.` },
        { tag: "Afirmação que pede", ex: `Baltasar carrega uma trave e o aprendiz está à frente. Baltasar diz: «<b>Isto pesa muito.</b>»`, why: `O ato literal é assertivo. O ato primário, inferido, é um pedido: sai da frente, ou ajuda. Classifica-se o predominante: diretivo indireto.` },
        { tag: "Pergunta que pede", ex: `«<b>Podes</b> fechar a porta da oficina?»`, why: `À letra, pergunta-se por uma capacidade. A intenção é um pedido. Diretivo indireto: a forma é interrogativa, a força não é.` },
        { tag: "Direto correspondente", ex: `«<b>Peço-te</b> que feches a porta.»`, why: `O verbo performativo nomeia o ato. Forma e força coincidem: é um diretivo direto. Não é preciso inferir.` },
      ],
      tips: [
        `Classifica sempre o ato ilocutório predominante no contexto. «Já é muito tarde» dito para ir dormir não se classifica como assertivo.`,
        `Indireto frequente: uma pergunta sobre capacidade («podes», «podias») ou uma constatação («está frio», «isto pesa») usadas para pedir.`,
        `Direto prototípico, segundo o DT: verbo performativo explícito («peço», «ordeno», «prometo») na 1.ª pessoa do presente.`,
      ],
    },
  ],
};
