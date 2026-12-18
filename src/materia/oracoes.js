// Orações subordinadas. Definições: DT 2008, grafia original.
const DT = "DT 2008";

module.exports = {
  id: "oracoes",
  title: "Orações subordinadas",
  intro: `As orações subordinadas classificam-se pela função que desempenham dentro da frase: ocupam o lugar de um nome (substantivas), de um adjetivo (adjetivas) ou de um advérbio (adverbiais). Classificar uma oração é perguntar que lugar ela ocupa, por que palavra é introduzida e se o verbo é finito ou não finito. Em cada ponto: definição oficial, teste, vários exemplos e dicas.`,
  sections: [
    {
      id: "o-subordinada", head: "Visão geral", t: "Oração subordinada",
      def: [{ src: DT + ", «Oração subordinada»", txt: `Oração, contida numa frase complexa, que desempenha uma função sintáctica na frase em que se encontra. As orações subordinadas podem desempenhar a função sintáctica de sujeito, complemento ou modificador (da frase, do grupo verbal ou do nome). Segundo o tipo de função sintáctica que desempenham, as subordinadas podem ser classificadas como substantivas, adjectivas ou adverbiais.` }],
      exp: `Uma oração subordinada está dentro de outra frase e desempenha lá uma função. O tipo segue essa função: no lugar de um nome, é substantiva; no lugar de um adjetivo (modifica um nome antecedente), é adjetiva; no lugar de um advérbio (modifica o grupo verbal ou a frase), é adverbial.`,
      examples: [
        { tag: "Substantiva", ex: `O padre disse <b>que a máquina voaria</b>.`, why: `A oração ocupa o lugar de um nome: é o que o padre disse, complemento direto («disse-<b>o</b>»).` },
        { tag: "Adjetiva", ex: `A máquina <b>que o padre desenhou</b> voou.`, why: `Modifica o nome «máquina», como faria um adjetivo («a máquina <i>desenhada</i>»). Tem antecedente.` },
        { tag: "Adverbial", ex: `<b>Quando o sol nasceu</b>, partiram.`, why: `Situa a ação no tempo, como faria um advérbio («<i>Cedo</i>, partiram»). Não é sujeito nem complemento de «partiram».` },
      ],
      tips: [
        `Três perguntas, por esta ordem: (1) substitui-se por um nome ou pronome («isso», «o»)? → substantiva; (2) modifica um nome que vem antes? → adjetiva; (3) situa, causa, condiciona ou comenta a ação ou a frase? → adverbial.`,
        `A conjunção ou o pronome que a introduz é uma pista, não a classificação. «Que» tanto introduz completivas como relativas.`,
      ],
    },
    {
      id: "o-completiva", head: "Substantivas", t: "Substantiva completiva",
      def: [{ src: DT + ", «Oração subordinada substantiva completiva»", txt: `Oração subordinada substantiva que é sujeito ou complemento de um verbo, nome ou adjectivo, podendo ser introduzida pelas conjunções subordinativas completivas "que", "se" e "para". As subordinadas substantivas completivas podem ser finitas ou não finitas, consoante o verbo se encontre numa forma verbal finita ou não finita.` }],
      exp: `A completiva é introduzida por uma conjunção («que», «se», «para») ou por um infinitivo, e funciona como sujeito ou como complemento de um verbo, de um nome ou de um adjetivo. O «que» completivo não retoma nenhum nome: não tem antecedente nem função dentro da oração.`,
      examples: [
        { tag: "Complemento direto", ex: `O padre Bartolomeu afirmou <b>que precisava de mais tempo</b>.`, why: `Completa «afirmar» e substitui-se por «o»: «afirmou-<b>o</b>». O «que» é conjunção, não relativo.` },
        { tag: "Conjunção «se»", ex: `Blimunda perguntou <b>se a passarola voaria</b>.`, why: `«Se» também introduz completivas, em regra com verbos de pergunta ou dúvida. Função: complemento direto («perguntou-<b>o</b>»).` },
        { tag: "Sujeito", ex: `Era evidente <b>que a obra não acabaria naquele ano</b>.`, why: `A oração é o sujeito: «<i>Isso</i> era evidente». Não é complemento de «era».` },
        { tag: "Não finita", ex: `Baltasar afirmou <b>adorar aquela máquina</b>.`, why: `O verbo está no infinitivo, uma forma não finita. O DT dá o mesmo modelo: «O Manuel afirmou [adorar música chilena]». Continua a ser completiva, complemento direto.` },
      ],
      tips: [
        `O «que» completivo não tem antecedente nem função sintática dentro da oração. O «que» relativo tem antecedente e desempenha lá uma função (sujeito, complemento, modificador).`,
        `Completiva finita: verbo com tempo e pessoa («precisava», «voaria»). Não finita: infinitivo («adorar», «construir»).`,
        `Também completa nomes e adjetivos: «a certeza <b>de que voaria</b>», «convicto <b>de que voaria</b>». A função, aí, é complemento do nome ou do adjetivo.`,
      ],
    },
    {
      id: "o-subst-relativa", t: "Substantiva relativa",
      def: [{ src: DT + ", «Oração subordinada substantiva relativa»", txt: `Oração subordinada substantiva que é introduzida por pronomes relativos como os listados em (i) e que pode ocorrer no mesmo contexto em que ocorrem constituintes que desempenham as funções sintácticas de sujeito, de complemento directo, de complemento indirecto, de complemento oblíquo e de modificador do grupo verbal. […] (i) quem, o que, onde, quanto.` }],
      exp: `A substantiva relativa começa por um pronome relativo («quem», «o que», «onde», «quanto») e não tem antecedente: não há um nome antes que ela modifique. Ocupa o lugar de um grupo nominal e pode ser sujeito, complemento ou modificador do grupo verbal. O teste é substituí-la por um grupo nominal («essa pessoa», «isso», «esse lugar»).`,
      examples: [
        { tag: "Sem antecedente", ex: `Blimunda protegia <b>quem precisava dela</b>.`, why: `«Quem» não retoma um nome anterior. A oração vale por «essas pessoas» e é complemento direto de «protegia» («protegia-<b>as</b>»).` },
        { tag: "Sujeito", ex: `<b>Quem chegou primeiro</b> foi Baltasar.`, why: `A oração funciona como sujeito: «<i>Essa pessoa</i> foi Baltasar». Não modifica nenhum nome à esquerda.` },
        { tag: "«O que»", ex: `Os homens comeram <b>o que restava no saco</b>.`, why: `«O que» não tem antecedente nominal: a oração inteira é o complemento direto («comeram-<b>no</b>»). Substitui-se por «isso» ou «essa coisa».` },
        { tag: "Não confundir", ex: `A máquina <b>que o padre desenhou</b> voou.`, why: `Aqui «que» retoma «máquina», o antecedente. A oração modifica esse nome: é adjetiva relativa, não substantiva.` },
      ],
      tips: [
        `Teste decisivo: há um nome imediatamente antes, que a oração restringe ou explica? Se há, é adjetiva. Se a oração ocupa sozinha o lugar de um nome, é substantiva relativa.`,
        `Relativos típicos da substantiva, segundo o DT: quem, o que, onde, quanto.`,
        `«O que» sem antecedente («comeu o que havia») é substantiva. «O que» a retomar a frase anterior («voou, o que espantou todos») é o caso especial da relativa explicativa, modificador da frase.`,
      ],
    },
    {
      id: "o-restritiva", head: "Adjetivas relativas", t: "Adjetiva relativa restritiva",
      def: [{ src: DT + ", «Oração subordinada adjectiva relativa restritiva»", txt: `Oração subordinada adjectiva relativa […] que tem a função de restringir a informação dada sobre o antecedente, ou seja, de identificar a parte ou a entidade precisa do domínio denotado pelo antecedente. As relativas restritivas desempenham a função sintáctica de modificador restritivo.` }],
      exp: `A restritiva modifica um antecedente e recorta dele uma parte: só os seres que a oração descreve, não todos. Na escrita não leva vírgulas. A função sintática é modificador restritivo do nome.`,
      examples: [
        { tag: "Recorta o conjunto", ex: `Os bois <b>que vinham de mais longe</b> chegaram exaustos.`, why: `Não foram todos os bois: só os que vinham de mais longe. Sem vírgulas. Função: modificador restritivo do nome «bois».` },
        { tag: "Identifica", ex: `A máquina <b>que o padre desenhou</b> voou.`, why: `A oração diz de que máquina se fala. Tira-a e «a máquina» deixa de estar identificada da mesma forma.` },
        { tag: "Antecedente humano", ex: `Procuravam um pedreiro <b>que soubesse ler o risco</b>.`, why: `«Um pedreiro» é qualquer um, até a oração o limitar. O modo conjuntivo («soubesse») é frequente quando o antecedente é desconhecido ou desejado, mas o que a torna restritiva é o recorte, não o modo.` },
        { tag: "Não confundir", ex: `Blimunda, <b>que via por dentro das pessoas</b>, recolhia as vontades.`, why: `As vírgulas e o facto de «Blimunda» já estar identificada tornam a oração explicativa (modificador apositivo), não restritiva.` },
      ],
      tips: [
        `Sem vírgulas + antecedente a precisar de ser delimitado = restritiva. Com vírgulas + informação extra sobre alguém já identificado = explicativa.`,
        `A função é sempre modificador restritivo do nome. Não é complemento do nome: o nome não a seleciona.`,
        `O relativo tem uma função dentro da oração (sujeito, complemento, modificador). Isso trata-se à parte, na secção da função do pronome relativo.`,
      ],
    },
    {
      id: "o-explicativa", t: "Adjetiva relativa explicativa",
      def: [{ src: DT + ", «Oração subordinada adjectiva relativa explicativa»", txt: `Oração subordinada adjectiva relativa […] que contribui com informação adicional sobre o antecedente. Nas frases com relativas explicativas, a denotação do antecedente do pronome relativo é a mesma, independentemente da presença da relativa […]. As relativas explicativas desempenham a função sintáctica de modificadores apositivos. Algumas relativas explicativas são introduzidas por um pronome relativo que retoma semanticamente o conteúdo de uma frase, desempenhando, nesses casos, a função de modificadores da frase.` }],
      exp: `A explicativa acrescenta informação sobre um antecedente que já sabemos qual é. Com ela ou sem ela, fala-se da mesma entidade. Na escrita vai entre vírgulas (ou após vírgula, no fim da frase). A função típica é modificador apositivo do nome. Quando o relativo retoma a frase inteira, a função passa a ser modificador da frase.`,
      examples: [
        { tag: "Informação extra", ex: `Blimunda, <b>que via por dentro das pessoas</b>, recolhia as vontades.`, why: `Sem a oração, «Blimunda» continua a ser a mesma pessoa. As vírgulas separam o apositivo. Função: modificador apositivo do nome.` },
        { tag: "Nome próprio", ex: `Mafra, <b>onde a obra crescia</b>, encheu-se de gente.`, why: `«Mafra» já identifica o lugar. A oração só acrescenta um facto. Nome próprio + relativa entre vírgulas é o caso clássico da explicativa.` },
        { tag: "Retoma a frase", ex: `A passarola voou, <b>o que espantou toda a gente</b>.`, why: `«O que» não retoma um nome: retoma o facto de a passarola ter voado. O DT dá a estas explicativas a função de modificador da frase.` },
        { tag: "Não confundir", ex: `Os bois <b>que vinham de mais longe</b> chegaram exaustos.`, why: `Sem vírgulas, a oração identifica uma parte dos bois. O referente muda se a tirares. É restritiva.` },
      ],
      tips: [
        `Teste do DT: a denotação do antecedente mantém-se com ou sem a oração? Se se mantém, é explicativa.`,
        `Vírgulas obrigatórias na escrita. Uma explicativa sem vírgulas fica com o aspecto de restritiva e muda o sentido.`,
        `Caso especial: «o que» a retomar a frase toda («voou, o que espantou…») é modificador da frase, não do nome.`,
      ],
    },
    {
      id: "o-relativo-funcao", t: "Função sintática do pronome relativo",
      def: [{ src: DT + ", «Oração subordinada adjectiva relativa»", txt: `Oração subordinada adjectiva que é introduzida por um pronome relativo associado a um antecedente. Os pronomes relativos não têm referência autónoma e é a relação com o antecedente que permite a identificação do seu referente. […] Os alunos [a quem negaram explicações] têm o direito de repetir os exames. ("os alunos" é o antecedente do pronome relativo "quem")` }],
      exp: `O pronome relativo representa o antecedente dentro da oração. Para lhe descobrir a função, não olhes para a frase grande: substitui o relativo pelo antecedente e classifica esse grupo na oração pequena que obtiveste, com os testes habituais (concordância, «o/a», «lhe», seleção).`,
      examples: [
        { tag: "Sujeito", ex: `Os homens <b>que</b> partiram ao amanhecer deixaram a pedra a meio.`, why: `Troca «que» pelo antecedente: «<i>os homens</i> partiram». «Os homens» controla a concordância de «partiram». O relativo é sujeito.` },
        { tag: "Complemento direto", ex: `A pedra <b>que</b> os bois transportavam partiu-se na descida.`, why: `«Os bois transportavam <i>a pedra</i>» → «transportavam-<b>na</b>». Substituível pelo acusativo: o relativo é complemento direto.` },
        { tag: "Complemento indireto", ex: `O homem <b>a quem</b> o padre confiou o segredo era Baltasar.`, why: `«O padre confiou o segredo <i>ao homem</i>» → «confiou-<b>lhe</b>». Grupo com «a» substituível por «lhe»: complemento indireto. O antecedente, como no exemplo do DT, é «o homem».` },
        { tag: "Modificador", ex: `A obra <b>em que</b> trabalhavam durou décadas.`, why: `«Trabalhavam <i>na obra</i>». «Trabalhar» não exige lugar, logo «em que» é modificador do grupo verbal, não oblíquo.` },
      ],
      tips: [
        `Três passos: (1) isola a relativa; (2) substitui o relativo pelo antecedente; (3) classifica a função nessa frase, com os testes de sempre.`,
        `«Que» não tem função fixa. Tanto é sujeito («os homens que partiram») como complemento direto («a pedra que transportavam»).`,
        `Se, depois da substituição, o verbo exige o grupo e «lhe» não serve, o relativo é oblíquo: «a mulher <b>de quem</b> Baltasar gostava» → «gostava <i>da mulher</i>».`,
      ],
    },
    {
      id: "o-causal", head: "Adverbiais", t: "Adverbial causal",
      def: [{ src: DT + ", «Oração subordinada adverbial causal»", txt: `Subordinada adverbial que exprime a razão, o motivo (a causa) do evento descrito na subordinante ou que apresenta uma justificação para o que é expresso na subordinante. As subordinadas causais podem ser finitas ou não finitas.` }],
      exp: `A causal dá a razão, o motivo ou a justificação do que se diz na oração principal. As conjunções típicas são «porque», «como» (em posição inicial), «pois», «já que», «uma vez que». Também pode ser não finita, com «por» + infinitivo.`,
      examples: [
        { tag: "«Como» inicial", ex: `<b>Como chovia há três dias</b>, os bois não conseguiam avançar.`, why: `A oração apresenta o motivo de os bois não avançarem. «Como», no início e com este valor, equivale a «porque».` },
        { tag: "«Porque»", ex: `Os bois pararam <b>porque a lama lhes chegava ao ventre</b>.`, why: `«Porque» liga a paragem à sua causa. Tira a oração e ficas a saber que pararam, mas não porquê.` },
        { tag: "Não finita", ex: `<b>Por estar exausto</b>, Baltasar sentou-se na pedra.`, why: `«Por» + infinitivo exprime a causa. É causal não finita: o verbo não tem tempo próprio.` },
        { tag: "Não confundir", ex: `Blimunda comia pão <b>para não ver por dentro das pessoas</b>.`, why: `«Para» aponta o objetivo, o fim que se quer alcançar, não a causa de um facto já dado. É final, não causal.` },
      ],
      tips: [
        `Causa: algo que explica por que o facto acontece («porque chovia»). Fim: o objetivo com que se age («para não ver»). A causa olha para trás; a finalidade, para a intenção.`,
        `«Como» só é causal quando vem no início e equivale a «porque». Em «Ficou como os outros», «como» é comparativo.`,
        `Causais finitas e não finitas contam as duas. «Por estar exausto» é tão causal como «porque estava exausto».`,
      ],
    },
    {
      id: "o-final", t: "Adverbial final",
      def: [{ src: DT + ", «Oração subordinada adverbial final»", txt: `Subordinada adverbial que exprime o propósito, a intenção (finalidade) da realização da situação descrita na subordinante. As subordinadas finais podem ser finitas ou não finitas.` }],
      exp: `A final diz o propósito, a intenção com que se faz o que a principal descreve. Marcas frequentes: «para» + infinitivo, «para que» + conjuntivo, «a fim de». Pode ser finita ou não finita.`,
      examples: [
        { tag: "Infinitivo", ex: `Blimunda comia pão de manhã <b>para não ver por dentro das pessoas</b>.`, why: `A oração diz o objetivo de comer antes de abrir os olhos. O infinitivo torna-a não finita.` },
        { tag: "«Para que»", ex: `Chamou Baltasar <b>para que o ajudasse a erguer a asa</b>.`, why: `«Para que» + conjuntivo («ajudasse») é a final finita. O propósito é a ajuda, ainda não realizada.` },
        { tag: "«A fim de»", ex: `<b>A fim de guardar o segredo</b>, esconderam a máquina numa quinta.`, why: `«A fim de» + infinitivo tem o mesmo valor de propósito. A oração pode antepor-se à principal.` },
        { tag: "Não confundir", ex: `Sentou-se <b>porque estava exausto</b>.`, why: `A exaustão é a causa da paragem, não um objetivo que Baltasar procure. «Porque» causal ≠ «para» final.` },
      ],
      tips: [
        `Pergunta «com que intenção?». Se a resposta é a oração, ela é final. Se a pergunta certa era «por que motivo aconteceu?», é causal.`,
        `«Para» + infinitivo é a final não finita mais comum. «Para que» + conjuntivo é a final finita.`,
        `Uma final pode antepor-se: «Para não ver, comia pão». Isso não a torna modificador de outra classe; muda só a ordem.`,
      ],
    },
    {
      id: "o-temporal", t: "Adverbial temporal",
      def: [{ src: DT + ", «Oração subordinada adverbial temporal»", txt: `Subordinada adverbial que estabelece a referência temporal em relação à qual a subordinante é interpretada. As subordinadas temporais podem ser finitas ou não finitas.` }],
      exp: `A temporal situa a oração principal no tempo: diz quando, desde quando, até quando ou durante quanto tempo. Conectores frequentes: «quando», «enquanto», «antes que», «depois que», «mal», «até que». Na forma não finita, o mais típico é «ao» + infinitivo.`,
      examples: [
        { tag: "«Quando»", ex: `<b>Quando o sino tocou</b>, os homens pousaram as ferramentas.`, why: `A oração fixa o momento da ação principal. «Quando» é a marca temporal mais comum.` },
        { tag: "Simultaneidade", ex: `<b>Enquanto a pedra subia</b>, ninguém falava.`, why: `«Enquanto» situa as duas ações ao mesmo tempo. O valor continua a ser temporal, não causal.` },
        { tag: "Não finita", ex: `<b>Ao tocar o sino</b>, os homens pousaram as ferramentas.`, why: `«Ao» + infinitivo equivale a «quando tocou». É temporal não finita: «tocar» não tem tempo próprio.` },
        { tag: "Não confundir", ex: `<b>Se o sino tocar</b>, os homens pousam as ferramentas.`, why: `«Se» apresenta uma condição, não um momento. A ação principal depende de a condição se verificar: é condicional.` },
      ],
      tips: [
        `Temporal responde a «quando?». Condicional responde a «em que condição?». «Quando o sino tocou» aconteceu; «se o sino tocar» pode não acontecer.`,
        `«Ao» + infinitivo e o particípio absoluto («Terminada a obra, partiram») são temporais não finitas frequentes no exame.`,
        `«Mal» e «logo que» também são temporais: «Mal o padre saiu, abriram o frasco» = assim que saiu.`,
      ],
    },
    {
      id: "o-concessiva", t: "Adverbial concessiva",
      def: [{ src: DT + ", «Oração subordinada adverbial concessiva»", txt: `Subordinada adverbial que transmite uma ideia de contraste face a um pressuposto expresso ou implícito na subordinante. Estas subordinadas podem ter valores factuais ou condicionais.` }],
      exp: `A concessiva apresenta um obstáculo que, ao contrário do que se esperaria, não impede o facto da principal. Há contraste com o pressuposto: «embora estivesse exausto» leva a esperar que parasse, mas não parou. Conectores: «embora», «ainda que», «mesmo que», «apesar de». Pode antepor-se.`,
      examples: [
        { tag: "Obstáculo inútil", ex: `<b>Embora estivesse exausto</b>, Baltasar continuou a puxar a pedra.`, why: `Esperava-se a paragem. A oração admite o cansaço e a principal contraria essa expectativa. «Embora» + conjuntivo é a marca mais típica.` },
        { tag: "«Apesar de»", ex: `<b>Apesar de a lama chegar ao eixo</b>, os carros seguiram.`, why: `«Apesar de» + infinitivo é a concessiva não finita. O obstáculo (a lama) não impede o seguimento.` },
        { tag: "Valor condicional", ex: `<b>Mesmo que o rei venha</b>, a obra não pára amanhã.`, why: `O DT admite concessivas condicionais: o obstáculo é hipotético («mesmo que venha»), mas o contraste mantém-se.` },
        { tag: "Não confundir", ex: `Baltasar estava exausto, <b>mas</b> continuou a puxar a pedra.`, why: `«Mas» liga duas orações coordenadas. A adversativa não se antepõe: «*Mas continuou, estava exausto» não equivale à frase. A concessiva antepõe-se.` },
      ],
      tips: [
        `Teste do DT para a separar da adversativa: a concessiva pode ir para o início («Embora estivesse exausto, continuou»). A coordenada com «mas» não pode.`,
        `Concessiva ≠ causal. A causal dá uma razão que explica o facto. A concessiva dá uma razão que faria esperar o contrário.`,
        `Finita: «embora» + conjuntivo. Não finita: «apesar de» + infinitivo, ou um adjetivo reduzido («Mesmo exausto, continuou»).`,
      ],
    },
    {
      id: "o-condicional", t: "Adverbial condicional",
      def: [{ src: DT + ", «Oração subordinada adverbial condicional»", txt: `Subordinada adverbial que exprime a condição em que se verifica o facto expresso pela proposição contida na subordinante. Do ponto de vista semântico, as condicionais podem ser classificadas em três tipos: factuais ou reais; hipotéticas; contrafactuais ou irreais.` }],
      exp: `A condicional apresenta a condição de que depende o facto da principal. O DT distingue três valores: factual (a condição é real ou habitual), hipotética (é possível, mas incerta) e contrafactual (é contrária ao que se sabe que aconteceu). A conjunção típica é «se».`,
      examples: [
        { tag: "Hipótese", ex: `<b>Se o sol aparecer</b>, a passarola subirá.`, why: `A subida depende de uma condição possível, mas incerta. O futuro na principal acompanha essa hipótese.` },
        { tag: "Contrafactual", ex: `<b>Se o sol tivesse aparecido</b>, a passarola teria subido.`, why: `O mais-que-perfeito e o condicional composto apresentam a condição como irreal: o sol não apareceu, e a passarola não subiu.` },
        { tag: "Factual", ex: `<b>Se o rei ordena</b>, a obra avança.`, why: `A condição é apresentada como real e repetida: sempre que o rei ordena, a obra avança. Não é uma hipótese sobre o futuro.` },
        { tag: "Não confundir", ex: `<b>Quando o sol aparece</b>, a passarola sobe.`, why: `«Quando» situa no tempo um facto que se dá. Não apresenta uma condição de que a subida dependa para ser verdadeira. É temporal.` },
      ],
      tips: [
        `Três rótulos do DT: factual («se o rei ordena, a obra avança»), hipotética («se o sol aparecer, subirá»), contrafactual («se tivesse aparecido, teria subido»).`,
        `O contrafactual reconhece-se pelos tempos: imperfeito ou mais-que-perfeito do conjuntivo na condição, condicional na principal.`,
        `«Se» completivo não é condicional: «Perguntou se a passarola voaria» é uma substantiva (o conteúdo da pergunta), não uma condição.`,
      ],
    },
    {
      id: "o-consecutiva", t: "Adverbial consecutiva",
      def: [{ src: DT + ", «Oração subordinada adverbial consecutiva»", txt: `Subordinada adverbial que exprime a consequência de um facto apresentado na subordinante; em alguns casos, exprime-se a consequência do grau em se verifica dado facto apresentado na subordinante. Na medida em que podem exprimir o grau, as consecutivas são, como as comparativas, consideradas construções de graduação.` }],
      exp: `A consecutiva apresenta a consequência de um facto da principal, muitas vezes a consequência de um grau («tão», «tanto», «tal»). Os pares «tão/tanto/tamanho… que» são a marca mais segura. «De modo que» introduz a consequência de um facto, sem grau. O DT trata estas orações, com as comparativas, como construções de graduação.`,
      examples: [
        { tag: "Grau", ex: `Baltasar trabalhou <b>tanto que adormeceu sobre a bancada</b>.`, why: `«Tanto… que» liga o grau do trabalho à consequência. Sem «tanto», a oração com «que» já não teria este valor.` },
        { tag: "«Tão… que»", ex: `A pedra era <b>tão pesada que os bois não a moviam</b>.`, why: `A consequência («não a moviam») resulta do grau expresso por «tão». É o modelo mais frequente no exame.` },
        { tag: "Sem palavra de grau", ex: `Choveu três dias, <b>de modo que a estrada ficou intransitável</b>.`, why: `O DT também prevê a consequência de um facto, não só de um grau. «De modo que» apresenta o resultado da chuva.` },
        { tag: "Não confundir", ex: `A basílica era mais alta <b>do que o palácio</b>.`, why: `«Do que» introduz o termo de uma comparação, não um resultado. Não há consequência: há um segundo termo com o qual se mede o grau.` },
      ],
      tips: [
        `Consecutiva: consequência ou resultado («tão… que», «tanto… que», «de modo que»). Comparativa: termo de comparação («do que», «como», «quanto»).`,
        `Quando vires «tão» ou «tanto» na principal, procura o «que» da consequência. O par é que classifica a oração.`,
        `O valor aqui é semântico (consequência, grau). A função sintática de modificador do grupo verbal ou da frase segue o alcance, como nas outras adverbiais, e está tratada na secção própria.`,
      ],
    },
    {
      id: "o-comparativa", t: "Adverbial comparativa",
      def: [{ src: DT + ", «Oração subordinada adverbial comparativa»", txt: `Subordinada adverbial que exprime o grau e que, por essa razão, é considerada uma construção de graduação (tal como acontece com as subordinadas consecutivas). As subordinadas comparativas são frequentemente construções elípticas, isto é, construções em que algo está elidido, nomeadamente, a forma verbal ou o grupo verbal na oração subordinada.` }],
      exp: `A comparativa estabelece o termo com que se mede um grau: mais, menos, tanto, tão. É muitas vezes elíptica — o verbo da subordinada omite-se porque já está na principal. As palavras típicas são «do que», «como» e «quanto», em correlação com «mais», «menos», «tão» ou «tanto».`,
      examples: [
        { tag: "Elíptica", ex: `A basílica era mais alta <b>do que o palácio</b>.`, why: `O verbo está omitido: «do que o palácio <i>era alto</i>». «Do que» introduz o termo de comparação do grau «mais alta».` },
        { tag: "Igualdade", ex: `Baltasar trabalhava <b>tanto como os outros homens</b>.`, why: `«Tanto… como» compara quantidades iguais. Também aqui se pode repor o verbo: «como os outros homens <i>trabalhavam</i>».` },
        { tag: "Com verbo expresso", ex: `A asa ficou tão leve <b>quanto o desenho prometia</b>.`, why: `Nem sempre há elipse. «Quanto» retoma o grau de «tão leve» e a oração tem verbo próprio («prometia»).` },
        { tag: "Não confundir", ex: `Trabalhou tanto <b>que adormeceu</b>.`, why: `«Tanto… que» apresenta uma consequência (adormeceu), não um segundo termo de comparação. É consecutiva.` },
      ],
      tips: [
        `Se a oração parece não ter verbo, experimenta repor o verbo da principal. Se encaixa, é a elipse de que o DT fala.`,
        `Pares de comparação: «mais/menos… do que», «tão… como», «tanto… como», «tanto… quanto». Pares de consequência: «tão/tanto… que».`,
        `O «como» comparativo tem um primeiro termo de grau na principal. O «como» do início da frase, equivalente a «porque», é causal.`,
      ],
    },
    {
      id: "o-adverbial-funcao", t: "Função sintática das adverbiais",
      def: [{ src: DT + ", «Oração subordinada adverbial»", txt: `Oração subordinada que desempenha a função sintáctica de modificador da frase ou do grupo verbal. - Subordinadas adverbiais que modificam o grupo verbal: Usavas o cabelo comprido [quando te conheci]. […] - Subordinadas adverbiais que modificam a frase: A Teresa perde outro ano, [se não estudar]. A Teresa consegue passar, [embora não estude].` }],
      exp: `Do ponto de vista da função, o DT só prevê duas possibilidades para as adverbiais: modificador do grupo verbal ou modificador da frase. Modifica o grupo verbal quando situa ou qualifica a própria ação. Modifica a frase quando comenta o facto inteiro — é o caso típico das condicionais, concessivas e de outras que se aplicam à proposição toda.`,
      examples: [
        { tag: "Modificador do grupo verbal", ex: `Os homens pousaram as ferramentas <b>quando o sino tocou</b>.`, why: `A temporal situa a ação de pousar, como no exemplo do DT «usavas o cabelo comprido quando te conheci». O alcance é o grupo verbal.` },
        { tag: "Modificador da frase", ex: `Baltasar continuou, <b>embora estivesse exausto</b>.`, why: `A concessiva não diz como ele continuou: comenta o facto inteiro, contra o que seria de esperar. O DT classifica assim «embora não estude».` },
        { tag: "Condicional sobre a frase", ex: `A passarola não sobe, <b>se o vento não ajudar</b>.`, why: `A condição aplica-se ao facto todo, no modelo do DT: «A Teresa perde outro ano, se não estudar». É modificador da frase.` },
        { tag: "O mesmo tipo, outro alcance", ex: `Baltasar continuou <b>quando todos pararam</b>.`, why: `Também é temporal, mas aqui «quando» delimita a ação de continuar. O valor (temporal) não fixa a função: fixa-a o alcance.` },
      ],
      tips: [
        `Primeiro classifica o valor (causal, temporal, condicional…). A função é uma segunda pergunta: a oração restringe a ação ou comenta a frase?`,
        `Os exemplos oficiais ajudam a memorizar: «quando te conheci» modifica o grupo verbal; «se não estudar» e «embora não estude» modificam a frase.`,
        `Nas comparativas e nas consecutivas, o que o exame pede quase sempre é o valor (comparação ou consequência), não esta função. Só atribuas modificador do grupo verbal ou da frase quando o alcance for claro.`,
      ],
    },
    {
      id: "o-nao-finitas", head: "Forma", t: "Orações finitas e não finitas",
      def: [{ src: DT + ", «Oração subordinada substantiva completiva»", txt: `As subordinadas substantivas completivas podem ser finitas ou não finitas, consoante o verbo se encontre numa forma verbal finita ou não finita. […] O Manuel afirmou [adorar música chilena].` }],
      exp: `A oração é finita quando o verbo tem tempo e pessoa próprios (presente, pretérito, futuro, conjuntivo). É não finita quando o verbo está no infinitivo, no gerúndio ou no particípio — formas que não situam sozinhas o acontecimento no tempo. O valor (temporal, causal, completivo…) decide-se à parte: uma temporal tanto pode ser finita como não finita.`,
      examples: [
        { tag: "Infinitivo", ex: `<b>Ao chegar a Mafra</b>, Baltasar procurou trabalho na obra.`, why: `«Chegar» é infinitivo, sem tempo próprio. A oração equivale a «quando chegou a Mafra»: temporal não finita.` },
        { tag: "Particípio", ex: `<b>Terminada a obra</b>, os homens partiram.`, why: `O particípio «terminada» concorda com «a obra». É uma temporal participial, equivalente a «quando a obra terminou».` },
        { tag: "Gerúndio", ex: `<b>Sendo já noite</b>, acenderam archotes na rampa.`, why: `«Sendo» é gerúndio. A oração situa a ação principal no tempo (e confina com a causa). Não finita, de valor temporal.` },
        { tag: "Finita correspondente", ex: `<b>Quando chegou a Mafra</b>, Baltasar procurou trabalho.`, why: `O mesmo valor temporal, mas «chegou» tem tempo e pessoa. É a versão finita de «ao chegar».` },
      ],
      tips: [
        `Formas não finitas: infinitivo (pessoal ou impessoal), gerúndio e particípio. Tudo o resto que leve tempo e pessoa é finito.`,
        `Não finita não é um tipo de oração ao lado de causal ou temporal. É a forma do verbo. Diz sempre as duas coisas: «temporal não finita», «completiva finita».`,
        `O infinitivo pessoal («para tu veres») continua não finito: tem pessoa, mas não tem tempo.`,
      ],
    },
  ],
};
