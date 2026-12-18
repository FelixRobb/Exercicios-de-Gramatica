// Deíticos. Definições: DT 2008, grafia original.
const DT = "DT 2008";

module.exports = {
  id: "deiticos",
  title: "Deíticos",
  intro: `Os deíticos são palavras que só se interpretam se soubermos <em>quem</em> fala, <em>a quem</em>, <em>onde</em> e <em>quando</em>. «Eu estou aqui hoje» significa coisas diferentes consoante quem o diz, onde e em que dia. Em cada ponto: a definição oficial, o teste, vários exemplos e dicas para os separar da anáfora.`,
  sections: [
    {
      id: "d-deixis", head: "Visão geral", t: "Deixis",
      def: [{ src: DT + ", «Deixis»", txt: `Fenómeno de referenciação dependente e constitutiva de enunciação. Os deícticos remetem verbalmente para referentes específicos do acto enunciativo. […] Estes signos assinalam o sujeito enunciador, o sujeito a quem se dirige o acto enunciativo, o tempo e o espaço da enunciação […]. A rede de referenciação instituída pelos deícticos tem como ponto primordial de cálculo o sujeito que fala, no momento em que fala.` }],
      exp: `Um deítico não tem referente fixo no dicionário. O ponto de cálculo é, como diz o DT, quem fala, no momento em que fala. Mudando o locutor, o lugar ou o dia, a mesma palavra passa a referir outra pessoa, outro sítio ou outro tempo. Daí as três coordenadas: pessoal, espacial e temporal.`,
      examples: [
        { tag: "Três coordenadas", ex: `«<b>Eu</b> volto <b>aqui</b> <b>amanhã</b>», disse Baltasar a Blimunda.`, why: `«Eu» é quem fala, «aqui» é o lugar dessa fala, «amanhã» é o dia seguinte ao da fala. Se fosse Blimunda a dizê-lo noutro sítio, os três referentes mudavam.` },
        { tag: "O mesmo enunciado, outro locutor", ex: `No dia seguinte, Blimunda repete: «<b>Eu</b> volto <b>aqui</b> <b>amanhã</b>.»`, why: `As palavras são iguais às de Baltasar. «Eu» passa a ser Blimunda, «aqui» é o lugar dela e «amanhã» é outro dia. É isto que torna a referência deítica.` },
        { tag: "Não confundir", ex: `Baltasar chegou a Mafra. <b>Ali</b> encontrou trabalho.`, why: `«Ali» retoma «Mafra», já escrito no texto. Interpreta-se pelo antecedente, não pelo lugar em que o narrador está. É anáfora, não deixis.` },
      ],
      tips: [
        `Pergunta única: para saber a que se refere, preciso da situação de fala (quem, onde, quando) ou de uma expressão já dita no texto? Situação → deítico. Texto → anáfora.`,
        `O centro do sistema é o locutor, no momento da fala. «Tu», «aqui» e «agora» calculam-se todos a partir daí.`,
        `Num romance, a situação de fala pode ser a da personagem que está a falar em discurso direto, não a do narrador nem a do leitor.`,
      ],
    },
    {
      id: "d-pessoal", head: "Tipos", t: "Deixis pessoal",
      def: [{ src: DT + ", «Deixis»", txt: `"Eu" é aquele que diz "eu" no momento em que o diz. É esta a coordenada enunciativa que gera todas as outras. "Tu" é aquele a quem o "eu" se dirige […]. Têm portanto referenciação deíctica: pronomes pessoais, pronomes e determinantes possessivos […], os tempos verbais […].` }],
      exp: `A deixis pessoal aponta para os participantes da enunciação: quem fala e a quem se fala. Entram os pronomes de 1.ª e 2.ª pessoa, os possessivos correspondentes, o vocativo e as desinências verbais dessas pessoas. A 3.ª pessoa, em regra, fica de fora: refere alguém que não é locutor nem interlocutor.`,
      examples: [
        { tag: "Locutor e interlocutor", ex: `«<b>Senhor padre</b>, <b>nós</b> guardaremos o <b>vosso</b> segredo», prometeu Blimunda.`, why: `O vocativo identifica o interlocutor, «nós» inclui quem fala e «vosso» refere-se a quem ouve. Os três são deíticos pessoais.` },
        { tag: "Desinência", ex: `«Amanhã <b>tenho</b> a asa pronta.»`, why: `Não há pronome «eu», mas «tenho» está na 1.ª pessoa. A desinência identifica o locutor. O DT inclui os tempos e as pessoas verbais na referenciação deítica.` },
        { tag: "Possessivo", ex: `«Não toques nos <b>meus</b> desenhos», disse o padre.`, why: `«Meus» calcula-se a partir de quem fala. Na boca de Baltasar, os desenhos seriam outros.` },
        { tag: "Não confundir", ex: `Baltasar escondeu a máquina. <b>Ele</b> não contou a ninguém.`, why: `«Ele» retoma «Baltasar» no texto. Não é quem fala nem quem ouve. É anáfora de 3.ª pessoa, não deixis pessoal.` },
      ],
      tips: [
        `Pessoal: 1.ª pessoa (eu, nós, meu, nosso, desinência) e 2.ª (tu, vós, você, teu, vosso, vocativo). 3.ª pessoa («ele», «lhe», «seu» a retomar alguém do texto) é quase sempre anáfora.`,
        `O vocativo é, ao mesmo tempo, uma função sintática e um deítico pessoal: nomeia o interlocutor.`,
        `«Você» e «o senhor» dirigidos a quem ouve são deíticos, mesmo quando o verbo vai para a 3.ª pessoa.`,
      ],
    },
    {
      id: "d-espacial", t: "Deixis espacial",
      def: [{ src: DT + ", «Deixis»", txt: `"aqui" é o espaço em que o "eu" fala; […] Têm portanto referenciação deíctica: […] pronomes e determinantes demonstrativos, artigos, advérbios com valor locativo e temporal […] e ainda algumas preposições e locuções prepositivas […].` }],
      exp: `A deixis espacial localiza pessoas e objetos em relação ao lugar de quem fala. O sistema dos demonstrativos tem três graus: junto do locutor (este, aqui), junto do interlocutor (esse, aí) e afastado de ambos (aquele, ali, lá). Também são deíticos os verbos de movimento orientados para quem fala ou no sentido contrário.`,
      examples: [
        { tag: "Três graus", ex: `«Põe <b>essa</b> asa <b>aí</b> e traz-me <b>aquela</b> corda que está <b>lá</b> fora», pediu Baltasar.`, why: `«Essa» e «aí» ficam do lado de quem ouve; «aquela» e «lá» ficam longe dos dois. Sem ver a cena, não se sabe que asa nem que corda são.` },
        { tag: "Junto de quem fala", ex: `«O risco está <b>aqui</b>, debaixo <b>deste</b> prego.»`, why: `«Aqui» é, pela definição do DT, o espaço em que o «eu» fala. «Deste» acompanha esse mesmo grau.` },
        { tag: "Verbos de movimento", ex: `«<b>Traz</b> a corda» / «<b>Leva</b> a corda para a quinta.»`, why: `«Trazer» e «vir» orientam o movimento para quem fala. «Levar» e «ir» orientam-no para longe. O referente espacial muda com a posição do locutor.` },
        { tag: "Não confundir", ex: `O padre foi para a quinta. <b>Lá</b> escondeu os desenhos.`, why: `Se «lá» retoma «a quinta», já nomeada, a interpretação faz-se pelo texto: é anáfora. «Lá» só é deítico quando o lugar se calcula pela situação, não por um antecedente.` },
      ],
      tips: [
        `Memoriza o triângulo: este / aqui (locutor) — esse / aí (interlocutor) — aquele / ali, lá (afastado dos dois).`,
        `«Vir» e «trazer» apontam para o lugar de quem fala. «Ir» e «levar» apontam para fora desse lugar.`,
        `O mesmo advérbio pode ser deítico ou anafórico. Decide a pergunta: o lugar está na cena da fala ou numa palavra anterior?`,
      ],
    },
    {
      id: "d-temporal", t: "Deixis temporal",
      def: [{ src: DT + ", «Deixis»", txt: `"agora" é o momento em que o "eu" fala; […] "ontem", "hoje", "amanhã" são formas adverbiais que remetem para um tempo anterior, simultâneo ou posterior ao tempo em que o "eu" fala. Têm portanto referenciação deíctica: […] advérbios com valor locativo e temporal, os tempos verbais […], alguns adjectivos (actual, contemporâneo, futuro, etc.) e alguns nomes (véspera).` }],
      exp: `A deixis temporal conta o tempo a partir do momento em que se fala. «Agora» é esse momento; «ontem», «hoje» e «amanhã» são o dia anterior, o mesmo dia e o dia seguinte. Os tempos verbais também o fazem: o pretérito é anterior à fala, o futuro é posterior. Se o ponto de conta for uma data já dita no texto, a expressão é anafórica, não deítica.`,
      examples: [
        { tag: "Advérbios", ex: `«<b>Ontem</b> a máquina subiu; <b>na próxima semana</b> voará sobre Lisboa», anunciou o padre.`, why: `«Ontem» e «na próxima semana» só se fixam no calendário se soubermos em que dia o padre fala. Mudando esse dia, mudam as datas.` },
        { tag: "Tempos verbais", ex: `«A máquina <b>subiu</b> e <b>voará</b> sobre Lisboa.»`, why: `«Subiu» apresenta o facto como anterior ao momento da fala; «voará», como posterior. O DT inclui os tempos verbais na referenciação deítica.` },
        { tag: "Adjetivo e nome", ex: `«O rei <b>atual</b> não verá a obra acabada. Na <b>véspera</b> da partida, despediu-se.»`, why: `«Atual» conta a partir de agora. «Véspera» está na lista do DT: é o dia anterior ao ponto de referência da enunciação, quando esse ponto é o momento da fala.` },
        { tag: "Não confundir", ex: `Em 1711 o rei prometeu o convento. <b>Nesse ano</b>, Baltasar estava na guerra.`, why: `«Nesse ano» retoma «1711», escrito no texto. O ponto de referência é anafórico. «Este ano», dito por alguém, é que seria deítico.` },
      ],
      tips: [
        `Deítico temporal: hoje, ontem, amanhã, agora, neste momento, na próxima semana, e os tempos verbais medidos a partir da fala.`,
        `Dentro de um relato, «na véspera», «no dia seguinte» e «naquele tempo» costumam ser anafóricos: o dia de referência já foi dito. «Em 1717» é uma data absoluta, também não é deítica.`,
        `O DT inclui na deixis alguns adjetivos («atual», «contemporâneo», «futuro») e nomes como «véspera», quando se calculam a partir do momento da fala.`,
      ],
    },
    {
      id: "d-anafora", head: "Distinguir", t: "Deixis ou anáfora?",
      def: [
        { src: DT + ", «Anáfora (1)»", txt: `Expressão linguística (termo anafórico) cuja interpretação depende da relação de co-referência […] que mantém com outra expressão (o antecedente) que figura anteriormente na linearidade do texto.` },
        { src: DT + ", «Tempo»", txt: `A localização temporal pode ser estabelecida em função do momento em que um enunciado é produzido (funcionando deicticamente), ou em função de um valor temporal expresso que é tomado como ponto de referência ou perspectiva (funcionando anaforicamente).` },
      ],
      exp: `A mesma classe de palavras — demonstrativos, advérbios de lugar e de tempo, pronomes — tanto pode ser deítica como anafórica. A diferença não está na palavra: está na âncora. Deixis ancora na situação de enunciação. Anáfora ancora numa expressão do texto, o antecedente, que vem em regra antes.`,
      examples: [
        { tag: "O par do DT", ex: `O narrador conta que, em 1711, o rei prometeu o convento. <b>Nesse ano</b>, Baltasar estava na guerra.`, why: `«Nesse ano» recupera «1711». Há antecedente. É anáfora. O teste: apaga «em 1711» e «nesse ano» deixa de ter referente.` },
        { tag: "Deítico correspondente", ex: `«<b>Este ano</b> acabamos a obra», disse o mestre.`, why: `«Este ano» é o ano em que o mestre fala. Não há antecedente no texto. Muda o ano da fala e muda o referente.` },
        { tag: "Pronome", ex: `Blimunda guardou as vontades. <b>Elas</b> não cabiam todas no frasco.`, why: `«Elas» retoma «as vontades». Terceira pessoa com antecedente = anáfora, não deixis pessoal.` },
        { tag: "Discurso direto", ex: `Baltasar olhou para a quinta e disse: «Escondemo-la <b>aqui</b>.»`, why: `Dentro das aspas, «aqui» é o lugar da personagem, não uma palavra anterior. O discurso direto reinstala uma situação de fala: o que lá dentro se calcula por essa situação é deítico.` },
      ],
      tips: [
        `Teste prático: risca o contexto verbal. Se a palavra ficar sem referente, era anáfora. Se continuar a perceber-se desde que saibas quem fala, onde e quando, era deítico.`,
        `«Este» junto de quem fala, sem antecedente, é deítico. «Esse» a retomar um nome já dito («Mafra… essa vila») é anafórico.`,
        `Datas absolutas («em 1717») e, num relato, «na véspera», «no dia seguinte» e «naquele tempo» tratam-se como anafóricas ou como datas fixas, não como deíticos.`,
      ],
    },
  ],
};
