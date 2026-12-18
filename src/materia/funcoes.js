// Funções sintáticas. Definições: DT 2008, grafia original.
const DT = "DT 2008";

module.exports = {
  id: "funcoes",
  title: "Funções sintáticas",
  intro: `Uma função sintática é o papel que um constituinte desempenha na frase. A pergunta-chave é quase sempre a mesma: <em>este constituinte é selecionado (exigido) por um verbo, nome ou adjetivo?</em> Se é, é um complemento; se não é, é um modificador. Em cada ponto encontras a definição oficial, o teste para reconhecer a função, vários exemplos e dicas.`,
  sections: [
    {
      id: "f-sujeito", head: "Ao nível da frase", t: "Sujeito (simples e composto)",
      def: [
        { src: DT + ", «Sujeito»", txt: `Função sintáctica desempenhada pelo constituinte da frase que controla a concordância verbal. Grupos nominais e orações subordinadas substantivas podem desempenhar a função sintáctica de sujeito.` },
        { src: DT + ", «Sujeito composto»", txt: `Sujeito constituído por uma coordenação de grupos nominais, de orações, de pronomes ou de combinações destas categorias. A este contrapõe-se o sujeito simples.` },
      ],
      exp: `O sujeito é quem manda na concordância do verbo. Para o encontrar, muda o número ou a pessoa do verbo e vê qual é o constituinte que tem de mudar com ele. Pode ser um grupo nominal ou uma oração. Um só constituinte dá um sujeito simples; dois ou mais, coordenados, dão um sujeito composto.`,
      examples: [
        { tag: "Simples", ex: `<b>Baltasar</b> partiu para Mafra ao amanhecer.`, why: `Há um único grupo nominal. Se o verbo passa ao plural, o constituinte também tem de mudar: «Baltasar e Blimunda <i>partiram</i>».` },
        { tag: "Composto", ex: `<b>Baltasar e Blimunda</b> partiram para Mafra ao amanhecer.`, why: `Dois grupos nominais ligados por «e». O plural «partiram» concorda com os dois em conjunto. O teste do pronome confirma: «<i>Eles</i> partiram».` },
        { tag: "Ordem inversa", ex: `Chegaram <b>os bois de Pero Pinheiro</b>.`, why: `O sujeito vem depois do verbo e continua a controlá-lo: «Chegou <i>o boi</i>» / «Chegaram <i>os bois</i>». A posição não decide a função.` },
        { tag: "Oração", ex: `<b>Que a passarola voasse</b> parecia impossível.`, why: `A oração completiva é o sujeito. Substitui-se por «isso»: «<i>Isso</i> parecia impossível». O verbo fica no singular, porque a oração conta como um só constituinte.` },
      ],
      tips: [
        `O sujeito nem sempre está antes do verbo. Em «Chegaram os bois», quem concorda com «chegaram» é «os bois».`,
        `Não confundas com o vocativo. Em «Blimunda, guarda o frasco», «Blimunda» não controla a concordância: o verbo está na 2.ª pessoa e o sujeito é «tu».`,
        `Sujeito oracional: se a oração se substitui por «isso» e o verbo concorda no singular, ela é o sujeito.`,
      ],
    },
    {
      id: "f-sujeito-nulo", t: "Sujeito nulo: subentendido e indeterminado",
      def: [
        { src: DT + ", «Sujeito nulo»", txt: `Sujeito sem realização lexical. […] O sujeito nulo pode não ter qualquer interpretação, […] sendo neste caso designado de expletivo; pode ser interpretado como tendo um referente específico que é recuperado através da flexão verbal, através de um processo anafórico ou contextualmente, sendo neste caso designado de subentendido; pode ainda ter como referente uma entidade não específica, parafraseável por "alguém", sendo neste caso designado de indeterminado.` },
      ],
      exp: `O sujeito nulo não está escrito, mas a função continua lá. Há três leituras: subentendido (recuperamos quem é, pela desinência, pelo texto ou pelo contexto), indeterminado (equivale a «alguém», sem um referente preciso) e expletivo (não há um referente, como nos verbos meteorológicos e no «haver» impessoal).`,
      examples: [
        { tag: "Subentendido", ex: `<b>Guardámos</b> o segredo da passarola.`, why: `Ninguém está escrito, mas «-ámos» recupera um referente preciso: «nós». O mesmo acontece em «Cheguei a Mafra ao anoitecer» («eu»).` },
        { tag: "Indeterminado", ex: `<b>Dizem</b> que a máquina voou sobre Lisboa.`, why: `«Dizem» não aponta para ninguém em concreto. Parafraseia-se por «alguém diz». Também é indeterminado «Na obra <b>trabalha-se</b> de sol a sol».` },
        { tag: "Expletivo", ex: `<b>Choveu</b> toda a noite. · <b>Há</b> pedras na estrada.`, why: `Nem «choveu» nem o «haver» impessoal têm um sujeito com referente. «Pedras» não é sujeito: o verbo não concorda («havia pedras», e não «haviam pedras»).` },
        { tag: "Não confundir", ex: `<b>Construíram-se</b> duas asas na quinta.`, why: `Aqui o verbo concorda com «duas asas». É passiva reflexa: o sujeito está escrito («duas asas»), não é nulo indeterminado. Compara com «Trabalha-se de sol a sol», em que não há grupo nominal com que o verbo concorde.` },
      ],
      tips: [
        `Subentendido: consegues dizer quem é (eu, tu, nós, ele…). Indeterminado: só podes dizer «alguém». Expletivo: não há quem.`,
        `Com «haver» no sentido de «existir», o grupo nominal é complemento direto. Por isso o verbo fica no singular: «Há / havia pedras».`,
        `O «se» indeterminado não faz o verbo concordar com um grupo nominal. Se há concordância («venderam-se as pedras»), o grupo é sujeito de uma passiva.`,
      ],
    },
    {
      id: "f-predicado", t: "Predicado",
      def: [{ src: DT + ", «Predicado»", txt: `Função sintáctica desempenhada pelo grupo verbal.` }],
      exp: `O predicado é o grupo verbal inteiro: o verbo e tudo o que depende dele (complementos, predicativos e modificadores do grupo verbal). Fica de fora o sujeito, e também o vocativo e o modificador da frase, que estão à margem do grupo verbal.`,
      examples: [
        { tag: "Grupo verbal", ex: `O rei <b>inspecionou as obras do convento ao fim da tarde</b>.`, why: `Não é só «inspecionou». Entram o complemento direto e o modificador. O sujeito, «O rei», fica de fora.` },
        { tag: "Verbo só", ex: `Os bois <b>pararam</b>.`, why: `Quando o verbo não traz mais nada consigo, o predicado reduz-se a esse verbo. A função continua a ser a do grupo verbal.` },
        { tag: "Sujeito nulo", ex: `<b>Guarda o frasco até ao inverno.</b>`, why: `O sujeito é nulo («tu») e não está escrito. O predicado é na mesma o grupo verbal: «guarda o frasco até ao inverno».` },
      ],
      tips: [
        `Predicado ≠ verbo. Em «inspecionou as obras ao fim da tarde», os três constituintes fazem parte do predicado.`,
        `Corta o sujeito. O que sobra do grupo verbal é o predicado. Vocativo e modificador da frase também se cortam: estão fora desse grupo.`,
      ],
    },
    {
      id: "f-vocativo", t: "Vocativo",
      def: [{ src: DT + ", «Vocativo»", txt: `Função sintáctica desempenhada por um constituinte que não controla a concordância verbal e que é utilizada em contextos de chamamento ou interpelação do interlocutor. O vocativo ocorre muito frequentemente em frases imperativas, interrogativas e exclamativas.` }],
      exp: `O vocativo chama ou interpela quem ouve. Não é sujeito: não controla a concordância e, na escrita, fica isolado por vírgula. O sujeito da frase, muitas vezes nulo, é quem pratica a ação — em regra «tu» ou «você».`,
      examples: [
        { tag: "Chamamento", ex: `<b>Blimunda</b>, guarda bem este frasco!`, why: `«Blimunda» serve para chamar. O verbo «guarda» está na 2.ª pessoa e concorda com um sujeito nulo, «tu».` },
        { tag: "Com o sujeito explícito", ex: `<b>Blimunda</b>, guarda <b>tu</b> o frasco.`, why: `Vocativo e sujeito coexistem. «Blimunda» interpela; «tu» é que controla a concordância de «guarda».` },
        { tag: "Pergunta", ex: `<b>Padre Bartolomeu</b>, a máquina voa hoje?`, why: `O vocativo também aparece em frases interrogativas. Não responde à pergunta nem é o sujeito de «voa».` },
      ],
      tips: [
        `Na escrita, o vocativo separa-se sempre por vírgula. Sem vírgula, «Blimunda guarda o frasco» tem «Blimunda» como sujeito.`,
        `Ao identificar o interlocutor, o vocativo funciona também como deítico pessoal.`,
        `Teste: se podes acrescentar «tu» ou «você» como sujeito sem mudar o papel do nome isolado, esse nome é vocativo.`,
      ],
    },
    {
      id: "f-mod-frase", t: "Modificador da frase",
      def: [{ src: DT + ", «Modificador»", txt: `Função sintáctica desempenhada por constituintes não seleccionados por nenhum elemento do grupo sintáctico de que fazem parte. Por não serem seleccionados, a sua omissão geralmente não afecta a gramaticalidade de uma frase. Os modificadores podem relacionar-se com frases ou orações, constituintes verbais ou nominais. […] [Felizmente], vou ficar em casa.` }],
      exp: `O modificador da frase comenta o facto inteiro — a avaliação, a atitude ou o ponto de vista de quem fala. Não é exigido por nenhuma palavra, não diz como a ação decorreu e costuma aparecer à margem, entre vírgulas. Se só disser como, quando ou onde se deu a ação, já é modificador do grupo verbal.`,
      examples: [
        { tag: "Avaliação", ex: `<b>Felizmente</b>, a passarola levantou voo.`, why: `«Felizmente» não diz de que modo a passarola voou: avalia o acontecimento todo. Sem ele, a frase continua gramatical.` },
        { tag: "Ponto de vista", ex: `<b>Na minha opinião</b>, o convento é grande de mais para quem o constrói.`, why: `A expressão marca a atitude de quem fala sobre a frase inteira. Está fora do grupo verbal.` },
        { tag: "No meio da frase", ex: `A passarola, <b>felizmente</b>, levantou voo.`, why: `O mesmo modificador pode vir parentético, entre vírgulas. Continua a comentar o facto, não a maneira de voar.` },
        { tag: "Não confundir", ex: `A passarola levantou voo <b>lentamente</b>.`, why: `«Lentamente» diz como decorreu a ação. É modificador do grupo verbal, não da frase.` },
      ],
      tips: [
        `Pergunta: isto avalia o facto todo ou descreve a ação? Avaliação («felizmente», «infelizmente», «provavelmente», «francamente») → modificador da frase. Maneira, tempo ou lugar da ação → modificador do grupo verbal.`,
        `Omitir um modificador não torna a frase incorreta. Isso separa-o de um complemento, mas não chega para saber se modifica a frase ou o grupo verbal: essa diferença está no alcance.`,
      ],
    },
    {
      id: "f-cd", head: "Dentro do grupo verbal", t: "Complemento direto",
      def: [{ src: DT + ", «Complemento directo»", txt: `Complemento seleccionado pelo verbo, que pode ter uma das seguintes formas: - grupo nominal substituível por um pronome pessoal acusativo ("o", "a", "os" ou "as"); - oração subordinada substantiva substituível pelo pronome demonstrativo átono "o".` }],
      exp: `O complemento direto é exigido pelo verbo e responde, em regra, a «o quê?» ou «quem?», sem preposição. O teste do DT é a substituição pelo pronome acusativo: o, a, os, as. Se for uma oração, o pronome é «o».`,
      examples: [
        { tag: "Grupo nominal", ex: `D. João V prometeu <b>um convento</b> aos franciscanos.`, why: `«Prometer» exige que se diga o que se promete. «Um convento» não tem preposição e substitui-se por «o»: «prometeu-<b>o</b>».` },
        { tag: "Oração", ex: `O padre disse <b>que a máquina voaria</b>.`, why: `A completiva ocupa o lugar de um grupo nominal. O teste é o mesmo: «O padre disse-<b>o</b>». O «que» não tem antecedente: é conjunção, não pronome relativo.` },
        { tag: "Pronome antes do verbo", ex: `Baltasar não encontrou <b>os desenhos</b>.`, why: `Na negativa, o pronome passa para antes do verbo, mas a função não muda: «Baltasar não <b>os</b> encontrou».` },
        { tag: "Não confundir", ex: `O padre entregou os desenhos <b>a Baltasar</b>.`, why: `«A Baltasar» tem preposição e substitui-se por «lhe», não por «o». É complemento indireto. O direto, aqui, é «os desenhos» («entregou-<b>os</b>»).` },
      ],
      tips: [
        `O teste não é a pergunta «o quê?», que também serve a outros constituintes. É a substituição por o, a, os, as.`,
        `Complemento direto oracional: substitui a oração toda por «o». «Disse que voaria» → «disse-o».`,
        `Um grupo com preposição não é complemento direto, mesmo quando o verbo o exige. «Gostava de Blimunda» é oblíquo.`,
      ],
    },
    {
      id: "f-ci", t: "Complemento indireto",
      def: [{ src: DT + ", «Complemento indirecto»", txt: `Complemento seleccionado pelo verbo, que tem a forma de grupo preposicional e pode ser substituído pelo pronome pessoal na sua forma dativa ("lhe" / "lhes").` }],
      exp: `O complemento indireto é exigido pelo verbo, tem preposição (em regra «a») e substitui-se por «lhe» ou «lhes». Se o grupo preposicional não aceitar «lhe», não é indireto: é oblíquo.`,
      examples: [
        { tag: "Singular", ex: `O padre entregou os desenhos <b>a Baltasar</b>.`, why: `«Entregar» pede que se diga a quem. O grupo substitui-se por «lhe»: «entregou-<b>lhe</b> os desenhos».` },
        { tag: "Plural", ex: `D. João V prometeu um convento <b>aos franciscanos</b>.`, why: `O destinatário está no plural, por isso o pronome também: «prometeu-<b>lhes</b> um convento».` },
        { tag: "Com direto ao lado", ex: `O padre escreveu <b>uma carta</b> <b>à rainha</b>.`, why: `Há dois complementos. «Uma carta» → «escreveu-<b>a</b>» (direto). «À rainha» → «escreveu-<b>lhe</b>» (indireto).` },
        { tag: "Não confundir", ex: `Baltasar gostava <b>de Blimunda</b>.`, why: `O grupo é exigido e tem preposição, mas «*gostava-lhe» não vale por «gostava de Blimunda». É complemento oblíquo.` },
      ],
      tips: [
        `Indireto = selecionado + grupo preposicional + «lhe/lhes». Falha um destes três, e já não é indireto.`,
        `«Lhe» nunca substitui um complemento direto. «Vi o padre» → «vi-<b>o</b>», e não «vi-lhe».`,
        `Não confundas o indireto com um modificador de destino não exigido. «Entregou a carta a Baltasar» (indireto) ≠ «Caminhou até Mafra» (modificador: «caminhar» não exige destino).`,
      ],
    },
    {
      id: "f-obliquo", t: "Complemento oblíquo",
      def: [{ src: DT + ", «Complemento oblíquo»", txt: `Complemento seleccionado pelo verbo, que pode ter uma das seguintes formas: - grupo preposicional que não é substituível pelo pronome pessoal na sua forma dativa ("lhe" / "lhes"). - grupo adverbial. - a coordenação de qualquer uma destas formas. (i) O João foi [a Nova Iorque]. *O João foi-lhe.` }],
      exp: `O oblíquo é exigido pelo verbo, mas não passa no teste do «lhe». Pode ser um grupo preposicional («gostar de», «ir a», «morar em») ou um advérbio selecionado («morar ali»). Sem ele, o verbo fica incompleto no sentido em que está a ser usado.`,
      examples: [
        { tag: "Preposição «de»", ex: `Baltasar gostava <b>de Blimunda</b>.`, why: `«Gostar» fica incompleto sem o grupo. Não há substituto «lhe»: «*gostava-lhe» não recupera «de Blimunda».` },
        { tag: "Preposição «a»", ex: `Os homens foram <b>a Pero Pinheiro</b>.`, why: `«Ir», neste sentido, exige um destino. O DT regista o teste: «O João foi a Nova Iorque», mas «*O João foi-lhe».` },
        { tag: "Advérbio", ex: `Baltasar mora <b>ali</b>.`, why: `«Ali» não tem preposição, mas é exigido por «morar» (mora-se nalgum sítio). Advérbio selecionado pelo verbo = oblíquo.` },
        { tag: "Não confundir", ex: `Baltasar trabalhou <b>em Mafra</b>.`, why: `«Trabalhar» não exige lugar: «Baltasar trabalhou» continua completo. «Em Mafra» é modificador do grupo verbal.` },
      ],
      tips: [
        `A diferença para o indireto é só o pronome. Se «lhe/lhes» funciona, é indireto. Se não funciona, e o verbo mesmo assim exige o grupo, é oblíquo.`,
        `A diferença para o modificador é a seleção. Tira o constituinte: se o verbo fica semanticamente incompleto («gostava», «foram», «mora»), era complemento. Se a frase continua boa («trabalhou»), era modificador.`,
        `Oblíquo também pode ser oracional: «Baltasar gostava <b>de que a obra acabasse</b>».`,
      ],
    },
    {
      id: "f-agente", t: "Complemento agente da passiva",
      def: [{ src: DT + ", «Complemento agente da passiva»", txt: `Função sintáctica desempenhada por um grupo preposicional presente numa frase passiva, que corresponde ao sujeito na frase activa com o mesmo significado.` }],
      exp: `Só existe na voz passiva (ser + particípio). É o grupo preposicional, em regra com «por», que na frase ativa correspondente seria o sujeito. Esse é o teste: passa a frase para a ativa e vê o que ficou sujeito.`,
      examples: [
        { tag: "Ativa correspondente", ex: `A passarola foi construída <b>por Baltasar</b>.`, why: `Na ativa, «por Baltasar» torna-se sujeito: «<i>Baltasar</i> construiu a passarola».` },
        { tag: "Agente no plural", ex: `A pedra foi trazida <b>pelos bois</b>.`, why: `«Pelos bois» corresponde ao sujeito da ativa: «<i>Os bois</i> trouxeram a pedra».` },
        { tag: "Ao lado de outros complementos", ex: `Os desenhos foram entregues <b>pelo padre</b> ao rei.`, why: `«Pelo padre» é o agente (ativa: «<i>O padre</i> entregou os desenhos ao rei»). «Ao rei» é outro constituinte: o complemento indireto, que se mantém na passiva.` },
        { tag: "Passiva sem agente", ex: `A passarola foi escondida numa quinta.`, why: `Há passiva («foi escondida»), mas ninguém diz por quem. Sem o grupo preposicional, não há complemento agente.` },
      ],
      tips: [
        `Teste único: frase ativa com o mesmo significado. O agente da passiva é o que nessa frase é sujeito.`,
        `Não basta haver «por». Em «lutou pelo segredo», não há passiva, logo não há agente da passiva.`,
        `O particípio concorda com o sujeito da passiva («foi construída», «foram entregues»), não com o agente.`,
      ],
    },
    {
      id: "f-pred-sujeito", t: "Predicativo do sujeito",
      def: [{ src: DT + ", «Predicativo do sujeito»", txt: `Função sintáctica desempenhada pelo constituinte que ocorre em frases com verbos copulativos, que predica algo acerca do sujeito. O predicativo do sujeito pode ser um grupo nominal, um grupo adjectival, um grupo preposicional ou um grupo adverbial.` }],
      exp: `Com um verbo copulativo (ser, estar, ficar, parecer, permanecer, continuar, andar, tornar-se), o constituinte que atribui uma propriedade, um estado ou uma localização ao sujeito é o predicativo do sujeito. Se for adjetivo ou nome, concorda com o sujeito. Não é complemento direto: não se substitui por «o/a».`,
      examples: [
        { tag: "Adjetivo", ex: `Depois da partida de Baltasar, Blimunda ficou <b>pensativa</b>.`, why: `«Ficar» liga o sujeito a uma propriedade. «Pensativa» concorda com Blimunda: seria «pensativo» se o sujeito fosse Baltasar.` },
        { tag: "Nome", ex: `Blimunda era <b>vidente</b>.`, why: `O grupo nominal diz o que o sujeito é. Não se substitui por «a»: «*Blimunda era-a» não equivale à frase.` },
        { tag: "Grupo preposicional", ex: `O convento está <b>em obras</b>.`, why: `O DT admite predicativo preposicional. «Estar» não descreve uma ação: liga «o convento» ao estado «em obras».` },
        { tag: "Não confundir", ex: `Baltasar mora <b>ali</b>.`, why: `«Ali» também localiza, mas «morar» não é copulativo: exige um oblíquo. O predicativo do sujeito pede verbo copulativo.` },
      ],
      tips: [
        `Lista curta dos copulativos mais frequentes: ser, estar, ficar, parecer, permanecer, continuar, andar, tornar-se.`,
        `O adjetivo predicativo concorda em género e número com o sujeito. Essa concordância é uma pista, não aparece no complemento oblíquo.`,
        `«Ficou pensativa» é predicativo do sujeito. «Mora na quinta» é oblíquo, porque «morar» não é copulativo. Com «ficar», «ficou na quinta» pode ser predicativo de lugar.`
      ],
    },
    {
      id: "f-pred-cd", t: "Predicativo do complemento direto",
      def: [{ src: DT + ", «Predicativo do complemento directo»", txt: `Função sintáctica desempenhada pelo constituinte seleccionado por um verbo transitivo predicativo que predica algo acerca do complemento directo. Neste caso, complemento e predicativo do complemento directo formam o que se pode chamar uma predicação complexa, parafraseável por uma oração completiva finita. […] Achar, chamar, considerar, julgar, tratar, eleger, nomear...` }],
      exp: `Alguns verbos transitivos (considerar, achar, julgar, chamar, tratar, eleger, nomear) pedem duas coisas: um complemento direto e uma propriedade atribuída a esse complemento. Essa propriedade é o predicativo do complemento direto. A paráfrase do DT é uma completiva: «considerar alguém grandioso» = «considerar que alguém é grandioso».`,
      examples: [
        { tag: "Adjetivo", ex: `O rei considerou o projeto <b>grandioso</b>.`, why: `«O projeto» é o direto («considerou-<b>o</b>»). «Grandioso» diz-se do projeto, não do rei. Paráfrase: «considerou <i>que o projeto era grandioso</i>».` },
        { tag: "Nome", ex: `Os pedreiros chamavam Baltasar <b>Sete-Sóis</b>.`, why: `«Chamar», neste sentido, está na lista do DT. «Baltasar» é o direto («chamavam-<b>no</b>»); «Sete-Sóis» é o nome que lhe atribuem.` },
        { tag: "Pronome direto", ex: `Elegeram-<b>no</b> <b>mestre da obra</b>.`, why: `O pronome «no» é o complemento direto. «Mestre da obra» predica algo acerca dele: «elegeram que ele fosse mestre da obra».` },
        { tag: "Não confundir", ex: `O rei considerou <b>o projeto</b>.`, why: `Sem a propriedade atribuída ao projeto, «o projeto» é apenas complemento direto. O predicativo só aparece quando o verbo atribui um estado ou um nome a esse complemento.` },
      ],
      tips: [
        `Dois testes juntos: (1) o outro constituinte substitui-se por o/a/os/as; (2) a frase parafraseia-se por «que [direto] é / está [predicativo]».`,
        `O adjetivo concorda com o complemento direto, não com o sujeito: «considerou a obra grandiosa» / «considerou o projeto grandioso».`,
        `Verbos típicos: achar, chamar, considerar, julgar, tratar, eleger, nomear.`,
      ],
    },
    {
      id: "f-mod-gv", t: "Modificador do grupo verbal",
      def: [{ src: DT + ", «Modificador»", txt: `Função sintáctica desempenhada por constituintes não seleccionados por nenhum elemento do grupo sintáctico de que fazem parte. […] Os modificadores podem ter diferentes formas e diferentes valores semânticos. […] A Ana cantou [naquela sala]. A Ana cantou [naquele dia]. A Ana cantou [daquela maneira].` }],
      exp: `O modificador do grupo verbal acrescenta uma circunstância à ação: tempo, lugar, modo, quantidade, companhia, instrumento. Não é selecionado — a frase continua completa sem ele — e diz respeito ao verbo, não à frase toda nem a um nome.`,
      examples: [
        { tag: "Tempo", ex: `Baltasar estudou o desenho <b>durante a pausa</b>.`, why: `«Durante a pausa» situa a ação, mas «estudar» não o exige: «Baltasar estudou o desenho» continua completo.` },
        { tag: "Lugar", ex: `Baltasar trabalhou <b>em Mafra</b>.`, why: `O lugar é uma circunstância. «Trabalhar» não seleciona «em Mafra», ao contrário de «ir» ou «morar».` },
        { tag: "Modo", ex: `Os bois avançavam <b>devagar</b>.`, why: `«Devagar» diz como decorreu a ação. Não é exigido e não comenta a frase inteira (não é «felizmente»).` },
        { tag: "Não confundir", ex: `Os homens foram <b>a Pero Pinheiro</b>.`, why: `O destino é exigido por «ir». Constituinte selecionado que não se substitui por «lhe» = complemento oblíquo, não modificador.` },
      ],
      tips: [
        `Tira o constituinte. Frase completa → pode ser modificador. Verbo incompleto («foram», «gostava», «mora») → é complemento.`,
        `Os exemplos do DT cobrem lugar, tempo e modo: «cantou naquela sala / naquele dia / daquela maneira». Nenhum é exigido por «cantar».`,
        `Modificador do grupo verbal ≠ modificador da frase. «Lentamente» restringe a ação; «felizmente» avalia o facto todo.`,
      ],
    },
    {
      id: "f-cn", head: "Dentro do grupo nominal e adjetival", t: "Complemento do nome",
      def: [{ src: DT + ", «Complemento do nome»", txt: `Complemento seleccionado por um nome. O complemento do nome pode ser um grupo preposicional (oracional ou não oracional) ou, menos frequentemente, um grupo adjectival. […] Os complementos do nome são sempre de preenchimento opcional. […] [A construção [do edifício]] parece-me difícil.` }],
      exp: `O complemento do nome é pedido pelo nome, não pelo verbo da frase. É típico dos nomes derivados de verbos ou de adjetivos («construção», «entrega», «medo», «certeza»): herdam o complemento do verbo ou do adjetivo de que vêm. O DT sublinha que o preenchimento é sempre opcional — podes omiti-lo e a frase continua gramatical.`,
      examples: [
        { tag: "Nome deverbal", ex: `A construção <b>do convento</b> durou décadas.`, why: `«Construção» vem de «construir alguma coisa». «Do convento» corresponde ao complemento direto de «construir o convento». Pode omitir-se: «A construção durou décadas».` },
        { tag: "Nome de sentimento", ex: `O medo <b>do fogo</b> atrasava o trabalho nas forjas.`, why: `«Medo» seleciona «de + alguma coisa», como «ter medo de». O grupo depende do nome, não de «atrasava».` },
        { tag: "Oração", ex: `Tinha a certeza <b>de que a máquina voaria</b>.`, why: `O complemento do nome também pode ser oracional. «Certeza» pede «de que…», tal como o adjetivo «certo de que…».` },
        { tag: "Não confundir", ex: `As pedras <b>de Pero Pinheiro</b> chegaram a Mafra.`, why: `«Pedras» não exige «de Pero Pinheiro»: o grupo apenas restringe de que pedras se fala. É modificador restritivo do nome, não complemento.` },
      ],
      tips: [
        `Pergunta de que palavra depende o grupo. Se depende de um nome que «pede» esse complemento (construção de, medo de, entrega de, ideia de), é complemento do nome.`,
        `Ser opcional não o torna modificador. O DT diz que o complemento do nome é sempre de preenchimento opcional. A diferença está na seleção, não na omissão.`,
        `Nomes que o costumam ter: derivados de verbos (construção, entrega), nomes como «medo», «ideia», «desejo», «certeza», e nomes de parentesco ou de parte (o filho de…, a asa da passarola).`,
      ],
    },
    {
      id: "f-cadj", t: "Complemento do adjetivo",
      def: [{ src: DT + ", «Complemento do adjectivo»", txt: `Complemento seleccionado por um adjectivo. O complemento do adjectivo pode ser um grupo preposicional (oracional ou não oracional). Os complementos do adjectivo são, muitas vezes, de preenchimento opcional.` }],
      exp: `O complemento do adjetivo depende do adjetivo, não do verbo. É um grupo preposicional, por vezes uma oração, pedido por adjetivos como «orgulhoso de», «convicto de», «útil a», «necessário a». Muitas vezes podes omiti-lo, mas a seleção continua a ser do adjetivo.`,
      examples: [
        { tag: "Grupo preposicional", ex: `Blimunda estava orgulhosa <b>do trabalho de Baltasar</b>.`, why: `Está-se orgulhoso <i>de alguma coisa</i>. O grupo depende de «orgulhosa», não de «estar». «Estar» apenas liga o sujeito ao adjetivo.` },
        { tag: "Outra preposição", ex: `Aquelas cordas eram úteis <b>à obra</b>.`, why: `«Útil» seleciona «a + aquilo para que serve». O complemento é do adjetivo «úteis», que concorda com «cordas».` },
        { tag: "Oração", ex: `O padre estava convicto <b>de que a máquina voaria</b>.`, why: `O complemento do adjetivo pode ser oracional: «convicto de que…». Sem a oração, «convicto» fica sem o conteúdo da convicção.` },
        { tag: "Não confundir", ex: `Blimunda estava <b>orgulhosa</b>.`, why: `Aqui «orgulhosa» é predicativo do sujeito, e o complemento do adjetivo foi omitido — o DT permite essa omissão. Não há grupo para classificar como complemento.` },
      ],
      tips: [
        `Corta o verbo copulativo na análise: o grupo preposicional pede-o o adjetivo («orgulhosa de», «necessário a», «capaz de»), não «estar» ou «ficar».`,
        `Também há complemento do adjetivo fora do predicativo: «uma mulher orgulhosa <b>do seu ofício</b>».`,
        `Preenchimento muitas vezes opcional, tal como no complemento do nome. Classifica pela seleção, não por a frase sobreviver sem o grupo.`,
      ],
    },
    {
      id: "f-mod-restritivo", t: "Modificador restritivo do nome",
      def: [{ src: DT + ", «Modificador restritivo»", txt: `Modificador do nome que limita, i.e., restringe a referência do nome que modifica. Os elementos que podem funcionar como modificadores restritivos do nome podem ser grupos adjectivais, grupos preposicionais ou orações subordinadas adjectivas. […] Na escrita, os modificadores restritivos não podem ser separados por vírgulas dos nomes a que se referem.` }],
      exp: `O modificador restritivo limita o conjunto de que se fala: não é «qualquer» referente do nome, é só a parte que o modificador recorta. Não é exigido pelo nome (não é complemento) e, na escrita, não se separa por vírgulas. Pode ser um adjetivo, um grupo preposicional ou uma oração adjetiva restritiva.`,
      examples: [
        { tag: "Grupo preposicional", ex: `As pedras <b>de Pero Pinheiro</b> chegaram a Mafra em carros de bois.`, why: `Não são todas as pedras: só as que vieram de Pero Pinheiro. «Pedras» não exige esse grupo, e não há vírgulas.` },
        { tag: "Adjetivo", ex: `Os homens escolheram os materiais <b>mais resistentes</b>.`, why: `«Mais resistentes» recorta uma parte dos materiais. Grupo adjetival colado ao nome = modificador restritivo.` },
        { tag: "Oração", ex: `Os bois <b>que vinham de mais longe</b> chegaram exaustos.`, why: `A relativa restringe o antecedente: só esses bois, não os outros. É um modificador restritivo com forma de oração. Sem vírgulas.` },
        { tag: "Não confundir", ex: `A construção <b>do convento</b> durou décadas.`, why: `«Construção» seleciona o grupo (vem de «construir alguma coisa»). Selecionado pelo nome = complemento do nome, mesmo sendo omisso possível.` },
      ],
      tips: [
        `Teste do recorte: se apagas o modificador, falas de um conjunto maior? Se sim, era restritivo. «As pedras chegaram» já não diz quais.`,
        `Na escrita, restritivo não leva vírgulas. Vírgulas à volta de um modificador do nome são sinal de apositivo.`,
        `Restritivo ≠ complemento do nome. Os dois podem ser grupos com «de». A pergunta é se o nome os exige (construção de, medo de) ou se apenas delimitam (pedras de Pero Pinheiro).`,
      ],
    },
    {
      id: "f-mod-apositivo", t: "Modificador apositivo do nome",
      def: [{ src: DT + ", «Modificador apositivo»", txt: `Modificador do nome que não restringe a referência do nome que modifica. Os elementos que podem funcionar como modificadores apositivos são, tipicamente, grupos nominais ou orações relativas explicativas. […] Na escrita, os modificadores apositivos são sempre separados por vírgulas dos nomes a que se referem.` }],
      exp: `O apositivo acrescenta uma informação sobre o nome, mas não ajuda a identificar de quem ou de quê se fala: o referente é o mesmo com ou sem ele. Na escrita, fica sempre entre vírgulas (ou entre uma vírgula e o ponto, se fechar a frase). A forma típica é um grupo nominal ou uma relativa explicativa.`,
      examples: [
        { tag: "Grupo nominal", ex: `O padre Bartolomeu, <b>o Voador</b>, escondeu a passarola numa quinta.`, why: `«O Voador» não escolhe um Bartolomeu entre vários: acrescenta um nome a alguém já identificado. Vai entre vírgulas.` },
        { tag: "Título", ex: `D. João V, <b>rei de Portugal</b>, prometeu o convento.`, why: `«Rei de Portugal» informa, não restringe. Sem o apositivo, «D. João V» continua a referir a mesma pessoa.` },
        { tag: "Relativa explicativa", ex: `Blimunda, <b>que via por dentro das pessoas</b>, recolhia as vontades.`, why: `A oração é modificador apositivo do nome. As vírgulas separam-na, e o referente de «Blimunda» não muda se a tirares.` },
        { tag: "Não confundir", ex: `Os bois <b>que vinham de mais longe</b> chegaram exaustos.`, why: `Sem vírgulas, a relativa restringe: só uma parte dos bois. Isso é modificador restritivo, não apositivo.` },
      ],
      tips: [
        `Vírgulas obrigatórias. Se o grupo do nome não tem vírgulas, não o classifiques como apositivo.`,
        `Teste do referente: tira o constituinte. Se continuas a falar exatamente da mesma entidade, era apositivo. Se passas a falar de um conjunto maior, era restritivo.`,
        `Formas típicas do DT: grupo nominal («o Voador», «rei de Portugal») e oração relativa explicativa.`,
      ],
    },
  ],
};
