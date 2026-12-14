// Matéria de referência. As definições citam fontes oficiais:
//   DT  — Dicionário Terminológico (DGE, 2008), grafia original.
//   PMP — Programa e Metas Curriculares de Português, Ensino Secundário (DGE, 2014).
// Cada secção: { id, t, head?, def: [{src, txt}], ex, exp, tip? }.
// O id da secção é usado nas questões (campo "refs").

const DT = "DT 2008";
const PMP = "Programa e Metas, Secundário";

module.exports = [
  {
    id: "funcoes",
    title: "Funções sintáticas",
    intro: `Uma função sintática é o papel que um constituinte desempenha na frase. A pergunta-chave é quase sempre a mesma: <em>este constituinte é selecionado (exigido) por um verbo, nome ou adjetivo?</em> Se é, é um complemento; se não é, é um modificador.`,
    sections: [
      {
        id: "f-sujeito", head: "Ao nível da frase", t: "Sujeito (simples e composto)",
        def: [
          { src: DT + ", «Sujeito»", txt: `Função sintáctica desempenhada pelo constituinte da frase que controla a concordância verbal. Grupos nominais e orações subordinadas substantivas podem desempenhar a função sintáctica de sujeito.` },
          { src: DT + ", «Sujeito composto»", txt: `Sujeito constituído por uma coordenação de grupos nominais, de orações, de pronomes ou de combinações destas categorias. A este contrapõe-se o sujeito simples.` },
        ],
        ex: `<b>Baltasar e Blimunda</b> partiram para Mafra ao amanhecer.`,
        exp: `O verbo está no plural («partiram») porque concorda com o constituinte destacado: é esse constituinte que controla a concordância, logo é o sujeito. O teste do pronome confirma-o: «<i>Eles</i> partiram para Mafra». Como é formado por dois grupos nominais coordenados por «e», é um sujeito <b>composto</b>; em «Baltasar partiu» o sujeito seria <b>simples</b>.`,
        tip: `O sujeito nem sempre está antes do verbo: em «Chegaram <b>os bois de Pero Pinheiro</b>», o sujeito vem depois e continua a controlar a concordância. Quando o sujeito é uma oração completiva, substitui-se por «isso»: «É verdade [que a máquina voou]» → «Isso é verdade».`,
      },
      {
        id: "f-sujeito-nulo", t: "Sujeito nulo: subentendido e indeterminado",
        def: [
          { src: DT + ", «Sujeito nulo»", txt: `Sujeito sem realização lexical. […] O sujeito nulo pode não ter qualquer interpretação, […] sendo neste caso designado de expletivo; pode ser interpretado como tendo um referente específico que é recuperado através da flexão verbal, através de um processo anafórico ou contextualmente, sendo neste caso designado de subentendido; pode ainda ter como referente uma entidade não específica, parafraseável por "alguém", sendo neste caso designado de indeterminado.` },
        ],
        ex: `<b>Guardámos</b> o segredo da passarola. · <b>Dizem</b> que a máquina voou sobre Lisboa.`,
        exp: `Em nenhuma das frases o sujeito está escrito. Na primeira, a terminação «-ámos» permite recuperar um referente preciso — «nós» —, por isso o sujeito é <b>nulo subentendido</b>. Na segunda, «Dizem» não aponta para ninguém em concreto: equivale a «alguém diz», por isso o sujeito é <b>nulo indeterminado</b>.`,
        tip: `Com verbos meteorológicos e com «haver» impessoal («Choveu toda a noite», «Há pedras na estrada»), o sujeito nulo não tem interpretação: é <b>expletivo</b>.`,
      },
      {
        id: "f-predicado", t: "Predicado",
        def: [{ src: DT + ", «Predicado»", txt: `Função sintáctica desempenhada pelo grupo verbal.` }],
        ex: `O rei <b>inspecionou as obras do convento ao fim da tarde</b>.`,
        exp: `O predicado não é só o verbo: é todo o grupo verbal, isto é, o verbo «inspecionou» com os constituintes que dele dependem («as obras do convento», «ao fim da tarde»). Fica de fora apenas o sujeito, «O rei».`,
      },
      {
        id: "f-vocativo", t: "Vocativo",
        def: [{ src: DT + ", «Vocativo»", txt: `Função sintáctica desempenhada por um constituinte que não controla a concordância verbal e que é utilizada em contextos de chamamento ou interpelação do interlocutor. O vocativo ocorre muito frequentemente em frases imperativas, interrogativas e exclamativas.` }],
        ex: `<b>Blimunda</b>, guarda bem este frasco!`,
        exp: `«Blimunda» serve para chamar a interlocutora. Não é o sujeito: o verbo «guarda» está na 2.ª pessoa do singular e concorda com um sujeito nulo, «tu». Vocativo e sujeito podem até coexistir: «Blimunda, guarda <i>tu</i> o frasco». Na escrita, o vocativo é sempre isolado por vírgula.`,
        tip: `Ao identificar o interlocutor, o vocativo funciona também como deítico pessoal.`,
      },
      {
        id: "f-mod-frase", t: "Modificador da frase",
        def: [{ src: DT + ", «Modificador»", txt: `Função sintáctica desempenhada por constituintes não seleccionados por nenhum elemento do grupo sintáctico de que fazem parte. Por não serem seleccionados, a sua omissão geralmente não afecta a gramaticalidade de uma frase. Os modificadores podem relacionar-se com frases ou orações, constituintes verbais ou nominais. […] [Felizmente], vou ficar em casa.` }],
        ex: `<b>Felizmente</b>, a passarola levantou voo.`,
        exp: `«Felizmente» não diz <i>como</i> a passarola voou: exprime a avaliação do locutor sobre todo o acontecimento. Não é exigido por nenhuma palavra (sem ele, a frase continua correta) e não pertence ao grupo verbal; aparece destacado por vírgula, à margem da frase. Por isso é <b>modificador da frase</b>.`,
        tip: `Compara: «A passarola levantou voo <b>lentamente</b>» — aqui o advérbio diz como decorreu a ação, por isso é modificador do grupo verbal.`,
      },
      {
        id: "f-cd", head: "Dentro do grupo verbal", t: "Complemento direto",
        def: [{ src: DT + ", «Complemento directo»", txt: `Complemento seleccionado pelo verbo, que pode ter uma das seguintes formas: - grupo nominal substituível por um pronome pessoal acusativo ("o", "a", "os" ou "as"); - oração subordinada substantiva substituível pelo pronome demonstrativo átono "o".` }],
        ex: `D. João V prometeu <b>um convento</b> aos franciscanos.`,
        exp: `O verbo «prometer» exige que se diga <i>o que</i> se promete. O constituinte «um convento» é um grupo nominal sem preposição e pode ser substituído por «o»: «D. João V prometeu-<b>o</b> aos franciscanos». A substituição pelo pronome acusativo (o, a, os, as) é o teste que identifica o <b>complemento direto</b>.`,
        tip: `Se o complemento for uma oração, o teste é o mesmo: «O padre disse [que a máquina voaria]» → «O padre disse-<b>o</b>».`,
      },
      {
        id: "f-ci", t: "Complemento indireto",
        def: [{ src: DT + ", «Complemento indirecto»", txt: `Complemento seleccionado pelo verbo, que tem a forma de grupo preposicional e pode ser substituído pelo pronome pessoal na sua forma dativa ("lhe" / "lhes").` }],
        ex: `O padre entregou os desenhos <b>a Baltasar</b>.`,
        exp: `«Entregar» exige que se diga a quem se entrega. «A Baltasar» é um grupo preposicional e pode ser substituído por «lhe»: «O padre entregou-<b>lhe</b> os desenhos». Selecionado pelo verbo + substituível por «lhe/lhes» = <b>complemento indireto</b>.`,
      },
      {
        id: "f-obliquo", t: "Complemento oblíquo",
        def: [{ src: DT + ", «Complemento oblíquo»", txt: `Complemento seleccionado pelo verbo, que pode ter uma das seguintes formas: - grupo preposicional que não é substituível pelo pronome pessoal na sua forma dativa ("lhe" / "lhes"). - grupo adverbial. - a coordenação de qualquer uma destas formas. (i) O João foi [a Nova Iorque]. *O João foi-lhe.` }],
        ex: `Baltasar gostava <b>de Blimunda</b>. · Os homens foram <b>a Pero Pinheiro</b>.`,
        exp: `«Gostar» e «ir» exigem um complemento com preposição — «Baltasar gostava» ou «Os homens foram» ficam incompletos neste sentido. Mas, ao contrário do indireto, o constituinte não pode ser substituído por «lhe»: *«Baltasar gostava-lhe», *«Os homens foram-lhe». Selecionado pelo verbo + <i>não</i> substituível por «lhe» = <b>complemento oblíquo</b>.`,
        tip: `O oblíquo também pode ser um advérbio selecionado: «Baltasar mora <b>ali</b>».`,
      },
      {
        id: "f-agente", t: "Complemento agente da passiva",
        def: [{ src: DT + ", «Complemento agente da passiva»", txt: `Função sintáctica desempenhada por um grupo preposicional presente numa frase passiva, que corresponde ao sujeito na frase activa com o mesmo significado.` }],
        ex: `A passarola foi construída <b>por Baltasar</b>.`,
        exp: `A frase está na voz passiva («foi construída» = ser + particípio). Passando para a ativa, «por Baltasar» torna-se o sujeito: «<i>Baltasar</i> construiu a passarola». Por isso é <b>complemento agente da passiva</b>.`,
      },
      {
        id: "f-pred-sujeito", t: "Predicativo do sujeito",
        def: [{ src: DT + ", «Predicativo do sujeito»", txt: `Função sintáctica desempenhada pelo constituinte que ocorre em frases com verbos copulativos, que predica algo acerca do sujeito. O predicativo do sujeito pode ser um grupo nominal, um grupo adjectival, um grupo preposicional ou um grupo adverbial.` }],
        ex: `Depois da partida de Baltasar, Blimunda ficou <b>pensativa</b>.`,
        exp: `«Ficar» é aqui um verbo copulativo: não descreve uma ação, liga o sujeito a uma propriedade. «Pensativa» diz algo sobre Blimunda e concorda com ela em género e número (seria «pensativo» se falássemos de Baltasar). É <b>predicativo do sujeito</b>.`,
        tip: `Verbos copulativos mais frequentes: ser, estar, ficar, parecer, permanecer, continuar, andar, tornar-se.`,
      },
      {
        id: "f-pred-cd", t: "Predicativo do complemento direto",
        def: [{ src: DT + ", «Predicativo do complemento directo»", txt: `Função sintáctica desempenhada pelo constituinte seleccionado por um verbo transitivo predicativo que predica algo acerca do complemento directo. Neste caso, complemento e predicativo do complemento directo formam o que se pode chamar uma predicação complexa, parafraseável por uma oração completiva finita. […] Achar, chamar, considerar, julgar, tratar, eleger, nomear...` }],
        ex: `O rei considerou o projeto <b>grandioso</b>.`,
        exp: `«Considerar» seleciona um complemento direto («o projeto») e uma propriedade atribuída a esse complemento («grandioso»). A paráfrase proposta pelo DT confirma a análise: «O rei considerou <i>que o projeto era grandioso</i>». «Grandioso» é <b>predicativo do complemento direto</b>.`,
      },
      {
        id: "f-mod-gv", t: "Modificador do grupo verbal",
        def: [{ src: DT + ", «Modificador»", txt: `Função sintáctica desempenhada por constituintes não seleccionados por nenhum elemento do grupo sintáctico de que fazem parte. […] Os modificadores podem ter diferentes formas e diferentes valores semânticos. […] A Ana cantou [naquela sala]. A Ana cantou [naquele dia]. A Ana cantou [daquela maneira].` }],
        ex: `Baltasar estudou o desenho <b>durante a pausa</b>.`,
        exp: `«Durante a pausa» acrescenta uma circunstância de tempo à ação, mas não é exigido por «estudar»: sem ele, «Baltasar estudou o desenho» continua completa. Como pertence ao grupo verbal (diz respeito à ação de estudar), é <b>modificador do grupo verbal</b>.`,
        tip: `A diferença para o oblíquo é a seleção: «Baltasar foi <b>a Mafra</b>» (oblíquo, exigido por «ir») × «Baltasar trabalhou <b>em Mafra</b>» (modificador, não exigido por «trabalhar»).`,
      },
      {
        id: "f-cn", head: "Dentro do grupo nominal e adjetival", t: "Complemento do nome",
        def: [{ src: DT + ", «Complemento do nome»", txt: `Complemento seleccionado por um nome. O complemento do nome pode ser um grupo preposicional (oracional ou não oracional) ou, menos frequentemente, um grupo adjectival. […] Os complementos do nome são sempre de preenchimento opcional. […] [A construção [do edifício]] parece-me difícil.` }],
        ex: `A construção <b>do convento</b> durou décadas.`,
        exp: `«Construção» é um nome que vem de «construir», e quem constrói constrói <i>alguma coisa</i>: o nome herda essa exigência. «Do convento» corresponde ao complemento direto de «construir o convento». É, por isso, selecionado pelo nome — <b>complemento do nome</b> —, embora possa ser omitido («A construção durou décadas»).`,
        tip: `Nomes que costumam ter complemento: derivados de verbos (construção, entrega, medo de…), nomes de parentesco e de parte (o filho <i>de</i>…, a asa <i>da passarola</i>) e nomes como «ideia», «desejo», «certeza» seguidos de oração.`,
      },
      {
        id: "f-cadj", t: "Complemento do adjetivo",
        def: [{ src: DT + ", «Complemento do adjectivo»", txt: `Complemento seleccionado por um adjectivo. O complemento do adjectivo pode ser um grupo preposicional (oracional ou não oracional). Os complementos do adjectivo são, muitas vezes, de preenchimento opcional.` }],
        ex: `Blimunda estava orgulhosa <b>do trabalho de Baltasar</b>.`,
        exp: `O adjetivo «orgulhosa» pede um complemento — está-se orgulhoso <i>de alguma coisa</i>. O grupo preposicional depende desse adjetivo, não do verbo «estar». É <b>complemento do adjetivo</b>. Também pode ser uma oração: «convicto <i>de que a máquina voaria</i>».`,
      },
      {
        id: "f-mod-restritivo", t: "Modificador restritivo do nome",
        def: [{ src: DT + ", «Modificador restritivo»", txt: `Modificador do nome que limita, i.e., restringe a referência do nome que modifica. Os elementos que podem funcionar como modificadores restritivos do nome podem ser grupos adjectivais, grupos preposicionais ou orações subordinadas adjectivas. […] Na escrita, os modificadores restritivos não podem ser separados por vírgulas dos nomes a que se referem.` }],
        ex: `As pedras <b>de Pero Pinheiro</b> chegaram a Mafra em carros de bois.`,
        exp: `«De Pero Pinheiro» delimita o conjunto de que se fala: não são todas as pedras, só as que vieram de Pero Pinheiro. Não é exigido por «pedras» (não é complemento) e está colado ao nome, sem vírgulas. É <b>modificador restritivo do nome</b>.`,
      },
      {
        id: "f-mod-apositivo", t: "Modificador apositivo do nome",
        def: [{ src: DT + ", «Modificador apositivo»", txt: `Modificador do nome que não restringe a referência do nome que modifica. Os elementos que podem funcionar como modificadores apositivos são, tipicamente, grupos nominais ou orações relativas explicativas. […] Na escrita, os modificadores apositivos são sempre separados por vírgulas dos nomes a que se referem.` }],
        ex: `O padre Bartolomeu, <b>o Voador</b>, escondeu a passarola numa quinta.`,
        exp: `«O Voador» acrescenta informação sobre o padre Bartolomeu, mas não ajuda a identificá-lo — sabemos de quem se fala com ou sem ele. Está entre vírgulas. É <b>modificador apositivo do nome</b>.`,
      },
    ],
  },

  {
    id: "oracoes",
    title: "Orações subordinadas",
    intro: `As orações subordinadas classificam-se pela função que desempenham dentro da frase: ocupam o lugar de um nome (substantivas), de um adjetivo (adjetivas) ou de um advérbio (adverbiais). Classificar uma oração é, no fundo, perguntar que lugar ela ocupa.`,
    sections: [
      {
        id: "o-subordinada", head: "Visão geral", t: "Oração subordinada",
        def: [{ src: DT + ", «Oração subordinada»", txt: `Oração, contida numa frase complexa, que desempenha uma função sintáctica na frase em que se encontra. As orações subordinadas podem desempenhar a função sintáctica de sujeito, complemento ou modificador (da frase, do grupo verbal ou do nome). Segundo o tipo de função sintáctica que desempenham, as subordinadas podem ser classificadas como substantivas, adjectivas ou adverbiais.` }],
        ex: `O padre disse <b>que a máquina voaria</b>. · A máquina <b>que o padre desenhou</b> voou. · <b>Quando o sol nasceu</b>, partiram.`,
        exp: `A primeira oração destacada ocupa o lugar de um nome (é o que o padre disse — complemento direto): é <b>substantiva</b>. A segunda modifica o nome «máquina», como faria um adjetivo («a máquina <i>desenhada</i>»): é <b>adjetiva</b>. A terceira situa a ação no tempo, como faria um advérbio («<i>Cedo</i>, partiram»): é <b>adverbial</b>.`,
      },
      {
        id: "o-completiva", head: "Substantivas", t: "Substantiva completiva",
        def: [{ src: DT + ", «Oração subordinada substantiva completiva»", txt: `Oração subordinada substantiva que é sujeito ou complemento de um verbo, nome ou adjectivo, podendo ser introduzida pelas conjunções subordinativas completivas "que", "se" e "para". As subordinadas substantivas completivas podem ser finitas ou não finitas, consoante o verbo se encontre numa forma verbal finita ou não finita.` }],
        ex: `O padre Bartolomeu afirmou <b>que precisava de mais tempo</b>.`,
        exp: `A oração completa o verbo «afirmar» (afirma-se <i>alguma coisa</i>) e pode ser substituída pelo pronome «o»: «O padre afirmou-<b>o</b>» — é complemento direto. O «que» é uma conjunção: não retoma nenhum nome anterior. Oração introduzida por conjunção completiva que é sujeito ou complemento = <b>substantiva completiva</b>.`,
        tip: `O «que» completivo não tem antecedente nem função sintática dentro da oração; o «que» relativo tem antecedente e desempenha uma função. «Se» também introduz completivas: «Perguntou <b>se a passarola voaria</b>».`,
      },
      {
        id: "o-subst-relativa", t: "Substantiva relativa",
        def: [{ src: DT + ", «Oração subordinada substantiva relativa»", txt: `Oração subordinada substantiva que é introduzida por pronomes relativos como os listados em (i) e que pode ocorrer no mesmo contexto em que ocorrem constituintes que desempenham as funções sintácticas de sujeito, de complemento directo, de complemento indirecto, de complemento oblíquo e de modificador do grupo verbal. […] (i) quem, o que, onde, quanto.` }],
        ex: `Blimunda protegia <b>quem precisava dela</b>.`,
        exp: `A oração começa por um relativo («quem») mas <i>não tem antecedente</i>: não há nenhum nome antes que ela modifique. Ocupa o lugar de um grupo nominal — «Blimunda protegia <i>essas pessoas</i>» — e funciona como complemento direto de «protegia». É <b>substantiva relativa</b>.`,
        tip: `Teste: se consegues substituir a oração por um grupo nominal («essa pessoa», «esse lugar»), é substantiva relativa; se ela está a modificar um nome que vem antes, é adjetiva relativa.`,
      },
      {
        id: "o-restritiva", head: "Adjetivas relativas", t: "Adjetiva relativa restritiva",
        def: [{ src: DT + ", «Oração subordinada adjectiva relativa restritiva»", txt: `Oração subordinada adjectiva relativa […] que tem a função de restringir a informação dada sobre o antecedente, ou seja, de identificar a parte ou a entidade precisa do domínio denotado pelo antecedente. As relativas restritivas desempenham a função sintáctica de modificador restritivo.` }],
        ex: `Os bois <b>que vinham de mais longe</b> chegaram exaustos.`,
        exp: `A oração modifica o antecedente «os bois» e identifica uma parte desse conjunto: só os que vinham de mais longe chegaram exaustos — os outros não. Não há vírgulas. É <b>relativa restritiva</b> e funciona como <b>modificador restritivo do nome</b>.`,
      },
      {
        id: "o-explicativa", t: "Adjetiva relativa explicativa",
        def: [{ src: DT + ", «Oração subordinada adjectiva relativa explicativa»", txt: `Oração subordinada adjectiva relativa […] que contribui com informação adicional sobre o antecedente. Nas frases com relativas explicativas, a denotação do antecedente do pronome relativo é a mesma, independentemente da presença da relativa […]. As relativas explicativas desempenham a função sintáctica de modificadores apositivos. Algumas relativas explicativas são introduzidas por um pronome relativo que retoma semanticamente o conteúdo de uma frase, desempenhando, nesses casos, a função de modificadores da frase.` }],
        ex: `Blimunda, <b>que via por dentro das pessoas</b>, recolhia as vontades.`,
        exp: `Sem a oração, continuamos a saber de quem se fala: ela só acrescenta informação. Por isso aparece entre vírgulas. É <b>relativa explicativa</b> e funciona como <b>modificador apositivo do nome</b>.`,
        tip: `Caso especial: «A passarola voou, <b>o que espantou toda a gente</b>» — «o que» retoma a frase inteira, por isso a relativa é <b>modificador da frase</b>.`,
      },
      {
        id: "o-relativo-funcao", t: "Função sintática do pronome relativo",
        def: [{ src: DT + ", «Oração subordinada adjectiva relativa»", txt: `Oração subordinada adjectiva que é introduzida por um pronome relativo associado a um antecedente. Os pronomes relativos não têm referência autónoma e é a relação com o antecedente que permite a identificação do seu referente. […] Os alunos [a quem negaram explicações] têm o direito de repetir os exames. ("os alunos" é o antecedente do pronome relativo "quem")` }],
        ex: `O homem <b>a quem</b> o padre confiou o segredo era Baltasar.`,
        exp: `Como o relativo representa o antecedente, basta trocá-lo pelo antecedente dentro da oração: «o padre confiou o segredo <i>ao homem</i>». Agora testa: «o padre confiou-<i>lhe</i> o segredo» — substituível por «lhe». Logo, «a quem» é <b>complemento indireto</b> na oração relativa.`,
        tip: `Método em três passos: (1) isola a relativa; (2) substitui o relativo pelo antecedente; (3) classifica a função na frase que obtiveste. «A obra <b>em que</b> trabalhavam» → «trabalhavam <i>na obra</i>» → modificador do grupo verbal.`,
      },
      {
        id: "o-causal", head: "Adverbiais", t: "Adverbial causal",
        def: [{ src: DT + ", «Oração subordinada adverbial causal»", txt: `Subordinada adverbial que exprime a razão, o motivo (a causa) do evento descrito na subordinante ou que apresenta uma justificação para o que é expresso na subordinante. As subordinadas causais podem ser finitas ou não finitas.` }],
        ex: `<b>Como chovia há três dias</b>, os bois não conseguiam avançar.`,
        exp: `A oração apresenta o motivo de os bois não avançarem: a chuva. «Como», em posição inicial e com este valor, equivale a «porque». É <b>adverbial causal</b>.`,
      },
      {
        id: "o-final", t: "Adverbial final",
        def: [{ src: DT + ", «Oração subordinada adverbial final»", txt: `Subordinada adverbial que exprime o propósito, a intenção (finalidade) da realização da situação descrita na subordinante. As subordinadas finais podem ser finitas ou não finitas.` }],
        ex: `Blimunda comia pão de manhã <b>para não ver por dentro das pessoas</b>.`,
        exp: `A oração indica com que objetivo Blimunda come antes de abrir os olhos. Tem o verbo no infinitivo («ver»), por isso é não finita. É <b>adverbial final não finita</b>.`,
      },
      {
        id: "o-temporal", t: "Adverbial temporal",
        def: [{ src: DT + ", «Oração subordinada adverbial temporal»", txt: `Subordinada adverbial que estabelece a referência temporal em relação à qual a subordinante é interpretada. As subordinadas temporais podem ser finitas ou não finitas.` }],
        ex: `<b>Quando o sino tocou</b>, os homens pousaram as ferramentas.`,
        exp: `A oração fixa o momento em relação ao qual se situa a ação de pousar as ferramentas. É <b>adverbial temporal</b>. Na versão não finita: «<b>Ao tocar o sino</b>, os homens pousaram as ferramentas».`,
      },
      {
        id: "o-concessiva", t: "Adverbial concessiva",
        def: [{ src: DT + ", «Oração subordinada adverbial concessiva»", txt: `Subordinada adverbial que transmite uma ideia de contraste face a um pressuposto expresso ou implícito na subordinante. Estas subordinadas podem ter valores factuais ou condicionais.` }],
        ex: `<b>Embora estivesse exausto</b>, Baltasar continuou a puxar a pedra.`,
        exp: `Esperaríamos que alguém exausto parasse; a oração apresenta um obstáculo que, afinal, não impede a ação. Esse contraste com o esperado é o valor concessivo. É <b>adverbial concessiva</b>.`,
        tip: `Ao contrário da coordenada adversativa («Estava exausto, <i>mas</i> continuou»), a concessiva pode ser anteposta — é esse o teste do DT.`,
      },
      {
        id: "o-condicional", t: "Adverbial condicional",
        def: [{ src: DT + ", «Oração subordinada adverbial condicional»", txt: `Subordinada adverbial que exprime a condição em que se verifica o facto expresso pela proposição contida na subordinante. Do ponto de vista semântico, as condicionais podem ser classificadas em três tipos: factuais ou reais; hipotéticas; contrafactuais ou irreais.` }],
        ex: `<b>Se o sol aparecer</b>, a passarola subirá.`,
        exp: `A subida da passarola só acontece se a condição expressa na oração se verificar. Como essa condição é possível mas incerta, a condicional é <b>hipotética</b>; com «Se o sol tivesse aparecido, a passarola teria subido», seria contrafactual.`,
      },
      {
        id: "o-consecutiva", t: "Adverbial consecutiva",
        def: [{ src: DT + ", «Oração subordinada adverbial consecutiva»", txt: `Subordinada adverbial que exprime a consequência de um facto apresentado na subordinante; em alguns casos, exprime-se a consequência do grau em se verifica dado facto apresentado na subordinante. Na medida em que podem exprimir o grau, as consecutivas são, como as comparativas, consideradas construções de graduação.` }],
        ex: `Baltasar trabalhou tanto <b>que adormeceu sobre a bancada</b>.`,
        exp: `A oração apresenta a consequência do grau em que Baltasar trabalhou («tanto»). Os pares «tão/tanto… que» são a marca típica. É <b>adverbial consecutiva</b>.`,
      },
      {
        id: "o-comparativa", t: "Adverbial comparativa",
        def: [{ src: DT + ", «Oração subordinada adverbial comparativa»", txt: `Subordinada adverbial que exprime o grau e que, por essa razão, é considerada uma construção de graduação (tal como acontece com as subordinadas consecutivas). As subordinadas comparativas são frequentemente construções elípticas, isto é, construções em que algo está elidido, nomeadamente, a forma verbal ou o grupo verbal na oração subordinada.` }],
        ex: `A basílica era mais alta <b>do que o palácio</b>.`,
        exp: `«Do que o palácio» parece não ter verbo, mas o verbo está apenas omitido: «do que o palácio <i>era alto</i>». A oração estabelece o termo de comparação do grau («mais alta»). É <b>adverbial comparativa</b> (elíptica).`,
      },
      {
        id: "o-adverbial-funcao", t: "Função sintática das adverbiais",
        def: [{ src: DT + ", «Oração subordinada adverbial»", txt: `Oração subordinada que desempenha a função sintáctica de modificador da frase ou do grupo verbal. - Subordinadas adverbiais que modificam o grupo verbal: Usavas o cabelo comprido [quando te conheci]. […] - Subordinadas adverbiais que modificam a frase: A Teresa perde outro ano, [se não estudar]. A Teresa consegue passar, [embora não estude].` }],
        ex: `Os homens pousaram as ferramentas <b>quando o sino tocou</b>. · Baltasar continuou, <b>embora estivesse exausto</b>.`,
        exp: `Na primeira frase, a temporal situa a própria ação de pousar as ferramentas: é <b>modificador do grupo verbal</b>. Na segunda, a concessiva relaciona-se com o facto inteiro (Baltasar continuar), funcionando como comentário à margem da frase: é <b>modificador da frase</b> — segue os exemplos do DT.`,
      },
      {
        id: "o-nao-finitas", head: "Forma", t: "Orações finitas e não finitas",
        def: [{ src: DT + ", «Oração subordinada substantiva completiva»", txt: `As subordinadas substantivas completivas podem ser finitas ou não finitas, consoante o verbo se encontre numa forma verbal finita ou não finita. […] O Manuel afirmou [adorar música chilena].` }],
        ex: `<b>Ao chegar a Mafra</b>, Baltasar procurou trabalho na obra.`,
        exp: `O verbo da oração destacada está no infinitivo («chegar»): é uma forma não finita, sem tempo próprio. A oração indica o momento da ação principal, equivalendo a «quando chegou a Mafra». É <b>adverbial temporal não finita</b>.`,
        tip: `Formas não finitas: infinitivo (pessoal ou impessoal), gerúndio e particípio. «<b>Terminada a obra</b>, os homens partiram» — temporal participial.`,
      },
    ],
  },

  {
    id: "coesao",
    title: "Coesão textual",
    intro: `A coesão é o conjunto de mecanismos visíveis na superfície do texto que ligam as frases entre si. O Programa distingue a coesão lexical (escolha das palavras) da coesão gramatical (pronomes, concordância, conectores, tempos verbais).`,
    sections: [
      {
        id: "c-coesao", head: "Visão geral", t: "Coesão e coerência",
        def: [
          { src: DT + ", «Coesão textual»", txt: `Termo que designa os mecanismos linguísticos que na linearidade do texto instituem a continuidade do sentido entre os diversos elementos da estrutura de superfície textual. Esses mecanismos compreendem processos léxico-gramaticais, de entre os quais se destacam as cadeias de referência, as reiterações e substituições lexicais (coesão lexical), os conectores interfrásicos (coesão interfrásica) e a ordenação correlativa dos tempos verbais.` },
          { src: DT + ", «Coerência textual»", txt: `É estreita a interligação entre a coerência textual e a coesão textual, mas com uma diferença relevante: esta última é exclusivamente de âmbito intratextual e não depende da capacidade e das estratégias interpretativas do leitor/receptor.` },
        ],
        ex: `Baltasar chegou a Mafra em março. <b>Ali</b> encontrou trabalho; <b>contudo</b>, <b>o antigo soldado</b> nunca <b>esqueceu</b> Blimunda.`,
        exp: `Num só período há vários mecanismos: «Ali» retoma «Mafra» (coesão referencial), «contudo» liga duas ideias em contraste (interfrásica), «o antigo soldado» retoma «Baltasar» com outras palavras (lexical por substituição) e «esqueceu» concorda com o sujeito (frásica). A coerência — o texto fazer sentido — depende também do conhecimento do leitor; a coesão está toda dentro do texto.`,
      },
      {
        id: "c-reiteracao", head: "Coesão lexical", t: "Reiteração",
        def: [{ src: PMP + ", 12.º ano", txt: `Coesão lexical: a) reiteração: simples repetição de um item lexical.` }],
        ex: `A passarola estava escondida na quinta. Durante meses, ninguém viu <b>a passarola</b>.`,
        exp: `O nome «passarola» é simplesmente repetido. A repetição mantém o mesmo referente presente ao longo do texto. É <b>coesão lexical por reiteração</b>.`,
      },
      {
        id: "c-substituicao", t: "Substituição (sinónimos, hiperónimos, holónimos…)",
        def: [
          { src: PMP + ", 12.º ano", txt: `b) substituição: por meio de sinónimos, de hiperónimos, de hipónimos, de holónimos, de merónimos ou, ainda, por termos que, no contexto, têm o mesmo referente.` },
          { src: DT + ", «Hiperonímia»", txt: `Relação de hierarquia semântica entre palavras, em que o significado de uma (designada por hiperónimo), por ser mais geral, inclui o de outras (designadas por hipónimos).` },
          { src: DT + ", «Holonímia»", txt: `Relação de hierarquia semântica entre palavras, em que o significado de uma (designada de holónimo) refere um todo do qual a outra (designada de merónimo) é parte constituinte.` },
        ],
        ex: `D. João V mandou erguer o convento. <b>O monarca</b> acompanhava a obra, e <b>os animais</b> que puxavam a pedra — <b>bois</b> vindos de todo o reino — morriam de cansaço.`,
        exp: `«O monarca» retoma «D. João V» com outra palavra que tem o mesmo referente. «Animais» é <b>hiperónimo</b> de «bois» (mais geral: todo o boi é um animal); «bois» é <b>hipónimo</b> de «animais». Se o texto dissesse «as <i>asas</i> da passarola», «asas» seria <b>merónimo</b> (parte) e «passarola» <b>holónimo</b> (todo). Em todos estes casos há <b>coesão lexical por substituição</b>.`,
        tip: `Hiperonímia ≠ holonímia: a sardinha é um tipo de peixe (hipónimo), mas a escama não é um tipo de peixe, é uma parte dele (merónimo) — exemplo do próprio DT.`,
      },
      {
        id: "c-referencial", head: "Coesão gramatical", t: "Referencial (anáfora e catáfora)",
        def: [
          { src: PMP + ", 12.º ano", txt: `Coesão gramatical: a) referencial (uso anafórico de pronomes e de determinantes).` },
          { src: DT + ", «Anáfora (1)»", txt: `Expressão linguística (termo anafórico) cuja interpretação depende da relação de co-referência ou da relação sinedóquica ou meronímica que mantém com outra expressão (o antecedente) que figura anteriormente na linearidade do texto.` },
          { src: DT + ", «Catáfora»", txt: `Na linearidade textual, expressão colocada ulteriormente em relação a uma expressão anterior de que é co-referencial ou da qual desenvolve ou especifica o significado.` },
        ],
        ex: `Blimunda recolheu as vontades e guardou-<b>as</b> num frasco. · O padre só queria <b>isto</b>: que a máquina voasse.`,
        exp: `Na primeira frase, «as» só se interpreta voltando atrás no texto — retoma «as vontades» (o antecedente): é uma <b>anáfora</b>. Na segunda, «isto» só ganha sentido com o que vem depois («que a máquina voasse»): é uma <b>catáfora</b>. Ambas asseguram a <b>coesão referencial</b>.`,
      },
      {
        id: "c-frasica", t: "Frásica (concordância)",
        def: [
          { src: PMP + ", 12.º ano", txt: `b) frásica (concordância).` },
          { src: DT + ", «Concordância»", txt: `Processo gramatical em que duas ou mais palavras partilham traços flexionais de pessoa, género ou número por se encontrarem numa determinada configuração sintáctica. Existe concordância obrigatória nos seguintes contextos: entre sujeito e verbo flexionado no predicado; entre determinante e nome; entre quantificador e nome; entre nome e adjectivo; entre sujeito e predicativo do sujeito […]; entre sujeito e particípio passado em construções passivas.` },
        ],
        ex: `<b>As pedras</b> foram <b>levadas</b> para Mafra e <b>ficaram</b> <b>expostas</b> à chuva.`,
        exp: `«As pedras» é feminino plural; por isso o particípio da passiva («levadas»), o verbo («ficaram») e o predicativo («expostas») também estão no feminino plural. Esta partilha de traços amarra os constituintes da frase uns aos outros: é <b>coesão frásica</b>.`,
      },
      {
        id: "c-interfrasica", t: "Interfrásica (conectores)",
        def: [
          { src: PMP + ", 12.º ano", txt: `c) interfrásica (uso de conectores).` },
          { src: DT + ", «Conectores discursivos»", txt: `São uma classe de marcadores discursivos, que ligam um enunciado a outro enunciado ou uma sequência de enunciados a outra sequência, estabelecendo uma relação semântica e pragmática entre os membros da cadeia discursiva […]. Conectores aditivos ou sumativos: além disso, ainda por cima, do mesmo modo, igualmente, etc; conectores conclusivos e explicativos: por consequência, logo, portanto, de modo que, donde se segue, etc; conectores contrastivos ou contra-argumentativos: sem embargo, não obstante, todavia, contudo, de qualquer modo, em todo o caso, etc.` },
        ],
        ex: `O trabalho era duríssimo; <b>contudo</b>, ninguém abandonava a obra. Os salários eram baixos e, <b>além disso</b>, pagos com atraso.`,
        exp: `«Contudo» liga duas frases mostrando que a segunda contraria o que a primeira levaria a esperar (contraste). «Além disso» acrescenta um argumento no mesmo sentido (adição). Em ambos os casos, o conector explicita a relação lógica entre enunciados: <b>coesão interfrásica</b>.`,
        tip: `Também contam as conjunções que ligam orações dentro da mesma frase («porque», «embora», «quando»…).`,
      },
      {
        id: "c-temporal", t: "Temporal",
        def: [
          { src: PMP + ", 12.º ano", txt: `d) temporal (expressões adverbiais ou preposicionais com valor temporal; correlação entre os tempos verbais).` },
          { src: DT + ", «Tempo»", txt: `A localização temporal pode ser estabelecida em função do momento em que um enunciado é produzido (funcionando deicticamente), ou em função de um valor temporal expresso que é tomado como ponto de referência ou perspectiva (funcionando anaforicamente). Através desta categoria, é possível estabelecer relações de ordem cronológica de simultaneidade, anterioridade ou posterioridade face ao tempo que é tomado como referência.` },
        ],
        ex: `<b>Naquela manhã</b>, quando o padre chegou à quinta, Blimunda já <b>tinha partido</b>; só <b>regressou</b> <b>ao anoitecer</b>.`,
        exp: `As expressões temporais («naquela manhã», «ao anoitecer») situam os acontecimentos, e os tempos verbais estão correlacionados: o mais-que-perfeito «tinha partido» indica que a partida é <i>anterior</i> à chegada do padre (pretérito perfeito), e «regressou» é <i>posterior</i>. Esta ordenação coerente é a <b>coesão temporal</b>.`,
      },
    ],
  },

  {
    id: "deiticos",
    title: "Deíticos",
    intro: `Os deíticos são palavras que só se interpretam se soubermos <em>quem</em> fala, <em>a quem</em>, <em>onde</em> e <em>quando</em>. «Eu estou aqui hoje» significa coisas diferentes consoante quem o diz, onde e em que dia.`,
    sections: [
      {
        id: "d-deixis", head: "Visão geral", t: "Deixis",
        def: [{ src: DT + ", «Deixis»", txt: `Fenómeno de referenciação dependente e constitutiva de enunciação. Os deícticos remetem verbalmente para referentes específicos do acto enunciativo. […] Estes signos assinalam o sujeito enunciador, o sujeito a quem se dirige o acto enunciativo, o tempo e o espaço da enunciação […]. A rede de referenciação instituída pelos deícticos tem como ponto primordial de cálculo o sujeito que fala, no momento em que fala.` }],
        ex: `«<b>Eu</b> volto <b>aqui</b> <b>amanhã</b>», disse Baltasar a Blimunda.`,
        exp: `Para saber quem é «eu», onde é «aqui» e que dia é «amanhã», temos de conhecer a situação de enunciação: quem fala (Baltasar), onde está e quando fala. Mudando o locutor, o lugar ou o dia, as mesmas palavras referem coisas diferentes. É isso que define um deítico: pessoal («eu»), espacial («aqui») e temporal («amanhã»).`,
      },
      {
        id: "d-pessoal", head: "Tipos", t: "Deixis pessoal",
        def: [{ src: DT + ", «Deixis»", txt: `"Eu" é aquele que diz "eu" no momento em que o diz. É esta a coordenada enunciativa que gera todas as outras. "Tu" é aquele a quem o "eu" se dirige […]. Têm portanto referenciação deíctica: pronomes pessoais, pronomes e determinantes possessivos […], os tempos verbais […].` }],
        ex: `«<b>Senhor padre</b>, <b>nós</b> guardaremos o <b>vosso</b> segredo», prometeu Blimunda.`,
        exp: `«Senhor padre» (vocativo) identifica o interlocutor; «nós» inclui a locutora (Blimunda e Baltasar); «vosso» refere-se ao interlocutor. Todos remetem para os participantes da enunciação: são <b>deíticos pessoais</b>. A terminação de «guardaremos» (1.ª pessoa do plural) também é marca de deixis pessoal.`,
        tip: `Pronomes de 3.ª pessoa («ele», «lhe») normalmente <i>não</i> são deíticos pessoais: referem-se a alguém que não é locutor nem interlocutor, quase sempre por anáfora.`,
      },
      {
        id: "d-espacial", t: "Deixis espacial",
        def: [{ src: DT + ", «Deixis»", txt: `"aqui" é o espaço em que o "eu" fala; […] Têm portanto referenciação deíctica: […] pronomes e determinantes demonstrativos, artigos, advérbios com valor locativo e temporal […] e ainda algumas preposições e locuções prepositivas […].` }],
        ex: `«Põe <b>essa</b> asa <b>aí</b> e traz-me <b>aquela</b> corda que está <b>lá</b> fora», pediu Baltasar.`,
        exp: `Cada palavra localiza algo em relação a quem fala: «essa»/«aí» = perto do interlocutor; «aquela»/«lá» = longe de ambos. Sem ver a cena, não sabemos que asa nem que corda são. São <b>deíticos espaciais</b>. Os verbos de movimento «ir/vir» e «levar/trazer» também funcionam como deíticos espaciais: «vir» e «trazer» indicam movimento <i>em direção a</i> quem fala.`,
        tip: `Sistema dos demonstrativos: este/aqui (junto do locutor) — esse/aí (junto do interlocutor) — aquele/ali, lá (afastado de ambos).`,
      },
      {
        id: "d-temporal", t: "Deixis temporal",
        def: [{ src: DT + ", «Deixis»", txt: `"agora" é o momento em que o "eu" fala; […] "ontem", "hoje", "amanhã" são formas adverbiais que remetem para um tempo anterior, simultâneo ou posterior ao tempo em que o "eu" fala. Têm portanto referenciação deíctica: […] advérbios com valor locativo e temporal, os tempos verbais […], alguns adjectivos (actual, contemporâneo, futuro, etc.) e alguns nomes (véspera).` }],
        ex: `«<b>Ontem</b> a máquina <b>subiu</b>; <b>na próxima semana</b> <b>voará</b> sobre Lisboa», anunciou o padre.`,
        exp: `«Ontem» e «na próxima semana» situam os acontecimentos antes e depois do momento em que o padre fala. Também os tempos verbais o fazem: «subiu» (pretérito = anterior) e «voará» (futuro = posterior). São <b>deíticos temporais</b>: mudando o dia em que a frase é dita, muda o dia referido.`,
      },
      {
        id: "d-anafora", head: "Distinguir", t: "Deixis ou anáfora?",
        def: [
          { src: DT + ", «Anáfora (1)»", txt: `Expressão linguística (termo anafórico) cuja interpretação depende da relação de co-referência […] que mantém com outra expressão (o antecedente) que figura anteriormente na linearidade do texto.` },
          { src: DT + ", «Tempo»", txt: `A localização temporal pode ser estabelecida em função do momento em que um enunciado é produzido (funcionando deicticamente), ou em função de um valor temporal expresso que é tomado como ponto de referência ou perspectiva (funcionando anaforicamente).` },
        ],
        ex: `O narrador conta que, em 1711, o rei prometeu o convento. <b>Nesse ano</b>, Baltasar estava na guerra. · «<b>Este ano</b> acabamos a obra», disse o mestre.`,
        exp: `«Nesse ano» interpreta-se pelo texto: retoma «1711», o antecedente — é <b>anafórico</b>. «Este ano» interpreta-se pela situação: é o ano em que o mestre fala — é <b>deítico</b>. A pergunta-teste: <i>para saber a que se refere, preciso de voltar atrás no texto ou de conhecer a situação de enunciação?</i>`,
        tip: `Datas absolutas («em 1717») e expressões como «na véspera», «no dia seguinte», «naquele tempo» dentro de um relato costumam ser anafóricas, não deíticas.`,
      },
    ],
  },

  {
    id: "atos",
    title: "Atos ilocutórios",
    intro: `Ao falar, fazemos coisas: afirmamos, pedimos, prometemos, agradecemos, nomeamos. O ato ilocutório é essa ação. Para o classificar, pergunta: <em>o que é que o locutor está a fazer com estas palavras, neste contexto?</em>`,
    sections: [
      {
        id: "a-ato", head: "Visão geral", t: "Ato de fala e ato ilocutório",
        def: [
          { src: DT + ", «Acto de fala»", txt: `Produção de um enunciado num determinado contexto de interacção comunicativa, através do qual o emissor realiza ou intenta realizar uma acção, isto é, fazer algo com o enunciado produzido, sendo certo que determinadas acções – por exemplo, condenar ou absolver judicialmente, baptizar, casar, etc. – só se realizam mediante a proferição de enunciados estipulados, por quem de direito, num quadro institucional adequado.` },
          { src: DT + ", «Acto ilocutório»", txt: `Acto que consiste em realizar, ou pretender realizar, determinado objectivo (promessa, conselho, pedido, agradecimento, etc.) mediante a produção de um enunciado cujo conteúdo proposicional está marcado pela força ilocutória expressa por verbos performativos, pelo modo do verbo, pela ordem de palavras, pela entoação, por sinais de pontuação, por advérbios, por interjeições, etc., em conformidade com a intenção do emissor e num quadro contextual apropriado.` },
        ],
        ex: `«<b>Prometo-te que volto antes do inverno.</b>»`,
        exp: `Ao dizer estas palavras, Baltasar não descreve uma promessa: <i>faz</i> uma promessa. A força ilocutória está marcada pelo verbo performativo «prometer» na 1.ª pessoa do presente. O DT segue a taxinomia de Searle, com cinco classes: assertivos, diretivos, compromissivos, expressivos e declarativos.`,
      },
      {
        id: "a-assertivo", head: "Classes (Searle)", t: "Assertivo",
        def: [{ src: DT + ", «Acto ilocutório»", txt: `a) actos assertivos, nos quais o locutor compromete a sua responsabilidade sobre a existência de um estado de coisas e sobre a verdade da proposição enunciada (asserções, descrições, constatações, explicações, etc.).` }],
        ex: `«A passarola está guardada na quinta do duque de Aveiro.»`,
        exp: `O locutor apresenta um estado de coisas como verdadeiro e responsabiliza-se por essa verdade — a frase pode ser avaliada como verdadeira ou falsa. Não pede, não promete, não exprime sentimentos: é um ato <b>assertivo</b>.`,
      },
      {
        id: "a-diretivo", t: "Diretivo",
        def: [{ src: DT + ", «Acto ilocutório»", txt: `b) actos directivos, cuja finalidade consiste em levar o interlocutor a agir de acordo com o conteúdo proposicional do acto de fala (ordens, pedidos, convites, sugestões, etc.).` }],
        ex: `«Baltasar, <b>traz as cordas e prende a vela</b>.»`,
        exp: `O locutor procura que o interlocutor faça algo (trazer as cordas, prender a vela). O imperativo marca-o claramente. Ordens, pedidos, conselhos, convites e também perguntas que pedem uma resposta são atos <b>diretivos</b>.`,
      },
      {
        id: "a-compromissivo", t: "Compromissivo",
        def: [{ src: DT + ", «Acto ilocutório»", txt: `c) actos compromissivos, nos quais o locutor se obriga a adoptar um determinado comportamento futuro (promessas, juramentos, ameaças, etc.).` }],
        ex: `«<b>Amanhã terei a asa pronta, palavra de soldado.</b>»`,
        exp: `Baltasar obriga-se a uma ação futura <i>sua</i>: ter a asa pronta. A diferença para o diretivo está em quem fica obrigado: no compromissivo, é o próprio locutor. Promessas, juramentos e ameaças são <b>compromissivos</b>.`,
      },
      {
        id: "a-expressivo", t: "Expressivo",
        def: [{ src: DT + ", «Acto ilocutório»", txt: `d) actos expressivos, nos quais o locutor exprime o seu estado psicológico em relação ao estado de coisas especificado no conteúdo proposicional (agradecimentos, congratulações, condolências, desculpas, etc.).` }],
        ex: `«<b>Que bela asa fizeste!</b>»`,
        exp: `Blimunda não informa nem pede: manifesta admiração perante algo que já aconteceu. A frase exclamativa é uma marca típica. Elogios, agradecimentos, desculpas e lamentos são atos <b>expressivos</b>.`,
      },
      {
        id: "a-declarativo", t: "Declarativo",
        def: [{ src: DT + ", «Acto ilocutório»", txt: `e) actos declarativos, nos quais o locutor, mediante a realização com êxito de um acto de fala, modifica o estado de coisas do mundo ou cria um novo estado de coisas (baptismos, casamentos, nomeações, demissões, condenações, etc.).` }],
        ex: `O inquisidor, no auto-da-fé: «<b>Declaro-te condenada ao degredo.</b>»`,
        exp: `Dita por quem tem autoridade, na cerimónia própria, a frase altera a realidade: a pessoa passa a estar condenada. A mesma frase dita por um espectador não teria esse efeito — os declarativos dependem de um quadro institucional. É um ato <b>declarativo</b>.`,
      },
      {
        id: "a-indireto", head: "Diretos e indiretos", t: "Atos de fala indiretos",
        def: [
          { src: DT + ", «Acto de fala directo»", txt: `Os actos de fala directos prototípicos são aqueles em que se empregam de modo explícito verbos performativos ou realizativos (pedir, exigir, ordenar, renunciar, etc.), realizando portanto o locutor o acto ilocutório designado pelo verbo performativo […].` },
          { src: DT + ", «Acto de fala indirecto»", txt: `Os actos de fala indirectos são aqueles em que um enunciado, na sua estrutura gramatical, na sua literalidade, veicula […] um acto ilocutório secundário, identificado com um enunciado literal, e através deste, à luz de factores contextuais, […] por inferência, […] veicula um acto ilocutório primário – um pedido, uma promessa, uma ameaça, etc. – que exprime a verdadeira intenção do locutor. O enunciado constativo "Já é muito tarde" […] pode ser dito e interpretado como um acto de fala indirecto […] para pedir ou ordenar às crianças que se retirem para dormir.` },
        ],
        ex: `Baltasar carrega uma trave e o aprendiz está à frente dele. Baltasar diz: «<b>Isto pesa muito.</b>»`,
        exp: `À letra, é uma afirmação (assertivo). Mas, no contexto, o que Baltasar quer é que o aprendiz saia do caminho ou o ajude — um pedido. O ato que conta é esse: <b>diretivo indireto</b>. Classifica-se sempre o ato ilocutório predominante no contexto, não a forma da frase.`,
        tip: `Uma pergunta como «Podes fechar a porta?» raramente é sobre capacidade: é um pedido (diretivo indireto).`,
      },
    ],
  },

  {
    id: "fonologia",
    title: "Processos fonológicos",
    intro: `Os processos fonológicos descrevem como os sons das palavras mudam — tanto na evolução do latim para o português (<span class="sc">lupu</span> &gt; lobo) como na fala atual («estômago» &gt; «estôgamo»). Classificam-se em três grupos: inserção, supressão e alteração.`,
    sections: [
      {
        id: "p-processos", head: "Visão geral", t: "Processos fonológicos",
        def: [{ src: DT + ", «Processos fonológicos»", txt: `Termo usado para referir as modificações sofridas pelos segmentos em diversas circunstâncias contextuais (no início e no final das palavras, junto de vogal acentuada, etc.).` }],
        ex: `<span class="sc">lacu</span> &gt; lago · <span class="sc">mare</span> &gt; mar · <span class="sc">spiritu</span> &gt; espírito`,
        exp: `Em «lacu &gt; lago» um som <i>muda</i> (c → g: alteração); em «mare &gt; mar» um som <i>cai</i> (o e final: supressão); em «spiritu &gt; espírito» um som <i>aparece</i> (o e inicial: inserção). Identificar um processo é comparar as duas formas, som a som, e perguntar onde está a diferença.`,
      },
      {
        id: "p-protese", head: "Inserção", t: "Prótese (início)",
        def: [{ src: DT + ", «Inserção de segmentos»", txt: `Processo fonológico em que um novo som ou segmento passa a ser articulado, em posição inicial (prótese), medial (epêntese) ou final (paragoge) de palavra.` }],
        ex: `<span class="sc">spiritu</span> &gt; <b>e</b>spírito`,
        exp: `Surge um <b>e</b> no início da palavra, que não existia em latim. Inserção em posição inicial = <b>prótese</b>. Na fala popular: «lembrar» &gt; «<b>a</b>lembrar».`,
      },
      {
        id: "p-epentese", t: "Epêntese (meio)",
        def: [{ src: DT + ", «Inserção de segmentos»", txt: `Processo fonológico em que um novo som ou segmento passa a ser articulado, em posição […] medial (epêntese) […] de palavra.` }],
        ex: `<span class="sc">humile</span> &gt; humil<b>d</b>e`,
        exp: `Entre o l e o e aparece um <b>d</b> novo, no interior da palavra. Inserção em posição medial = <b>epêntese</b>. Na fala popular: «pneu» &gt; «p<b>e</b>neu».`,
      },
      {
        id: "p-paragoge", t: "Paragoge (fim)",
        def: [{ src: DT + ", «Inserção de segmentos»", txt: `Processo fonológico em que um novo som ou segmento passa a ser articulado, em posição […] final (paragoge) de palavra.` }],
        ex: `<span class="sc">ante</span> &gt; ante<b>s</b>`,
        exp: `Acrescenta-se um <b>s</b> no fim da palavra. Inserção em posição final = <b>paragoge</b>.`,
      },
      {
        id: "p-aferese", head: "Supressão", t: "Aférese (início)",
        def: [{ src: DT + ", «Supressão de segmentos»", txt: `Processo fonológico em que um segmento deixa de ser articulado, em posição inicial (aférese), medial (síncope) ou final (apócope) de palavra.` }],
        ex: `<span class="sc">episcopu</span> &gt; ebispo &gt; bispo`,
        exp: `Na última etapa, a vogal inicial <b>e</b> deixa de ser pronunciada. Supressão em posição inicial = <b>aférese</b> (a passagem de p a b é outro processo, a sonorização). Na fala atual: «está» &gt; «tá».`,
      },
      {
        id: "p-sincope", t: "Síncope (meio)",
        def: [{ src: DT + ", «Supressão de segmentos»", txt: `Processo fonológico em que um segmento deixa de ser articulado, em posição […] medial (síncope) […] de palavra.` }],
        ex: `<span class="sc">malu</span> &gt; mau · <span class="sc">dolore</span> &gt; door &gt; dor`,
        exp: `Em ambos os casos cai uma consoante no interior da palavra: o <b>l</b> entre vogais. Supressão em posição medial = <b>síncope</b>. É dos processos mais frequentes na evolução do português (queda do l e do n intervocálicos).`,
      },
      {
        id: "p-apocope", t: "Apócope (fim)",
        def: [{ src: DT + ", «Supressão de segmentos»", txt: `Processo fonológico em que um segmento deixa de ser articulado, em posição […] final (apócope) de palavra. Na produção da vogal final da palavra "lume" em [lúm].` }],
        ex: `<span class="sc">mare</span> &gt; mar`,
        exp: `A vogal final <b>e</b> desaparece. Supressão em posição final = <b>apócope</b>. O DT dá um exemplo atual: a pronúncia de «lume» como [lúm].`,
      },
      {
        id: "p-assimilacao", head: "Alteração (DT)", t: "Assimilação",
        def: [
          { src: DT + ", «Alteração de segmentos»", txt: `Mudança na qualidade dos segmentos. A assimilação e a dissimilação são exemplos de processos que envolvem a alteração de segmentos.` },
          { src: DT + ", «Assimilação»", txt: `Processo fonológico em que um segmento fonético se identifica com um segmento vizinho ou dele se aproxima, ao adquirir um traço ou traços fonéticos desse segmento vizinho.` },
        ],
        ex: `<span class="sc">persona</span> &gt; pe<b>ss</b>oa`,
        exp: `O <b>r</b> torna-se igual ao <b>s</b> que vem a seguir (rs &gt; ss): um som identifica-se com o vizinho. É <b>assimilação</b>. O DT dá também um exemplo atual: em «muito», o ditongo pronuncia-se nasal porque assimila a nasalidade do m inicial.`,
        tip: `Nasalização e sonorização são casos particulares de assimilação; quando aparecem como opção, escolhe o termo mais específico.`,
      },
      {
        id: "p-dissimilacao", t: "Dissimilação",
        def: [{ src: DT + ", «Dissimilação»", txt: `Processo fonológico em que um segmento fonético perde um ou mais traços fonéticos que tinha em comum com um segmento vizinho, diferenciando-se dele.` }],
        ex: `<span class="sc">rotundu</span> &gt; r<b>e</b>dondo`,
        exp: `Havia dois <b>o</b> seguidos («ro-tun-»); o primeiro muda para <b>e</b>, afastando-se do som vizinho igual. É o contrário da assimilação: <b>dissimilação</b>.`,
      },
      {
        id: "p-nasalizacao", t: "Nasalização",
        def: [{ src: DT + ", «Nasalização»", txt: `Processo fonológico em que uma vogal oral adquire nasalidade, por influência de outro som nasal. É um caso particular de assimilação. manum>mãnu>mão.` }],
        ex: `<span class="sc">manu</span> &gt; mãnu &gt; mão`,
        exp: `A vogal <b>a</b>, oral, torna-se nasal (ã) por influência do <b>n</b> que vem a seguir; depois o n cai (síncope). A vogal adquire o traço nasal do vizinho: <b>nasalização</b>.`,
      },
      {
        id: "p-ditongacao", t: "Ditongação",
        def: [{ src: DT + ", «Ditongação»", txt: `Processo fonológico em que uma vogal se desdobra em dois segmentos, i.e., produz-se uma diferenciação tímbrica no interior do segmento vocálico, dando origem ao aparecimento de uma semivogal em posição pré ou pós vocálica.` }],
        ex: `<span class="sc">arena</span> &gt; area &gt; ar<b>ei</b>a`,
        exp: `A vogal <b>e</b> desdobra-se em vogal + semivogal (<b>ei</b>), criando um ditongo onde antes havia uma só vogal. É <b>ditongação</b>.`,
      },
      {
        id: "p-reducao", t: "Redução vocálica",
        def: [{ src: DT + ", «Redução vocálica»", txt: `Processo fonológico que consiste no enfraquecimento de uma vogal em posição átona. A primeira vogal de "bolo" sofre uma redução em "bolinho". O mesmo sucede nos pares "medo"/"medroso" e "mata"/"matagal".` }],
        ex: `b[ó]lo &gt; b[u]linho`,
        exp: `Em «bolo», o primeiro o é tónico e aberto; em «bolinho» passa a átono e pronuncia-se fechado, quase [u]. A vogal enfraquece por deixar de ser acentuada: <b>redução vocálica</b>.`,
      },
      {
        id: "p-crase", t: "Crase",
        def: [{ src: DT + ", «Crase»", txt: `Contracção ou fusão de duas vogais em uma só. Fusão da preposição "a" e do artigo "a" em "à".` }],
        ex: `<span class="sc">pede</span> &gt; pee &gt; p<b>é</b>`,
        exp: `Depois da queda do d (síncope), ficam duas vogais iguais lado a lado (pee), que se fundem numa só. Fusão de duas vogais numa = <b>crase</b>. O mesmo acontece hoje em «a + a &gt; à».`,
      },
      {
        id: "p-metatese", t: "Metátese",
        def: [{ src: DT + ", «Metátese»", txt: `Transposição de segmentos ou sílabas no interior de uma palavra. A troca de sílabas em "estômago" > "estôgamo", ou a troca de segmentos em "prateleira" > "parteleira" em algumas variedades sociais.` }],
        ex: `<span class="sc">semper</span> &gt; sempre`,
        exp: `Os sons são os mesmos, mas mudam de lugar: o <b>r</b> passa para antes do e (-per &gt; -pre). Transposição de segmentos = <b>metátese</b>.`,
      },
      {
        id: "p-sonorizacao", head: "Alteração (só no Programa)", t: "Sonorização",
        def: [{ src: PMP + ", 11.º ano", txt: `proc. fon. de alteração: sonorização, palatalização, redução vocálica, contração (crase e sinérese), vocalização, metátese, assimilação e dissimilação.` }],
        note: `O DT não tem entrada para este termo; o Programa só o enumera. A definição abaixo é a habitual nas gramáticas escolares.`,
        ex: `<span class="sc">lacu</span> &gt; la<b>g</b>o · <span class="sc">lupu</span> &gt; lo<b>b</b>o`,
        exp: `Uma consoante surda (sem vibração das cordas vocais: p, t, c) passa à sonora correspondente (b, d, g), normalmente entre vogais. Em «lacu &gt; lago», c &gt; g. É <b>sonorização</b> — no fundo, uma assimilação: a consoante ganha a sonoridade das vogais vizinhas.`,
      },
      {
        id: "p-palatalizacao", t: "Palatalização",
        def: [{ src: PMP + ", 11.º ano", txt: `proc. fon. de alteração: sonorização, palatalização, redução vocálica, contração (crase e sinérese), vocalização, metátese, assimilação e dissimilação.` }],
        note: `Termo do Programa sem definição no DT. Definição habitual: formação de um som palatal (ch, lh, nh, j) a partir de outro som ou grupo de sons.`,
        ex: `<span class="sc">clave</span> &gt; <b>ch</b>ave · <span class="sc">filiu</span> &gt; fi<b>lh</b>o`,
        exp: `O grupo «cl» dá origem ao som [ʃ] (ch), e o grupo «li» + vogal dá origem a [ʎ] (lh). Os sons resultantes são palatais (articulam-se com a língua junto ao palato). É <b>palatalização</b>.`,
      },
      {
        id: "p-vocalizacao", t: "Vocalização",
        def: [{ src: PMP + ", 11.º ano", txt: `proc. fon. de alteração: sonorização, palatalização, redução vocálica, contração (crase e sinérese), vocalização, metátese, assimilação e dissimilação.` }],
        note: `Termo do Programa sem definição no DT. Definição habitual: transformação de uma consoante em vogal ou semivogal.`,
        ex: `<span class="sc">nocte</span> &gt; no<b>i</b>te · <span class="sc">regnu</span> &gt; re<b>i</b>no`,
        exp: `A consoante <b>c</b> (em nocte) e a consoante <b>g</b> (em regnu) transformam-se na semivogal [j], escrita «i», formando um ditongo com a vogal anterior. É <b>vocalização</b>.`,
      },
      {
        id: "p-sinerese", t: "Sinérese",
        def: [{ src: PMP + ", 11.º ano", txt: `proc. fon. de alteração: sonorização, palatalização, redução vocálica, contração (crase e sinérese), vocalização, metátese, assimilação e dissimilação.` }],
        note: `Termo do Programa sem definição no DT. O Programa apresenta-a como forma de contração, a par da crase. Definição habitual: passagem de duas vogais em hiato a um ditongo.`,
        ex: `<span class="sc">lege</span> &gt; lee &gt; l<b>ei</b>`,
        exp: `Depois da queda do g, ficam duas vogais em sílabas diferentes (le-e). Em vez de se fundirem numa só (o que seria crase), a segunda torna-se semivogal e as duas passam a formar um ditongo numa única sílaba: «lei». É <b>sinérese</b>.`,
        tip: `Crase: duas vogais &gt; uma vogal (pee &gt; pé). Sinérese: duas vogais &gt; ditongo (lee &gt; lei).`,
      },
    ],
  },
];
