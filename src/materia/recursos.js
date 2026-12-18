// Recursos expressivos. Definições: DT 2008, exceto a interrogação retórica.
const DT = "DT 2008";

module.exports = {
  id: "recursos",
  title: "Recursos expressivos",
  intro: `Um recurso expressivo dá a uma expressão um sentido ou um efeito que vai além do literal. No exame, identificar o recurso não basta: as opções juntam sempre o <b>nome do recurso</b> e o <b>efeito</b> que produz no texto. Para <i>Memorial do Convento</i>, o Programa destaca a anáfora, a comparação, a enumeração, a ironia e a metáfora. Em cada ponto: a definição, vários exemplos com o efeito, e dicas para os recursos que se confundem.`,
  sections: [
    {
      id: "r-figura", head: "Visão geral", t: "Recurso e valor expressivo",
      def: [
        { src: DT + ", «Figura»", txt: `Dispositivo retórico que opera, na linearidade do texto, in verbis coniunctis, isto é, em palavras reunidas em frases, que gera, para além do sentido literal e muitas vezes contra o sentido literal, enunciados com significados novos que funcionam como ornatos e como meios de expressividade estilística e densificação semântica.` },
        { src: DT + ", «Tropo»", txt: `Figura de significação que se distingue das figuras retóricas de dicção e das figuras retóricas de pensamento, porque resulta da organização dos seus elementos linguísticos através de uma relação in absentia, in verbis singulis […]. Os tropos mais importantes são a metáfora, a metonímia e a sinédoque.` },
      ],
      note: "Para Memorial do Convento, o Programa indica a anáfora, a comparação, a enumeração, a ironia e a metáfora; os exames pedem também recursos estudados no 10.º e no 11.º anos.",
      exp: `Classificar um recurso é dizer o nome e o efeito. O nome vem da definição (há substituição por semelhança? há exagero? há repetição no início?). O efeito vem do texto: o que é que esse recurso faz ali — engrandecer, opor, ridicularizar, tornar concreto, sugerir um som. Uma opção com o recurso certo e o efeito errado está errada.`,
      examples: [
        { tag: "As três partes da resposta", ex: `«E num <b>cardume negro</b>, hercúleas, galhofeiras, / Correndo com firmeza, assomam as varinas» (Cesário Verde, Exame 639, 2026)`, why: `Os critérios de 2026 aceitam: «a metáfora presente em "cardume negro", para representar a sua força coletiva». Recurso + elemento textual + valor expressivo.` },
        { tag: "O mesmo verso, outro recurso", ex: `«E num cardume negro, <b>hercúleas</b>, galhofeiras» (Cesário Verde, Exame 639, 2026)`, why: `«Hercúleas» não é a metáfora: é o exagero da força. Os critérios aceitam aqui a hipérbole, para enaltecer a resistência das varinas. O efeito tem de corresponder ao segmento que escolheste.` },
        { tag: "Efeito errado", ex: `«um <b>manto escuro</b> densamente estrelado» (David Sobral, Exame 639, 2023)`, why: `É metáfora. Ainda assim, no item II.4 desse exame, a opção que a apontava estava errada: o efeito proposto não era o que o item pedia. O nome, sozinho, não chega.` },
      ],
      tips: [
        `Na escolha múltipla, confirma primeiro o recurso pela definição e só depois o efeito. Recurso certo com efeito errado conta como errado.`,
        `Na resposta aberta, escreve as três coisas: o nome do recurso, a expressão do texto e o valor que ela produz ali.`,
        `Tropo, no DT, é figura de uma palavra só, por substituição: metáfora, metonímia, sinédoque. A comparação, a ironia ou a anáfora não são tropos.`,
      ],
    },
    {
      id: "r-metafora", head: "Tropos: mudar o sentido", t: "Metáfora",
      def: [{ src: DT + ", «Metáfora»", txt: `O mais importante tropo, consiste na substituição de uma palavra própria (verbum proprium) por uma palavra com a qual aquela possui elementos sémicos em comum, com supressão daquela, ao contrário do que acontece na comparação, figura em que comparece o termo comparado (além da partícula comparativa). A translação ou a transposição do significado baseia-se numa analogia manifesta ou oculta, que a metáfora desvela e dá a conhecer […].` }],
      exp: `Há metáfora quando uma palavra está no lugar de outra por semelhança, e a palavra própria não aparece. Não há «como». O céu é chamado manto porque partilha com o manto o cobrir e o escuro; «céu» fica de fora. A comparação, pelo contrário, põe os dois termos no texto, ligados por uma partícula.`,
      examples: [
        { tag: "Substituição", ex: `«Olhar o céu numa noite escura […] revela um <b>manto escuro</b> densamente estrelado» (David Sobral, Exame 639, 2023)`, why: `«Manto» ocupa o lugar de «céu», com traços em comum (cobre, envolve, é escuro) e sem «como». No exame, a opção falhou pelo efeito, não por deixar de ser metáfora.` },
        { tag: "Força coletiva", ex: `«num <b>cardume negro</b> […] assomam as varinas» (Cesário Verde, Exame 639, 2026)`, why: `As mulheres são nomeadas como um cardume. A semelhança é o conjunto compacto e em movimento. Os critérios ligam esta metáfora à força coletiva.` },
        { tag: "Original", ex: `A basílica era <b>um navio de pedra</b> ancorado no alto de Mafra.`, why: `«Navio» substitui a ideia de um corpo enorme, alongado, que parece ter chegado e ficado. Não há partícula comparativa. O efeito é tornar o edifício uma massa que se impõe à terra.` },
        { tag: "Não confundir", ex: `A basílica era alta <b>como um navio</b> visto de popa.`, why: `Os dois termos estão no texto, ligados por «como». É comparação. A metáfora teria apagado um deles.` },
      ],
      tips: [
        `Teste rápido: há «como», «qual», «tal como» ou «parecer» a ligar dois termos nomeados? É comparação. Não há partícula e um termo está no lugar do outro? É metáfora.`,
        `O DT define a personificação e a sinestesia por meio da metáfora. Por isso, nestes exercícios, essas figuras não aparecem como opção ao lado de «metáfora» na mesma pergunta.`,
        `Não chegues ao exame só com o nome. Prepara o efeito: que semelhança é posta em relevo e para quê.`,
      ],
    },
    {
      id: "r-comparacao", t: "Comparação",
      def: [{ src: DT + ", «Comparação»", txt: `Figura retórica de pensamento que estabelece explicitamente uma relação de analogia entre dois termos, o comparante e o comparado, que figuram nomeados no texto, correlacionados gramaticalmente por uma conjunção, um advérbio ou uma locução nominal apropriados.` }],
      exp: `Há comparação quando os dois termos da analogia estão nomeados no texto e uma palavra os liga: «como», «qual», «tal como», «parecer», «semelhante a». O comparado é o ser de que se fala; o comparante é o ser trazido para o aproximar. Ao contrário da metáfora, nenhum dos dois é apagado.`,
      examples: [
        { tag: "Com «como»", ex: `«a sua mão direita vai afagar, <b>como um animalzinho doméstico</b>, a mão esquerda» (Saramago, <i>O Ano da Morte de Ricardo Reis</i>, Exame 639, 2023)`, why: `Comparado: a mão esquerda de Marcenda. Comparante: o animalzinho. A partícula é «como». O efeito é mostrar a mão paralisada como algo separado do corpo, que se trata com cuidado.` },
        { tag: "No Memorial", ex: `As pedras subiam a rampa <b>como um rio ao contrário</b>, de baixo para o adro.`, why: `«Pedras» e «rio» estão ambos no texto, ligados por «como». O efeito é dar à fila de pedras a continuidade e a força de uma corrente, mas invertida.` },
        { tag: "Sem a partícula «como»", ex: `«Seus troncos varonis <b>recordam-me</b> pilastras» (Cesário Verde)`, why: `O verbo «recordam-me» correlaciona os dois termos, troncos e pilastras, ambos nomeados. Os critérios de 2026 aceitaram este verso como comparação.` },
        { tag: "Não confundir", ex: `As pedras eram <b>um rio de granito</b> a subir o adro.`, why: `«Rio» substitui as pedras e não há partícula. Fica a metáfora. Na comparação, teria de se ler «como um rio».` },
      ],
      tips: [
        `Dois termos nomeados + elo gramatical («como», «qual», «tal como», um verbo do tipo «recordar» ou «parecer») = comparação.`,
        `Metáfora: suprime-se a palavra própria. Comparação: comparado e comparante ficam os dois, como pede o DT.`,
        `Os critérios de 2026 aceitaram comparação sem «como», num verso com «recordam-me». Não trates a partícula como a única porta, mas procura-a primeiro.`,
      ],
    },
    {
      id: "r-personificacao", t: "Personificação",
      def: [{ src: DT + ", «Personificação»", txt: `Tropo que consiste, por meio da metáfora, da metonímia e da sinédoque, em atribuir propriedades humanas a uma coisa, a um ser inanimado ou a um ente abstracto.` }],
      exp: `Há personificação quando um objeto, um animal, uma força da natureza ou uma ideia abstrata recebe uma ação, um sentimento ou uma capacidade próprios de uma pessoa. O DT diz que isso se faz por metáfora, metonímia ou sinédoque. O efeito é tratar o inanimado como agente: passa a querer, a sofrer, a falar ou a saber.`,
      examples: [
        { tag: "Capacidade humana", ex: `«a mão paralisada e <b>cega que não sabe aonde há de ir</b>» (Saramago, <i>O Ano da Morte de Ricardo Reis</i>, Exame 639, 2023)`, why: `A mão é «cega» e «não sabe». Ver e saber são propriedades humanas. A mão fica quase uma personagem, dependente de quem a leva.` },
        { tag: "Objeto que age", ex: `As cordas <b>gemiam</b> e <b>pediam</b> tréguas quando Baltasar as esticava.`, why: `Gemer e pedir são atos de pessoa. As cordas recebem-nos. O efeito é fazer ouvir o esforço da matéria como se ela sofresse.` },
        { tag: "Abstrato", ex: `A fome <b>sentava-se</b> à mesa dos pedreiros antes de o pão chegar.`, why: `A fome é um ente abstrato. «Sentar-se à mesa» atribui-lhe comportamento humano. É o caso que o DT cobre com «ente abstracto».` },
        { tag: "Não confundir", ex: `Baltasar <b>gemiu</b> ao levantar a pedra.`, why: `Quem geme é uma pessoa. Não há transferência de uma propriedade humana para uma coisa. Não há personificação.` },
      ],
      tips: [
        `Pergunta: o sujeito que pratica o verbo humano é uma coisa, um animal ou uma ideia? Se for, há personificação. Se for uma pessoa, é o sentido literal.`,
        `Segundo o DT, a personificação faz-se «por meio da metáfora». Nos exercícios, «metáfora» e «personificação» não vêm como opções da mesma pergunta.`,
        `Um adjetivo humano basta: «a pedra cansada», «o vento teimoso». Não é preciso que a coisa fale.`,
      ],
    },
    {
      id: "r-sinestesia", t: "Sinestesia",
      def: [{ src: DT + ", «Sinestesia»", txt: `Tipo de metáfora que consiste na associação, no mesmo enunciado, de elementos semânticos provenientes de domínios sensoriais ou de esferas de percepção diferentes.` }],
      exp: `Há sinestesia quando, na mesma expressão, se cruzam sentidos diferentes: ouvido com tato, visão com paladar, cheiro com som. O DT trata-a como um tipo de metáfora. O efeito é tornar uma perceção palpável por outra — a música quase se toca, o silêncio quase se vê.`,
      examples: [
        { tag: "Ouvido, tato e visão", ex: `Scarlatti tirava do cravo <b>notas macias e luminosas</b>.`, why: `As notas são som. «Macias» vem do tato e «luminosas» da visão. Três domínios no mesmo enunciado. A música torna-se quase palpável.` },
        { tag: "Ouvido e tato", ex: `Pela nave ia um <b>silêncio áspero</b>, que arranhava.`, why: `O silêncio ouve-se (ou deixa de se ouvir); «áspero» sente-se na pele. O cruzamento faz do silêncio uma matéria incómoda, não uma paz.` },
        { tag: "Cheiro e paladar", ex: `Na igreja nova cheirava a <b>cera doce</b>.`, why: `«Cera» é olfato; «doce» é paladar. Dois sentidos diferentes aplicados à mesma perceção. É o cruzamento mínimo que a definição pede.` },
        { tag: "Não confundir", ex: `As notas eram <b>altas e rápidas</b>.`, why: `Altura e velocidade, aqui, ainda são modos de descrever o som. Não entra outro sentido. Não há sinestesia.` },
      ],
      tips: [
        `Dois sentidos, no mínimo, na mesma expressão: visão, audição, olfato, paladar, tato. Se os dois adjetivos forem do mesmo sentido, não é sinestesia.`,
        `O DT define a sinestesia como tipo de metáfora. Nos exercícios, as duas não aparecem como opções juntas.`,
        `«Voz quente», «cor berrante», «cheiro doce», «silêncio áspero» são modelos. Identifica sempre qual é o sentido de origem e qual é o sentido emprestado.`,
      ],
    },
    {
      id: "r-metonimia", t: "Metonímia",
      def: [{ src: DT + ", «Metonímia»", txt: `Tropo pelo qual uma palavra ou expressão remete para um referente diverso daquele que designa normalmente, em virtude de uma relação de contiguidade entre ambos (continente/conteúdo, espaço/instituição, autor/obra, parte/todo, causa/efeito). […] No enunciado “Belém vetou a lei”, a palavra sublinhada designa metonimicamente o Presidente da República.` }],
      exp: `Há metonímia quando a palavra está no lugar de outra realidade que lhe é próxima, não parecida. O DT lista as proximidades: continente pelo conteúdo, o lugar pela instituição ou por quem lá está, o autor pela obra, a parte pelo todo, a causa pelo efeito. Não há semelhança, como na metáfora: há vizinhança.`,
      examples: [
        { tag: "O exemplo do DT", ex: `«<b>Belém</b> vetou a lei.»`, why: `Belém é o lugar. Designa o Presidente da República, que lá tem sede. É a relação espaço/instituição, e é o enunciado que o DT comenta.` },
        { tag: "Lugar pelos habitantes", ex: `<b>Lisboa</b> correu ao Rossio para ver o auto-de-fé.`, why: `Não foi a cidade, o espaço, que correu: foram as pessoas. O lugar está no lugar de quem o habita.` },
        { tag: "Continente pelo conteúdo", ex: `O rei bebeu dois <b>cálices</b> antes de anunciar o voto.`, why: `Bebe-se o vinho, não o vidro. O recipiente designa o que tem dentro. É o par continente/conteúdo do DT.` },
        { tag: "Autor pela obra", ex: `Na biblioteca do convento lia-se <b>Camões</b> em voz alta.`, why: `«Camões» designa a obra, não o homem sentado na sala. Autor/obra é outra contiguidade listada no DT.` },
      ],
      tips: [
        `Metáfora: semelhança (o céu parece um manto). Metonímia: proximidade (o lugar e quem lá está, o copo e o que tem dentro, o autor e o livro).`,
        `Pares do DT para reconhecer de imediato: continente/conteúdo, espaço/instituição, autor/obra, parte/todo, causa/efeito.`,
        `O DT também inclui parte/todo na metonímia. Quando a relação é só essa, a opção do exame costuma ser «sinédoque», e «metonímia» não vem ao lado.`,
      ],
    },
    {
      id: "r-sinedoque", t: "Sinédoque",
      def: [{ src: DT + ", «Sinédoque»", txt: `Tropo que consiste na translação do significado de uma palavra para outra, fundando-se na relação entre a parte e o todo ou entre o todo e a parte.` }],
      exp: `A sinédoque é a metonímia da parte e do todo, separada pelo DT como tropo próprio. A parte nomeia o todo («braços» por trabalhadores) ou o todo nomeia a parte. Não há semelhança entre os dois: há inclusão, um está dentro do outro.`,
      examples: [
        { tag: "A parte pelo todo", ex: `Faltavam <b>braços</b> nas obras de Mafra.`, why: `«Braços» (a parte do corpo) designa os trabalhadores (o todo). O efeito é reduzir a pessoa àquilo que a obra lhe usa.` },
        { tag: "A parte pelo objeto", ex: `Entraram no Tejo <b>cem velas</b>.`, why: `A vela é uma parte do navio e designa o navio inteiro. Mesma relação parte/todo, noutro domínio.` },
        { tag: "O todo pela parte", ex: `A família tinha <b>dez bocas</b> para alimentar e um salário só.`, why: `«Bocas» nomeia as pessoas pelo órgão que come. Continua a ser a parte a valer pelo todo humano.` },
        { tag: "Não confundir", ex: `<b>Lisboa</b> correu ao Rossio.`, why: `A cidade não é uma parte dos habitantes nem os habitantes uma parte do corpo da cidade, no sentido da sinédoque: é o lugar por quem lá vive. Isso fica na metonímia mais larga.` },
      ],
      tips: [
        `Sinédoque só quando a relação é parte/todo ou todo/parte. As outras proximidades (autor/obra, copo/vinho, lugar/instituição) ficam na metonímia.`,
        `Nos exercícios, se a relação é parte/todo, «metonímia» não aparece como alternativa. Escolhe «sinédoque».`,
        `Efeito frequente: a parte que interessa ao poder (os braços, as bocas) apaga a pessoa inteira. Diz isso, se o texto for de denúncia.`,
      ],
    },
    {
      id: "r-hiperbole", head: "Figuras de pensamento", t: "Hipérbole",
      def: [{ src: DT + ", «Hipérbole»", txt: `Figura retórica de pensamento que consiste no aumento ou na dimensão excessivos da força semântico-pragmática de um enunciado, com finalidades encomiásticas ou satíricas em relação aos referentes em causa.` }],
      exp: `Há hipérbole quando se diz de mais, de propósito: a quantidade, a intensidade ou o tamanho ultrapassam o credível. O DT aponta dois fins: encomiástico (louvar, engrandecer) e satírico (ridicularizar). Não é um erro de medida. É um exagero que faz sentir.`,
      examples: [
        { tag: "Louvando", ex: `«E num cardume negro, <b>hercúleas</b>, galhofeiras» (Cesário Verde, Exame 639, 2026)`, why: `«Hercúleas» dá às varinas uma força de Hércules, acima do humano. Os critérios de 2026 aceitam a hipérbole para enaltecer a resistência delas. Fim encomiástico.` },
        { tag: "O cansaço", ex: `Baltasar <b>morreu de cansado</b> e no dia seguinte voltou à pedra.`, why: `Não morreu. O exagero diz um cansaço no limite. O efeito é fazer medir o trabalho pelo corpo, sem o leitor tomar a morte à letra.` },
        { tag: "Satírico", ex: `O voto do rei <b>encheu o céu</b> e não encheu a tigela de ninguém.`, why: `Um voto não enche o céu. O excesso ridiculariza a distância entre a promessa e a fome. É o fim satírico de que fala o DT.` },
        { tag: "Não confundir", ex: `<b>Da serra desceu</b>, ao fim de oito dias, a grande pedra.`, why: `Aqui muda a ordem das palavras, não a medida do facto. É hipérbato. Os nomes parecem-se; os processos não.` },
      ],
      tips: [
        `Hipérbole = exagero. Hipérbato = ordem das palavras alterada. O exame junta os dois nomes precisamente porque se parecem.`,
        `Dois fins do DT: encomiástico (louvar) e satírico (ridicularizar). Na resposta, diz qual dos dois o texto procura.`,
        `Se a frase ainda pode ser literal («a pedra pesava trinta arrobas» e pesava), não há hipérbole. O excesso tem de ser expressivo, não informativo.`,
      ],
    },
    {
      id: "r-ironia", t: "Ironia",
      def: [{ src: DT + ", «Ironia»", txt: `Figura retórica de pensamento que consiste na produção de um enunciado – ou de um texto – com um significado literal que diverge ou é mesmo contraposto ao significado que corresponde à intenção do emissor e que o receptor pode e deve interpretar mediante a análise do co-texto e sobretudo do contexto […].` }],
      exp: `Há ironia quando o sentido à letra e a intenção de quem fala se afastam, muitas vezes até ao contrário. O leitor percebe o verdadeiro sentido pelo contexto, não pelo dicionário. No Memorial, é um instrumento da visão crítica: o narrador elogia o que está a denunciar, ou trata como honra o que é exploração.`,
      examples: [
        { tag: "Elogio que denuncia", ex: `Que generoso é o rei, que dá aos pobres a <b>honra</b> de carregar pedra para o seu convento!`, why: `À letra, louva-se o rei. O contexto (trabalho forçado, sem pagamento justo) mostra a intenção oposta: denunciar a exploração. Literal e intenção contrapõem-se, como pede o DT.` },
        { tag: "Palavra invertida", ex: `Pagavam-lhes bem: <b>fome certa e uma pedra às costas</b>.`, why: `«Bem» e o que se segue não cabem juntos senão por ironia. O pagamento descrito é a miséria. O efeito é crítico, não informativo.` },
        { tag: "No relato", ex: `Foi uma <b>bela justiça</b>, a que pôs o homem a arder diante da família.`, why: `«Bela» não é a avaliação séria do narrador. O contexto (o suplício) obriga a ler o contrário. Sem esse contexto, a palavra seria um elogio.` },
        { tag: "Não confundir", ex: `O trabalho era duríssimo e o salário não chegava para pão.`, why: `Aqui o narrador diz à letra o que pensa. Não há distância entre as palavras e a intenção. É constatação, não ironia.` },
      ],
      tips: [
        `Pergunta: quem fala acredita no que as palavras dizem à letra? Se o contexto mostra o contrário, é ironia.`,
        `Ironia não é mentira solta nem hipérbole. Na hipérbole aumenta-se a medida; na ironia inverte-se, ou desvia-se, a intenção.`,
        `No Memorial, desconfia dos elogios ao rei, à Igreja e à «honra» do trabalho. Muitas vezes são o avesso crítico do narrador.`,
      ],
    },
    {
      id: "r-eufemismo", t: "Eufemismo",
      def: [{ src: DT + ", «Eufemismo»", txt: `Figura retórica de pensamento que consiste em evitar palavras próprias (verba propria) sobre as quais recai um interdito linguístico de origem religiosa, moral ou social e em atenuar ou suavizar o significado de palavras cruéis, molestas, grosseiras ou desagradáveis. O eufemismo é uma estratégia discursiva que recorre ao uso de outras figuras como a alusão, a metáfora, a perífrase e a lítotes.` }],
      exp: `Há eufemismo quando se evita a palavra direta porque ela é dolorosa, grosseira ou interdita, e se põe no lugar uma expressão que suaviza. A morte, a prisão, a miséria e o corpo são os terrenos mais comuns. O DT nota que o eufemismo se serve de outras figuras (metáfora, perífrase, lítotes): o que o define é o ato de atenuar, não o mecanismo interno.`,
      examples: [
        { tag: "A morte", ex: `O velho pedreiro <b>partiu desta para melhor</b> antes de ver a obra acabada.`, why: `Evita-se «morreu». A expressão suaviza o facto, por pudor diante da morte. É o interdito de que o DT fala.` },
        { tag: "A prisão", ex: `O homem foi <b>convidado a acompanhar</b> os guardas até ao Limoeiro.`, why: `«Convidado» atenua a prisão. Ninguém recusa esse convite. A palavra própria («preso», «levado à força») fica de fora.` },
        { tag: "A mentira", ex: `O feitor <b>faltou à verdade</b> quando contou as horas de trabalho.`, why: `«Faltou à verdade» ocupa o lugar de «mentiu». Suaviza uma palavra moralmente incómoda. O sentido real mantém-se; a crudeza é que desce.` },
        { tag: "Não confundir", ex: `O pedreiro <b>morreu</b> debaixo da pedra.`, why: `A palavra própria está dita. Não houve atenuação. Pode haver emoção, mas não há eufemismo.` },
      ],
      tips: [
        `Eufemismo = suavizar o que custa dizer. Se a palavra escolhida é mais branda do que a palavra própria, e o motivo é o pudor ou a dor, é este o recurso.`,
        `Como pode ser feito com metáfora ou lítotes, essas figuras não aparecem como alternativa ao eufemismo na mesma pergunta.`,
        `Não confundas com o lítotes. No lítotes atenua-se a forma para reforçar o sentido («não é pequeno» = é enorme). No eufemismo a atenuação é a sério: quer-se mesmo suavizar.`,
      ],
    },
    {
      id: "r-litotes", t: "Lítotes",
      def: [{ src: DT + ", «Lítotes»", txt: `Figura retórica de pensamento que consiste numa atenuação ou mitigação do significado que se afirma, com o fim de o reforçar ou fazer sobressair, ou seja, formalmente existe uma atenuação, mas funcionalmente produz-se um reforço do significado. Frequentemente, a lítotes nega o contrário do que se quer afirmar.` }],
      exp: `Há lítotes quando se diz menos para se dizer mais. A forma atenua; o efeito reforça. O mecanismo mais frequente, o que o DT destaca, é negar o contrário: «não é pequeno» para dizer que é enorme, «não me desagrada» para dizer que agrada. Não se quer suavizar um interdito: quer-se sublinhar.`,
      examples: [
        { tag: "Negar o contrário", ex: `O padre Bartolomeu <b>não era propriamente</b> um homem sossegado.`, why: `Nega-se o sossego para afirmar a inquietação, e com mais força do que um «era inquieto» neutro. Forma atenuada, efeito de reforço: é a definição.` },
        { tag: "A medida", ex: `<b>Não é pequeno</b> o convento que D. João V pediu aos franciscanos.`, why: `«Não é pequeno» = é enorme. A negação do adjetivo contrário faz sobressair o tamanho, em vez de o nomear.` },
        { tag: "O gosto", ex: `A Blimunda <b>não lhe desagradou</b> o desenho da asa.`, why: `«Não desagradar» vale por «aprazer», e sugere um gosto que não se quer declarar em cheio. O sentido afirmativo é mais forte do que a fórmula deixa ver.` },
        { tag: "Não confundir", ex: `O velho <b>partiu desta para melhor</b>.`, why: `Aqui atenua-se a morte por pudor, e o efeito também é de atenuação. É eufemismo. No lítotes, a atenuação da forma serve para reforçar.` },
      ],
      tips: [
        `Frase típica: «não» + o contrário do que se quer dizer. «Não é raro» = é frequente. «Não é mau» = é bom.`,
        `Lítotes reforça. Eufemismo suaviza. Se o locutor quer mesmo diminuir a dureza da coisa, não é lítotes.`,
        `O reforço está no efeito, não no volume das palavras. A frase do lítotes é muitas vezes mais curta e mais baixa do que a afirmação direta.`,
      ],
    },
    {
      id: "r-antitese", head: "Oposições", t: "Antítese",
      def: [{ src: DT + ", «Antítese»", txt: `Figura retórica de pensamento pela qual se exprime uma oposição de natureza lógico-semântica com base lexical e/ou sintáctica.` }],
      exp: `Há antítese quando se põem frente a frente dois sentidos opostos, em palavras ou em construções paralelas. Os opostos ficam os dois explícitos, em regra em membros diferentes da frase. Não se fundem numa expressão só (isso seria oxímoro) nem formam uma ideia aparentemente absurda (isso seria paradoxo). O efeito é fazer um termo iluminar o outro pelo contraste.`,
      examples: [
        { tag: "Dois membros", ex: `O convento <b>crescia</b>, e os homens que o erguiam <b>iam diminuindo</b>.`, why: `«Crescia» e «iam diminuindo» opõem-se em duas orações paralelas. O efeito é pôr a grandeza da obra ao lado do desgaste de quem a constrói.` },
        { tag: "Dois polos", ex: `Nascia o convento <b>onde morriam</b> os homens.`, why: `«Nascia» / «morriam» é uma oposição lexical, em dois lugares sintáticos distintos. A obra vive do que aos construtores custa a vida.` },
        { tag: "Perto e longe", ex: `Andavam <b>tão perto de Deus</b> e <b>tão longe do pão</b>.`, why: `«Perto» e «longe» estão ambos ditos. A antítese mede a distância entre o céu prometido e a fome real.` },
        { tag: "Não confundir", ex: `Um <b>silêncio ensurdecedor</b> caiu sobre a nave.`, why: `Os opostos estão juntos, na mesma expressão, não em dois membros. Isso é oxímoro.` },
      ],
      tips: [
        `Antítese: os opostos estão separados, em membros diferentes («crescia» … «diminuindo»). Oxímoro: estão colados («silêncio ensurdecedor»).`,
        `Na resposta, nomeia os dois polos. A antítese não existe num termo só.`,
        `O efeito, no Memorial, é quase sempre crítico: a grandeza de um lado, o dano do outro. Diz qual é o contraste, não te fiques pelo nome.`,
      ],
    },
    {
      id: "r-oximoro", t: "Oxímoro e paradoxo",
      def: [
        { src: DT + ", «Oxímoro»", txt: `Figura retórica de pensamento que associa duas palavras com significados logicamente opostos ou incompatíveis. Tem afinidades com o paradoxo e com a antítese, mas, enquanto esta figura encerra uma oposição lógico-semântica, o oxímoro é uma associação de palavras contrária à lógica.` },
        { src: DT + ", «Paradoxo»", txt: `Figura retórica de pensamento que consiste em associar construções semânticas que aparentemente são contraditórias, irreconciliáveis e absurdas, mas que podem iluminar, de modo inédito e surpreendente, o significado do real e da vida.` },
      ],
      exp: `O oxímoro junta, lado a lado, duas palavras incompatíveis: o contraste cabe numa expressão. A antítese também opõe, mas reparte os polos por membros diferentes da frase. O paradoxo vai além da fórmula: é uma ideia que parece absurda e, mesmo assim, revela uma verdade. Uma frase pode ter um oxímoro dentro de um paradoxo; os dois nomes não são intercambiáveis.`,
      examples: [
        { tag: "Oxímoro", ex: `«tão <b>conectadamente desconectado</b>» (David Sobral, Exame 639, 2023)`, why: `Duas palavras de sentido incompatível estão juntas. Não há um membro da frase para cada polo, como haveria na antítese. É o modelo do exame.` },
        { tag: "Fórmula curta", ex: `Caiu sobre a obra um <b>silêncio ensurdecedor</b>.`, why: `«Silêncio» e «ensurdecedor» não podem ser literais ao mesmo tempo. A associação, contrária à lógica, é a definição de oxímoro no DT.` },
        { tag: "Paradoxo", ex: `Foi preciso <b>ficar preso à terra</b> para a máquina <b>aprender a voar</b>.`, why: `A ideia parece absurda (prender para voar) e ilumina o que se passou: o trabalho terrestre é que tornou o voo possível. O DT pede esta revelação, não apenas duas palavras opostas.` },
        { tag: "Antítese, para contraste", ex: `O convento <b>crescia</b> e os homens <b>diminuíam</b>.`, why: `Os opostos estão em orações diferentes e ambos podem ser literalmente verdade. É antítese, não oxímoro.` },
      ],
      tips: [
        `Oxímoro: duas palavras incompatíveis juntas («doce amargura», «silêncio ensurdecedor»). Antítese: opostos em membros separados. Paradoxo: uma ideia que parece absurda e diz uma verdade.`,
        `Se a pergunta for de escolha múltipla, vê a escala. Uma expressão de duas palavras aponta para oxímoro. Uma frase inteira aparentemente absurda aponta para paradoxo.`,
        `«Conectadamente desconectado» é o exemplo de 2023 para guarda. Não o classifiques como antítese: os polos não estão em membros diferentes.`,
      ],
    },
    {
      id: "r-apostrofe", head: "Interpelar o leitor", t: "Apóstrofe",
      def: [{ src: DT + ", «Apóstrofe»", txt: `Figura retórica de pensamento que consiste em o autor se dirigir exclamativamente a um destinatário antropomórfico ou inanimado, vivo ou morto, presente ou ausente, real ou fictício.` }],
      exp: `Há apóstrofe quando quem escreve se volta, em tom exclamativo, para um destinatário — pessoa, coisa, ideia, vivo ou morto, presente ou ausente — e o interpela. Não é a fala normal de uma personagem a outra dentro da cena. É um gesto retórico: o discurso sai do relato e chama alguém, muitas vezes alguém que não pode responder.`,
      examples: [
        { tag: "Ser inanimado", ex: `<b>Ó Lisboa</b>, quantas fogueiras te iluminaram o Rossio!`, why: `O narrador interpela a cidade, como se ela ouvisse. «Ó» + vocativo + exclamação é a forma mais reconhecível. O destinatário é inanimado, caso previsto no DT.` },
        { tag: "Ausente", ex: `<b>Baltasar</b>, que não me ouves, deixei o frasco onde o escondeste!`, why: `Quem é chamado não está presente. O DT inclui o destinatário ausente. O efeito é emotivo: fala-se a quem não pode responder.` },
        { tag: "Coisa", ex: `<b>Ó pedras</b>, quem contará o peso que tivestes?`, why: `As pedras não são interlocutor possível de um diálogo real. A interpelação é retórica. Trata-as como se pudessem ouvir a queixa.` },
        { tag: "Não confundir", ex: `«Blimunda, vem cá», disse Baltasar.`, why: `Isto é uma personagem a chamar outra, dentro da cena, e ela pode responder. É vocativo, função sintática. Não é a apóstrofe do narrador ou do poeta.` },
      ],
      tips: [
        `Apóstrofe: interpelação exclamativa, com valor retórico, muitas vezes a quem não está ou a quem não é pessoa. Vocativo na boca de uma personagem («Blimunda, vem cá») não chega.`,
        `O destinatário pode ser antropomórfico ou inanimado, vivo ou morto, presente ou ausente, real ou fictício. A lista é a do DT.`,
        `Sinais: «Ó», ponto de exclamação, um tu dirigido a uma coisa ou a um ausente. Falta o tom exclamativo e já não é a figura.`,
      ],
    },
    {
      id: "r-interrogacao", t: "Interrogação retórica",
      def: [{ src: "Definição escolar (sem entrada no DT)", txt: `Pergunta feita sem intenção de obter resposta, porque a resposta é evidente ou está implícita; serve para afirmar com mais ênfase ou para levar o interlocutor a refletir.` }],
      note: "A interrogação retórica consta do Programa (10.º ano), mas não tem entrada própria no DT; apresenta-se por isso a definição habitual nas gramáticas escolares.",
      exp: `Há interrogação retórica quando a pergunta não espera resposta: a resposta já está implícita, e a pergunta serve para afirmar com mais força ou para obrigar a pensar. Não é uma pergunta das personagens à procura de informação. Nos textos argumentativos, o exame associa-a a «suscitar a reflexão».`,
      examples: [
        { tag: "Resposta implícita", ex: `<b>De que serve</b> um convento tão grande a quem não tem pão?`, why: `Ninguém fica à espera da resposta: «de nada» já está na pergunta. A interrogação afirma, com mais força do que uma frase declarativa, a inutilidade da obra para os pobres.` },
        { tag: "Reflexão", ex: `<b>Quem pode chamar justiça</b> a este trabalho?`, why: `A pergunta não pede um nome. Empurra o leitor para concluir que ninguém pode. É o valor de «suscitar a reflexão» que os critérios usam no Grupo II.` },
        { tag: "Série", ex: `<b>Viste</b> a fome? <b>Viste</b> a pedra? <b>Viste</b> quem ficou por baixo?`, why: `A repetição de perguntas sem destinatário que responda insiste num facto já sabido. Cada pergunta é uma afirmação disfarçada.` },
        { tag: "Não confundir", ex: `«<b>Que é ser santo</b>, senhor Escarlate?» (<i>Memorial do Convento</i>, cap. XVII)`, why: `A personagem quer mesmo uma resposta. É uma pergunta real do diálogo, não uma interrogação retórica.` },
      ],
      tips: [
        `Teste: se alguém respondesse, a pergunta ficaria estranha, porque a resposta já era óbvia? Então é retórica. Se a personagem fica à espera, não é.`,
        `Dois efeitos de estudo: afirmar com ênfase, ou levar a refletir. Nos itens do Grupo II, «suscitar a reflexão» é a formulação que os critérios repetem.`,
        `«Que é ser santo, senhor Escarlate» pede resposta. Não a uses como exemplo de interrogação retórica.`,
      ],
    },
    {
      id: "r-anafora", head: "Repetição e acumulação", t: "Anáfora",
      def: [{ src: DT + ", «Anáfora (2)»", txt: `Figura retórica que consiste na repetição da mesma ou das mesmas palavras ou de expressões análogas no início de frases sucessivas ou de membros de uma frase, como processo de sublinhar e intensificar a expressão de um sentimento ou de uma ideia.` }],
      exp: `Como figura, a anáfora é a repetição de uma palavra ou de uma expressão no início de frases ou de membros seguidos. O lugar importa: é no começo de cada membro, não num pronome que retoma um nome. O DT indica o efeito: sublinhar e intensificar um sentimento ou uma ideia.`,
      examples: [
        { tag: "Membros seguidos", ex: `«<b>aqui</b> a apanhar sol, <b>aqui</b> a ouvir a conversa, <b>aqui</b> para que te veja» (Saramago, <i>O Ano da Morte de Ricardo Reis</i>, Exame 639, 2023)`, why: `«Aqui» abre cada membro. A insistência mostra a mão de Marcenda a ser levada de um sítio para o outro, como um objeto. É o efeito de intensificar.` },
        { tag: "Frases sucessivas", ex: `<b>Subia</b> a pedra. <b>Subia</b> o homem. <b>Subia</b> o dia sobre os dois.`, why: `A mesma palavra abre três frases. A repetição inicial acumula o esforço e o tempo, em vez de apenas informar que algo subia.` },
        { tag: "Expressão", ex: `<b>Era</b> fome, <b>era</b> sede, <b>era</b> o sono a cair-lhes em cima.`, why: `«Era» repete-se no início de cada membro de uma enumeração. A figura sublinha a acumulação de privações.` },
        { tag: "Não confundir", ex: `Blimunda guardou as vontades e escondeu-<b>as</b>.`, why: `«As» é um pronome que retoma «vontades». É a anáfora da coesão (DT, «Anáfora (1)»), não a figura de repetição.` },
      ],
      tips: [
        `Figura: repetição no início de cada frase ou membro. Coesão: um pronome ou um determinante que depende de um antecedente. O DT separa-as em «Anáfora (1)» e «Anáfora (2)».`,
        `Se a palavra repetida não está no início, não lhe chames anáfora. Pode ser outra repetição. A definição exige a posição inicial.`,
        `Efeito a dizer na resposta: insistência, intensificação de uma ideia ou de um sentimento. No exame de 2023, a mão levada de um lado para o outro.`,
      ],
    },
    {
      id: "r-enumeracao", t: "Enumeração",
      def: [{ src: DT + ", «Enumeração»", txt: `Figura retórica de adição que consiste na nomeação acumulativa das partes de um todo e de elementos que mantêm entre si uma correlação lógica ou semântica.` }],
      exp: `Há enumeração quando se nomeiam, em série, partes de um todo ou elementos da mesma família. É uma figura de adição: soma-se. Não é preciso que cada termo seja mais forte do que o anterior (isso seria gradação). O efeito, em Saramago, é muitas vezes o ritmo da oralidade e a sensação de multidão, de quantidade que não cabe numa palavra só.`,
      examples: [
        { tag: "Partes de um todo", ex: `Na obra havia <b>pedreiros, carpinteiros, ferreiros, carreteiros, soldados e frades</b>.`, why: `A série nomeia o todo «gente da obra» pelas suas partes. Os elementos estão no mesmo plano: nenhum é o clímax do anterior. É enumeração.` },
        { tag: "Objetos", ex: `Sobre a mesa ficaram <b>o risco, o compasso, a régua e o pão</b>.`, why: `Quatro nomes acumulados, com uma correlação (o que está na mesa). O último, «o pão», destoa do instrumental e humaniza a lista, mas a figura continua a ser a acumulação.` },
        { tag: "Ações", ex: `Baltasar <b>media, cortava, cosia, tornava a medir</b>.`, why: `A enumeração também é de verbos. O efeito é o trabalho miúdo e repetido, não um crescendo de intensidade.` },
        { tag: "Não confundir", ex: `Primeiro <b>um murmúrio</b>, depois <b>um clamor</b>, por fim <b>um rugido</b>.`, why: `Cada termo é mais intenso do que o anterior, até ao clímax. A ordem é obrigatória. Isso é gradação, não uma simples lista.` },
      ],
      tips: [
        `Enumeração: lista de elementos no mesmo plano. Gradação: a mesma lista, mas a subir ou a descer de intensidade. Se trocares a ordem e o efeito morrer, era gradação.`,
        `O Programa pede enumeração para o Memorial. Saramago acumula ofícios, objetos e ações; o efeito costuma ser a multidão ou o ritmo oral.`,
        `Na resposta, não digas só «há uma lista». Diz o que a acumulação faz ver: a escala da obra, a miséria, a pressa, o excesso.`,
      ],
    },
    {
      id: "r-gradacao", t: "Gradação",
      def: [{ src: DT + ", «Gradação»", txt: `Figura retórica de adição que consiste numa sucessão de palavras ou de grupos de palavras que, pela sua expressividade e intensidade semântico-pragmática, amplificam ou diminuem o significado e, se for caso disso, a força ilocutória do elemento textual anterior, podendo esta relação ter uma direcção ascendente, até culminar num clímax, ou uma direcção descendente, encaminhando-se para um anticlímax.` }],
      exp: `Há gradação quando os termos de uma série estão ordenados por intensidade: cada um sobe (clímax) ou desce (anticlímax) em relação ao anterior. É, como a enumeração, uma figura de adição, mas a ordem não é indiferente. Trocar o primeiro com o último desfaz o efeito.`,
      examples: [
        { tag: "Ascendente", ex: `Primeiro <b>um murmúrio</b>, depois <b>um clamor</b>, por fim <b>um rugido</b> de mil gargantas.`, why: `Murmúrio &lt; clamor &lt; rugido. A intensidade cresce até ao clímax. Não é uma lista que se pudesse baralhar.` },
        { tag: "Descendente", ex: `O rugido ficou em <b>clamor</b>, o clamor em <b>murmúrio</b>, o murmúrio em <b>nada</b>.`, why: `A direção é a inversa, para o anticlímax. O DT prevê as duas: amplificar ou diminuir o termo anterior.` },
        { tag: "Ações", ex: `Baltasar <b>trabalhou</b>, <b>esgotou-se</b>, <b>caiu</b> sobre a bancada.`, why: `Os verbos não são sinónimos nem um inventário: cada um agrava o anterior. Há uma escala de esgotamento.` },
        { tag: "Não confundir", ex: `Havia <b>pedreiros, carpinteiros, ferreiros e frades</b>.`, why: `Nenhum ofício é mais intenso do que o anterior. A ordem podia ser outra. É enumeração.` },
      ],
      tips: [
        `Teste da troca: se mudares a ordem dos termos e o efeito se perde, é gradação. Se a ordem for indiferente, é enumeração.`,
        `Duas direções do DT: ascendente, até ao clímax; descendente, até ao anticlímax. Diz qual delas encontraste.`,
        `Não basta haver palavras fortes. Tem de haver sucessão, cada termo a ampliar ou a diminuir o de trás.`,
      ],
    },
    {
      id: "r-hiperbato", head: "Ordem e som", t: "Hipérbato (anástrofe)",
      def: [{ src: DT + ", «Hipérbato»", txt: `Figura retórica sintáctica que consiste na alteração da ordem normal das palavras na frase, pela separação do nome e do adjectivo, pela colocação do sujeito ou do verbo no fim da frase, pelo deslocamento dos pronomes, etc.` }],
      note: "O Programa usa também o termo «anástrofe» para a inversão da ordem das palavras; o DT inclui esse caso no hipérbato.",
      exp: `Há hipérbato quando a ordem habitual da frase portuguesa é alterada por efeito de estilo: o sujeito vai para o fim, o verbo abre a frase, o adjetivo separa-se do nome. O conteúdo pode ser perfeitamente literal. O que é figurativo é a disposição. O Programa chama anástrofe a esta inversão; o DT inclui-a no hipérbato.`,
      examples: [
        { tag: "Sujeito no fim", ex: `<b>Da serra desceu</b>, ao fim de oito dias, <b>a grande pedra</b>.`, why: `A ordem habitual seria «A grande pedra desceu da serra ao fim de oito dias». O sujeito fica para o fim e chega à frase como a pedra chegou à obra: em último lugar, em destaque.` },
        { tag: "Complemento antecipado", ex: `<b>De Mafra</b> parti ao amanhecer, e não de Lisboa.`, why: `O complemento de lugar abre a frase, à frente do verbo e do sujeito nulo. A inversão põe a origem em relevo.` },
        { tag: "Adjetivo afastado", ex: `Levantou, <b>pesada</b>, a pedra que ninguém queria.`, why: `«Pesada» separa-se do nome a que se refere. O DT aponta «a separação do nome e do adjectivo» como um dos modos do hipérbato.` },
        { tag: "Não confundir", ex: `A pedra <b>pesava como uma serra inteira</b>.`, why: `Isto exagera o peso. É hipérbole (e comparação). A ordem das palavras é a normal. Não é hipérbato.` },
      ],
      tips: [
        `Hipérbato = ordem alterada. Hipérbole = exagero. Lê as duas palavras até ao fim antes de escolher.`,
        `Para confirmares, repõe a ordem canónica (sujeito, verbo, complementos). Se a frase mudar de disposição e não de sentido, era hipérbato.`,
        `«Anástrofe» e «hipérbato» cobrem, no Programa e no DT, esta inversão. Se só uma das palavras estiver nas opções, é essa.`,
      ],
    },
    {
      id: "r-quiasmo", t: "Quiasmo",
      def: [{ src: DT + ", «Quiasmo»", txt: `Figura retórica de organização sintáctica que consiste na colocação cruzada de dois grupos de palavras.` }],
      exp: `Há quiasmo quando dois grupos de palavras se cruzam: a ordem do segundo é a inversa da ordem do primeiro. O esquema é A B / B A. Muitas vezes o cruzamento junta-se a uma antítese (subir/descer, ricos/pobres), mas a figura própria é a ordem cruzada, não a oposição.`,
      examples: [
        { tag: "Verbo e sujeito", ex: `<b>Sobe a pedra</b>, os <b>homens descem</b>.`, why: `Primeiro verbo + sujeito («sobe a pedra»), depois sujeito + verbo («os homens descem»). É A B / B A. O cruzamento reforça a oposição entre a pedra que sobe e os homens que descem.` },
        { tag: "Os dois polos", ex: `<b>Dos ricos</b> era <b>o poder</b>; <b>a fome</b>, <b>dos pobres</b>.`, why: `«Dos ricos / o poder» inverte-se em «a fome / dos pobres». Os constituintes trocam de lugar. A antítese (poder/fome, ricos/pobres) vai por acréscimo.` },
        { tag: "Objeto e verbo", ex: `<b>Comeu o pão</b>, <b>o vinho bebeu</b>.`, why: `Verbo + objeto, depois objeto + verbo. O cruzamento é sintático, mesmo sem uma oposição de sentido forte. O DT pede a colocação cruzada, não o contraste.` },
        { tag: "Não confundir", ex: `<b>Sobe a pedra</b> e <b>sobe o homem</b>.`, why: `As duas metades têm a mesma ordem (verbo + sujeito). É paralelismo, não quiasmo. Falta a inversão no segundo membro.` },
      ],
      tips: [
        `Desenha o esquema. A B / B A é quiasmo. A B / A B é paralelismo. A oposição de sentido, sozinha, é antítese.`,
        `O quiasmo pode vir junto de uma antítese («sobe» / «descem»). Na resposta, se te pedirem a organização da frase, o nome é quiasmo; se te pedirem o contraste de ideias, é antítese.`,
        `Não chega haver dois membros. Tem de haver cruzamento dos grupos.`,
      ],
    },
    {
      id: "r-aliteracao", t: "Aliteração",
      def: [{ src: DT + ", «Aliteração»", txt: `Repetição da mesma consoante, muitas vezes na sílaba inicial de palavras contíguas, tanto no verso como na prosa. A aliteração contribui poderosamente para a musicalidade e para o ritmo do verso e da prosa, em particular da prosa poética, gerando efeitos de harmonia imitativa.` }],
      exp: `Há aliteração quando a mesma consoante se repete em palavras próximas, muitas vezes no início da sílaba. O DT liga-a à musicalidade e à harmonia imitativa: o som faz eco do que se diz (o peso, o vento, a chuva, o esforço). Não é repetição de palavras inteiras (isso seria anáfora ou outra figura de repetição): é repetição de um som consonântico.`,
      examples: [
        { tag: "O peso", ex: `<b>P</b>edra a <b>p</b>edra, <b>p</b>ouco a <b>p</b>ouco, <b>p</b>esava o <b>p</b>eso do convento.`, why: `O [p] repete-se em sílabas iniciais. O ritmo martelado sugere o esforço lento. É a harmonia imitativa de que o DT fala.` },
        { tag: "O vento", ex: `O <b>v</b>ento <b>v</b>inha, ui<b>v</b>ava, le<b>v</b>ava a <b>v</b>ela.`, why: `O [v] percorre os verbos do movimento do ar. O som contínuo imita o vento que não pára. As palavras são diferentes; a consoante é a mesma.` },
        { tag: "A chuva", ex: `<b>Ch</b>ovia e <b>ch</b>iava na <b>ch</b>aminé o dia inteiro.`, why: `O som [ʃ] repete-se. Não é preciso que a letra seja a mesma («ch», «x» e «s» podem coincidir no som); o que se repete é a consoante que se ouve.` },
        { tag: "Não confundir", ex: `<b>Subia</b> a pedra. <b>Subia</b> o homem. <b>Subia</b> o dia.`, why: `Repete-se a palavra inteira, no início de cada frase. É anáfora. A aliteração repetiria só uma consoante, em palavras diferentes.` },
      ],
      tips: [
        `Aliteração: a mesma consoante, em palavras próximas. Anáfora: a mesma palavra, no início de cada membro. Não troques as duas.`,
        `O efeito que o DT autoriza a nomear é a musicalidade, o ritmo e a harmonia imitativa. Diz o que o som imita: peso, vento, chuva, martelo.`,
        `Conta o som, não só a letra. «Chovia» e «chiava» aliteram em [ʃ], embora a grafia não seja idêntica em todas as letras.`,
      ],
    },
  ],
};
