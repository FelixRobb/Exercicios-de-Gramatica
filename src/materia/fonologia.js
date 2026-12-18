// Processos fonológicos. Definições do DT 2008 quando existem.
// Sonorização, palatalização, vocalização e sinérese: o Programa enumera-os
// e o DT não os define; a definição escolar fica identificada na fonte.
const DT = "DT 2008";
const PMP = "Programa e Metas, Secundário";

module.exports = {
  id: "fonologia",
  title: "Processos fonológicos",
  intro: `Os processos fonológicos descrevem como os sons das palavras mudam — tanto na evolução do latim para o português (<span class="sc">lupu</span> &gt; lobo) como na fala atual («estômago» &gt; «estôgamo»). Classificam-se em três grupos: inserção, supressão e alteração. Identificar um processo é comparar as duas formas, som a som, e dizer o que apareceu, o que caiu ou o que mudou. Em cada ponto: a definição, vários exemplos e dicas para não confundir processos vizinhos.`,
  sections: [
    {
      id: "p-processos", head: "Visão geral", t: "Processos fonológicos",
      def: [{ src: DT + ", «Processos fonológicos»", txt: `Termo usado para referir as modificações sofridas pelos segmentos em diversas circunstâncias contextuais (no início e no final das palavras, junto de vogal acentuada, etc.).` }],
      exp: `Um processo fonológico é uma modificação de sons, num contexto (início, meio ou fim da palavra, junto da vogal tónica, entre vogais). Para o nomear, compara a forma de partida com a de chegada. Ou entra um som que não estava (inserção), ou sai um som que estava (supressão), ou um som continua lá mas muda de qualidade ou de lugar (alteração). Muitas palavras sofreram mais do que um processo: identifica o que a pergunta pede, no passo em que ele ocorre.`,
      examples: [
        { tag: "Alteração", ex: `<span class="sc">lacu</span> &gt; la<b>g</b>o`, why: `O som não cai nem é novo: o [k], surdo, passa a [g], sonoro. Há mudança de qualidade. É alteração (neste caso, sonorização).` },
        { tag: "Supressão", ex: `<span class="sc">mare</span> &gt; mar`, why: `O [e] final deixa de ser articulado. Não é substituído por outro som. É supressão, em posição final (apócope).` },
        { tag: "Inserção", ex: `<span class="sc">spiritu</span> &gt; <b>e</b>spírito`, why: `Surge um [e] inicial que o latim não tinha, para desfazer o grupo [sp] no princípio da palavra. É inserção (prótese).` },
      ],
      tips: [
        `Três perguntas: apareceu um som? → inserção. Desapareceu um som? → supressão. O som mudou de qualidade ou trocou de lugar? → alteração.`,
        `A posição decide o nome dentro de cada grupo: início, meio ou fim. Prótese / epêntese / paragoge na inserção; aférese / síncope / apócope na supressão.`,
        `Se a palavra sofreu vários processos, separa os passos. Em «manu &gt; mão» há nasalização e, depois, queda do n. Não juntes os dois num só nome.`,
      ],
    },
    {
      id: "p-protese", head: "Inserção", t: "Prótese (início)",
      def: [{ src: DT + ", «Inserção de segmentos»", txt: `Processo fonológico em que um novo som ou segmento passa a ser articulado, em posição inicial (prótese), medial (epêntese) ou final (paragoge) de palavra.` }],
      exp: `Há prótese quando um som que não existia passa a ser pronunciado no início da palavra. No latim vulgar, o caso típico é a vogal [e] (ou [i]) diante de um [s] seguido de consoante: o português não herdou esses grupos no princípio da palavra.`,
      examples: [
        { tag: "Latim", ex: `<span class="sc">spiritu</span> &gt; <b>e</b>spírito`, why: `O [e] inicial é novo. O resto da palavra corresponde a «spiritu». Inserção no início = prótese.` },
        { tag: "O mesmo [e]", ex: `<span class="sc">stare</span> &gt; <b>e</b>star · <span class="sc">schola</span> &gt; <b>e</b>scola`, why: `«St-» e «sch-» ganham a mesma vogal protética. Não é o [s] que muda: é um som que se acrescenta antes dele.` },
        { tag: "Fala atual", ex: `lembrar &gt; <b>a</b>lembrar`, why: `Na fala popular acrescenta-se um [a] inicial que a palavra não tem. A posição é a mesma: início. Também é prótese.` },
      ],
      tips: [
        `Prótese = som novo no início. Se o som novo está no meio, é epêntese; se está no fim, é paragoge.`,
        `A série do [e] antes de «s» + consoante repete-se: espírito, estar, escola, espada (<span class="sc">spatha</span>), esperar (<span class="sc">sperare</span>).`,
        `Não confundas com a aférese, que é o contrário: um som que cai no início («está» &gt; «tá»).`,
      ],
    },
    {
      id: "p-epentese", t: "Epêntese (meio)",
      def: [{ src: DT + ", «Inserção de segmentos»", txt: `Processo fonológico em que um novo som ou segmento passa a ser articulado, em posição […] medial (epêntese) […] de palavra.` }],
      exp: `Há epêntese quando um som novo aparece no meio da palavra, entre sons que já lá estavam. Não substitui nenhum: acrescenta-se. Tanto ocorreu na história da língua como ocorre hoje, para facilitar grupos de consoantes difíceis.`,
      examples: [
        { tag: "Latim", ex: `<span class="sc">humile</span> &gt; humil<b>d</b>e`, why: `Entre o [l] e o [e] surge um [d] que o latim não tinha. O som é medial. Inserção no meio = epêntese.` },
        { tag: "Fala atual", ex: `pneu &gt; p<b>e</b>neu`, why: `O grupo [pn] desfaz-se com uma vogal nova no interior. Nada caiu: houve inserção medial.` },
        { tag: "Outro grupo difícil", ex: `advogado &gt; a<b>de</b>vogado`, why: `Na pronúncia popular entra uma vogal entre consoantes. O lugar continua a ser o meio da palavra, por isso o nome do processo não muda.` },
      ],
      tips: [
        `Epêntese = som novo no meio. Confirma que o som não estava na forma de partida e que não ocupa o início nem o fim.`,
        `Não é epêntese um som que já existia e apenas mudou (c &gt; g em «lacu &gt; lago»): isso é alteração.`,
        `«Humilde», «peneu» e «adevogado» são os três exemplos de estudo: um histórico, dois da fala atual.`,
      ],
    },
    {
      id: "p-paragoge", t: "Paragoge (fim)",
      def: [{ src: DT + ", «Inserção de segmentos»", txt: `Processo fonológico em que um novo som ou segmento passa a ser articulado, em posição […] final (paragoge) de palavra.` }],
      exp: `Há paragoge quando um som novo se acrescenta no fim da palavra. É a inserção mais rara das três. Aparece na passagem do latim ao português e, hoje, na adaptação de palavras estrangeiras que terminam numa consoante pouco habitual no português.`,
      examples: [
        { tag: "Latim", ex: `<span class="sc">ante</span> &gt; ante<b>s</b>`, why: `O [s] final não está em «ante». Acrescenta-se no fim. Inserção final = paragoge.` },
        { tag: "Empréstimo", ex: `club &gt; club<b>e</b>`, why: `O inglês termina em consoante. O português acrescenta um [e] final para a palavra caber no seu padrão. O som é novo e está no fim.` },
        { tag: "Outro empréstimo", ex: `film &gt; film<b>e</b>`, why: `O mesmo mecanismo de «clube»: vogal de apoio no final, que a forma de origem não tinha.` },
      ],
      tips: [
        `Paragoge = som novo no fim. O espelho da prótese, que o põe no início.`,
        `Não confundas com um sufixo gramatical («feliz» &gt; «felizmente»): aí há derivação, não um processo fonológico de inserção.`,
        `O contrário, um som que cai no fim («mare» &gt; «mar»), é apócope, não paragoge.`,
      ],
    },
    {
      id: "p-aferese", head: "Supressão", t: "Aférese (início)",
      def: [{ src: DT + ", «Supressão de segmentos»", txt: `Processo fonológico em que um segmento deixa de ser articulado, em posição inicial (aférese), medial (síncope) ou final (apócope) de palavra.` }],
      exp: `Há aférese quando um som que existia deixa de ser pronunciado no início da palavra. O resto mantém-se. É frequente na fala rápida e também explica algumas palavras herdadas do latim, por vezes depois de outros processos.`,
      examples: [
        { tag: "Latim", ex: `<span class="sc">episcopu</span> &gt; ebispo &gt; <b>bispo</b>`, why: `No último passo cai a vogal inicial. Supressão no início = aférese. A passagem de [p] a [b] é outro processo, a sonorização: não o mistures com este.` },
        { tag: "Fala atual", ex: `está &gt; tá`, why: `A sílaba inicial deixa de se pronunciar. Não há substituição: o som desaparece. É aférese.` },
        { tag: "Outra queda inicial", ex: `ainda &gt; inda`, why: `Cai o [a] do início, comum na fala. A posição é que dá o nome: o mesmo apagamento no meio seria síncope, e no fim apócope.` },
      ],
      tips: [
        `Aférese = queda no início. Síncope = queda no meio. Apócope = queda no fim.`,
        `Em «episcopu &gt; bispo» há mais do que um processo. Se a pergunta for a queda do e inicial, a resposta é aférese; se for p &gt; b, é sonorização.`,
        `«Está» &gt; «tá», «ainda» &gt; «inda» e «obrigado» &gt; «brigado» são a mesma queda, na fala atual.`,
      ],
    },
    {
      id: "p-sincope", t: "Síncope (meio)",
      def: [{ src: DT + ", «Supressão de segmentos»", txt: `Processo fonológico em que um segmento deixa de ser articulado, em posição […] medial (síncope) […] de palavra.` }],
      exp: `Há síncope quando um som cai no interior da palavra. Na história do português, o caso mais importante é a queda das consoantes [l] e [n] entre vogais. O som não muda de qualidade: deixa de existir. Se as vogais que ficam lado a lado se fundirem depois, esse segundo passo já é outro processo (crase ou sinérese).`,
      examples: [
        { tag: "Queda do l", ex: `<span class="sc">malu</span> &gt; mau`, why: `O [l] entre vogais desaparece. [a] e [u] ficam juntos e formam ditongo. A queda, em posição medial, é síncope.` },
        { tag: "Queda do n", ex: `<span class="sc">luna</span> &gt; lua`, why: `O [n] intervocálico cai. As vogais que o ladeavam permanecem. É o outro caso clássico de síncope.` },
        { tag: "Mais do que um passo", ex: `<span class="sc">dolore</span> &gt; door &gt; dor`, why: `Primeiro cai o [l] medial: isso é a síncope. Depois as duas vogais iguais fundem-se em uma («door» &gt; «dor»): esse segundo passo é crase, não síncope.` },
      ],
      tips: [
        `Síncope = queda no meio. É o processo mais frequente na evolução do português: [l] e [n] entre vogais (mau, lua, dor, só, vir).`,
        `Separa os passos. «Dolore &gt; dor» não é um processo só: síncope do l, depois crase das vogais.`,
        `Queda no início é aférese («inda»); queda no fim é apócope («mar»). O som que cai pode ser o mesmo; muda o nome conforme o lugar.`,
      ],
    },
    {
      id: "p-apocope", t: "Apócope (fim)",
      def: [{ src: DT + ", «Supressão de segmentos»", txt: `Processo fonológico em que um segmento deixa de ser articulado, em posição […] final (apócope) de palavra. Na produção da vogal final da palavra "lume" em [lúm].` }],
      exp: `Há apócope quando um som cai no fim da palavra. No latim, foi muitas vezes a vogal final [e]. O DT dá também um exemplo da fala atual: «lume» pronunciado [lúm], sem a vogal final.`,
      examples: [
        { tag: "Latim", ex: `<span class="sc">mare</span> &gt; mar`, why: `A vogal final deixa de ser articulada. Nada se acrescenta no lugar dela. Supressão final = apócope.` },
        { tag: "A mesma vogal", ex: `<span class="sc">sole</span> &gt; sol · <span class="sc">pace</span> &gt; paz`, why: `Cai o [e] átono final, como em «mar». Em «pace &gt; paz» a consoante também se altera; a queda da vogal é que é a apócope.` },
        { tag: "Fala atual", ex: `lume &gt; [lúm]`, why: `É o exemplo do DT: a vogal final de «lume» não se pronuncia. O som cai no fim, logo é apócope, mesmo sendo um fenómeno de hoje.` },
      ],
      tips: [
        `Apócope = queda no fim. O DT fixa o exemplo moderno: «lume» como [lúm].`,
        `Não confundas com a paragoge, que acrescenta um som no fim («ante» &gt; «antes»). Uma suprime, a outra insere.`,
        `Em «sole &gt; sol» há apócope do e. Se a pergunta for outra alteração da mesma palavra, responde só ao passo que te pedem.`,
      ],
    },
    {
      id: "p-assimilacao", head: "Alteração (DT)", t: "Assimilação",
      def: [
        { src: DT + ", «Alteração de segmentos»", txt: `Mudança na qualidade dos segmentos. A assimilação e a dissimilação são exemplos de processos que envolvem a alteração de segmentos.` },
        { src: DT + ", «Assimilação»", txt: `Processo fonológico em que um segmento fonético se identifica com um segmento vizinho ou dele se aproxima, ao adquirir um traço ou traços fonéticos desse segmento vizinho.` },
      ],
      exp: `Há assimilação quando um som se torna parecido, ou igual, a um som vizinho: ganha um traço desse vizinho (o ponto de articulação, a sonoridade, a nasalidade). O som não cai nem troca de sílaba. Aproxima-se do que está ao lado. A nasalização e a sonorização são casos particulares disto.`,
      examples: [
        { tag: "Fica igual ao vizinho", ex: `<span class="sc">persona</span> &gt; pe<b>ss</b>oa`, why: `O [r] identifica-se com o [s] seguinte: «rs» passa a «ss». Um som adquire os traços do vizinho. É o modelo da definição.` },
        { tag: "O exemplo atual do DT", ex: `muito &gt; ditongo nasal`, why: `O DT regista que, em «muito», o ditongo se nasaliza por influência do [m] inicial. A vogal aproxima-se do vizinho nasal: assimilação.` },
        { tag: "Prefixo", ex: `<span class="sc">in</span> + possível &gt; i<b>m</b>possível`, why: `O [n] passa a [m] diante de [p], uma consoante labial. Ganha o ponto de articulação do vizinho. Não é uma queda: é uma mudança de traço.` },
        { tag: "Não confundir", ex: `<span class="sc">rotundu</span> &gt; redondo`, why: `Aqui um som afasta-se do vizinho igual, em vez de se aproximar. É dissimilação, o processo inverso.` },
      ],
      tips: [
        `Assimilação: o som fica mais parecido com o vizinho. Dissimilação: fica menos parecido. São os dois processos de alteração que o DT define por extenso.`,
        `Nasalização e sonorização são assimilações particulares. Se as duas palavras aparecerem como opções, escolhe o termo mais específico.`,
        `Não há assimilação quando o som simplesmente cai («luna» &gt; «lua») ou muda de lugar («semper» &gt; «sempre»).`,
      ],
    },
    {
      id: "p-dissimilacao", t: "Dissimilação",
      def: [{ src: DT + ", «Dissimilação»", txt: `Processo fonológico em que um segmento fonético perde um ou mais traços fonéticos que tinha em comum com um segmento vizinho, diferenciando-se dele.` }],
      exp: `Há dissimilação quando dois sons iguais, ou muito parecidos, estão próximos e um deles muda para se distinguir do outro. É o contrário da assimilação: em vez de copiar o vizinho, perde um traço que tinha em comum com ele.`,
      examples: [
        { tag: "Vogais iguais", ex: `<span class="sc">rotundu</span> &gt; r<b>e</b>dondo`, why: `Havia dois [o] próximos. O primeiro passa a [e] e diferencia-se do segundo. Perde o traço que partilhava com o vizinho.` },
        { tag: "Consoantes iguais", ex: `<span class="sc">liliu</span> &gt; lí<b>r</b>io`, why: `Dos dois [l], um muda para [r]. Os sons deixam de ser iguais. A dissimilação ataca a repetição.` },
        { tag: "Não confundir", ex: `<span class="sc">persona</span> &gt; pessoa`, why: `O [r] torna-se igual ao [s], aproxima-se do vizinho. Isso é assimilação. Na dissimilação, a distância entre os sons aumenta.` },
      ],
      tips: [
        `Procura dois sons iguais na forma de partida e um só na forma de chegada, tendo o outro mudado. Esse padrão é o da dissimilação.`,
        `«Rotundu &gt; redondo» (o &gt; e) e «liliu &gt; lírio» (l &gt; r) chegam para reconhecer o processo.`,
        `Não é dissimilação a queda pura e simples de um dos sons repetidos sem o outro mudar de qualidade. Vê se houve mudança de traço.`,
      ],
    },
    {
      id: "p-nasalizacao", t: "Nasalização",
      def: [{ src: DT + ", «Nasalização»", txt: `Processo fonológico em que uma vogal oral adquire nasalidade, por influência de outro som nasal. É um caso particular de assimilação. manum>mãnu>mão.` }],
      exp: `Há nasalização quando uma vogal oral passa a nasal por influência de uma consoante nasal vizinha, em regra um [n] ou um [m] que lhe está junto. O DT classifica-a como caso particular de assimilação: a vogal ganha o traço nasal do vizinho. Muitas vezes, noutro passo, essa consoante cai.`,
      examples: [
        { tag: "O exemplo do DT", ex: `<span class="sc">manu</span> &gt; mãnu &gt; mão`, why: `O [a] oral torna-se nasal por influência do [n]. Esse é o passo da nasalização. A queda posterior do n é síncope: outro processo.` },
        { tag: "Outra vogal", ex: `<span class="sc">lana</span> &gt; lãa &gt; lã`, why: `O [a] nasaliza-se diante do [n] intervocálico. Sem essa consoante nasal ao lado, a vogal não teria adquirido o traço.` },
        { tag: "Cadeia", ex: `<span class="sc">ponere</span> &gt; põer &gt; pôr`, why: `A vogal nasaliza-se por causa do [n]. Os passos seguintes (queda do n, fusão das vogais) não se chamam nasalização.` },
      ],
      tips: [
        `Nasalização = vogal oral que passa a nasal por um vizinho nasal. É assimilação. Se «assimilação» e «nasalização» estiverem ambas nas opções, escolhe «nasalização».`,
        `No exemplo do DT, «manu &gt; mão», não atribuias à nasalização a queda do n. Essa queda é supressão.`,
        `Uma vogal que já nasça junto de nasal na palavra portuguesa de hoje («cama») não é, por si, o processo histórico. O processo vê-se na comparação com a forma latina.`,
      ],
    },
    {
      id: "p-ditongacao", t: "Ditongação",
      def: [{ src: DT + ", «Ditongação»", txt: `Processo fonológico em que uma vogal se desdobra em dois segmentos, i.e., produz-se uma diferenciação tímbrica no interior do segmento vocálico, dando origem ao aparecimento de uma semivogal em posição pré ou pós vocálica.` }],
      exp: `Há ditongação quando uma só vogal se desdobra em dois segmentos: vogal + semivogal, ou semivogal + vogal. Onde havia uma vogal, passa a haver um ditongo. A semivogal é nova; não resulta de uma consoante que se transforme (isso seria vocalização).`,
      examples: [
        { tag: "Vogal que se desdobra", ex: `<span class="sc">arena</span> &gt; area &gt; ar<b>ei</b>a`, why: `Depois da queda do n, o [e] desdobra-se em [ej]. De uma vogal nascem dois segmentos. É a definição do DT, aplicada a este étimo.` },
        { tag: "Outro desdobramento", ex: `<span class="sc">ego</span> &gt; eo &gt; <b>eu</b>`, why: `A vogal dá origem a um ditongo [ew]. Não houve uma consoante a transformar-se em [j] ou [w]: a própria vogal diferenciou-se.` },
        { tag: "Na palavra herdada", ex: `<span class="sc">primariu</span> &gt; prim<b>ei</b>ro`, why: `O resultado tem o ditongo [ej] onde a evolução criou dois segmentos vocálicos. O ditongo é o sinal visível do processo.` },
        { tag: "Não confundir", ex: `<span class="sc">nocte</span> &gt; no<b>i</b>te`, why: `O [i] do ditongo vem da consoante [k], que se vocalizou. Não foi uma vogal a desdobrar-se. É vocalização.` },
      ],
      tips: [
        `Ditongação: uma vogal parte-se em duas (vogal + semivogal). Vocalização: uma consoante passa a semivogal, como o c de «nocte» no i de «noite».`,
        `O ditongo resultante escreve-se «ei», «ou», «eu», «ai». Vê se, no étimo, havia já uma consoante no lugar dessa semivogal.`,
        `«Arena &gt; areia» é o exemplo de estudo. A queda do n é um passo anterior (síncope); o desdobramento do e é a ditongação.`,
      ],
    },
    {
      id: "p-reducao", t: "Redução vocálica",
      def: [{ src: DT + ", «Redução vocálica»", txt: `Processo fonológico que consiste no enfraquecimento de uma vogal em posição átona. A primeira vogal de "bolo" sofre uma redução em "bolinho". O mesmo sucede nos pares "medo"/"medroso" e "mata"/"matagal".` }],
      exp: `Há redução vocálica quando uma vogal, ao deixar de ser tónica, se enfraquece: fecha-se, centraliza-se ou quase desaparece. Não é um processo da história do latim; ouve-se em pares de palavras atuais, quando a sílaba tónica muda por causa de um sufixo. O DT dá três pares.`,
      examples: [
        { tag: "O [o] que fecha", ex: `<b>bolo</b> [ó] &gt; <b>bolinho</b> [u]`, why: `Em «bolo», o primeiro o é tónico. Em «bolinho», passa a átono e pronuncia-se fechado, próximo de [u]. É o primeiro exemplo do DT.` },
        { tag: "O [e] que fecha", ex: `<b>medo</b> [é] &gt; <b>medroso</b> [ɨ]`, why: `«Medo» tem [e] tónico. Em «medroso», essa vogal fica pretónica e reduz-se. Segundo par do DT.` },
        { tag: "O [a] que recua", ex: `<b>mata</b> [a] &gt; <b>matagal</b> [ɐ]`, why: `O [a] tónico de «mata» enfraquece em «matagal», na sílaba átona. Terceiro par do DT. A vogal não cai: perde força.` },
      ],
      tips: [
        `Os três pares oficiais: bolo/bolinho, medo/medroso, mata/matagal. Se os reconheceres, reconheces o processo.`,
        `Só há redução em posição átona. A vogal tónica do derivado (o i de «bolinho», o o tónico de «medroso») não está reduzida.`,
        `Redução não é síncope. A vogal continua a ser pronunciada, embora mais fraca. Se desaparece de todo no meio da palavra, aí sim é síncope.`,
      ],
    },
    {
      id: "p-crase", t: "Crase",
      def: [{ src: DT + ", «Crase»", txt: `Contracção ou fusão de duas vogais em uma só. Fusão da preposição "a" e do artigo "a" em "à".` }],
      exp: `Há crase quando duas vogais, em regra ficadas lado a lado depois da queda de uma consoante, se fundem numa só vogal. De duas passa-se a uma, não a um ditongo. O DT dá também o caso vivo: a preposição «a» funde-se com o artigo «a» em «à».`,
      examples: [
        { tag: "Depois da síncope", ex: `<span class="sc">pede</span> &gt; pee &gt; p<b>é</b>`, why: `Cai o [d] (síncope). Ficam duas vogais iguais, que se fundem numa só. Essa fusão é a crase. O resultado não é ditongo.` },
        { tag: "Outra fusão", ex: `<span class="sc">mala</span> &gt; maa &gt; m<b>á</b>`, why: `O mesmo padrão: queda da consoante medial, duas vogais, uma vogal só no resultado. «Má» tem uma vogal, não duas.` },
        { tag: "O exemplo atual do DT", ex: `preposição a + artigo a &gt; <b>à</b>`, why: `«Vou a a quinta» não se diz. As duas vogais contraem-se numa, marcada pelo acento grave. É crase sincrónica, não histórica.` },
        { tag: "Não confundir", ex: `<span class="sc">lege</span> &gt; lee &gt; l<b>ei</b>`, why: `Também ficam duas vogais lado a lado, mas o resultado é um ditongo, não uma vogal simples. Isso é sinérese.` },
      ],
      tips: [
        `Crase: duas vogais &gt; uma vogal (pee &gt; pé; a + a &gt; à). Sinérese: duas vogais &gt; um ditongo (lee &gt; lei).`,
        `O acento grave em «à», «às» é a crase da preposição com o artigo. É o exemplo que o DT escolhe para a língua de hoje.`,
        `Na cadeia «dolore &gt; door &gt; dor», a queda do l é síncope e a fusão oo &gt; o é crase.`,
      ],
    },
    {
      id: "p-metatese", t: "Metátese",
      def: [{ src: DT + ", «Metátese»", txt: `Transposição de segmentos ou sílabas no interior de uma palavra. A troca de sílabas em "estômago" > "estôgamo", ou a troca de segmentos em "prateleira" > "parteleira" em algumas variedades sociais.` }],
      exp: `Há metátese quando um som, ou uma sílaba, muda de lugar dentro da palavra. Os segmentos são os mesmos; muda a ordem. Não se confunde com uma alteração de qualidade (o som continua a ser o que era) nem com inserção ou queda.`,
      examples: [
        { tag: "Latim", ex: `<span class="sc">semper</span> &gt; sem<b>pr</b>e`, why: `O [r] passa para antes do [e]: «-per» torna-se «-pre». Não se perde nem se ganha som. Transposição = metátese.` },
        { tag: "Sílabas, exemplo do DT", ex: `estômago &gt; estô<b>gamo</b>`, why: `As sílabas «ma» e «go» trocam de ordem. É o exemplo do DT para a troca de sílabas, na fala.` },
        { tag: "Segmentos, exemplo do DT", ex: `prateleira &gt; <b>par</b>teleira`, why: `O [r] muda de sítio dentro da palavra. O DT situa-o «em algumas variedades sociais». Os sons são os mesmos.` },
        { tag: "Histórico", ex: `<span class="sc">parabola</span> &gt; pa<b>la</b>vra`, why: `O [r] desloca-se (e há outras mudanças, como b &gt; v). O passo em que o [r] troca de lugar é metátese.` },
      ],
      tips: [
        `Metátese = o som muda de lugar, não de natureza. Se contares os sons e forem os mesmos noutra ordem, é este o processo.`,
        `Dois exemplos já vêm nomeados no DT: «estômago» &gt; «estôgamo» e «prateleira» &gt; «parteleira».`,
        `Não é metátese «lacu» &gt; «lago»: o [k] não mudou de sítio, mudou de sonoridade.`,
      ],
    },
    {
      id: "p-sonorizacao", head: "Alteração (só no Programa)", t: "Sonorização",
      def: [
        { src: PMP + ", 11.º ano", txt: `proc. fon. de alteração: sonorização, palatalização, redução vocálica, contração (crase e sinérese), vocalização, metátese, assimilação e dissimilação.` },
        { src: "Gramáticas escolares (termo sem entrada no DT)", txt: `Passagem de uma consoante surda à sonora correspondente, em regra entre vogais. Os pares são p > b, t > d e c/qu > g. É um caso particular de assimilação: a consoante adquire a sonoridade das vogais que a ladeiam.` },
      ],
      note: "O DT não tem entrada para «sonorização». O Programa do 11.º ano apenas a enumera entre os processos de alteração. A definição usada aqui é a das gramáticas escolares.",
      exp: `Há sonorização quando uma consoante surda — sem vibração das cordas vocais — passa à sonora correspondente. Os pares são estáveis: p &gt; b, t &gt; d, c (ou qu) &gt; g. O contexto típico é entre vogais. No fundo é uma assimilação: a consoante ganha a sonoridade das vogais vizinhas. Se as opções trouxerem os dois nomes, escolhe o mais específico.`,
      examples: [
        { tag: "c > g", ex: `<span class="sc">lacu</span> &gt; la<b>g</b>o`, why: `O [k] surdo, entre vogais, passa a [g] sonoro. A posição na palavra mantém-se. Muda a sonoridade.` },
        { tag: "p > b", ex: `<span class="sc">lupu</span> &gt; lo<b>b</b>o`, why: `O [p] sonoriza-se em [b]. É o par labial, paralelo a c/g e a t/d.` },
        { tag: "t > d", ex: `<span class="sc">vita</span> &gt; vi<b>d</b>a · <span class="sc">latu</span> &gt; la<b>d</b>o`, why: `O [t] entre vogais passa a [d]. «Vida» e «lado» são o mesmo processo em duas palavras.` },
        { tag: "Não confundir", ex: `<span class="sc">persona</span> &gt; pessoa`, why: `O [r] torna-se [s]: muda o modo de articulação, não passa de um surdo ao sonoro do mesmo ponto. É assimilação, sem ser sonorização.` },
      ],
      tips: [
        `Três pares, e só estes: p/b, t/d, c/g. Se vires outro tipo de mudança, não é sonorização.`,
        `É um caso de assimilação. Havendo as duas opções, «sonorização» é a resposta mais específica.`,
        `O contexto de estudo é entre vogais: «lacu &gt; lago», «lupu &gt; lobo», «vita &gt; vida», «focu &gt; fogo».`,
      ],
    },
    {
      id: "p-palatalizacao", t: "Palatalização",
      def: [
        { src: PMP + ", 11.º ano", txt: `proc. fon. de alteração: sonorização, palatalização, redução vocálica, contração (crase e sinérese), vocalização, metátese, assimilação e dissimilação.` },
        { src: "Gramáticas escolares (termo sem entrada no DT)", txt: `Formação de um som palatal — articulado com a língua junto ao palato — a partir de outro som ou de um grupo de sons. Os resultados típicos em português escrevem-se ch, lh, nh e j.` },
      ],
      note: "O DT não define «palatalização». O Programa do 11.º ano enumera-a entre os processos de alteração. A definição usada aqui é a das gramáticas escolares.",
      exp: `Há palatalização quando um som, ou um grupo de sons, passa a articular-se no palato. Na escrita do português, o resultado é quase sempre ch [ʃ], lh [ʎ], nh [ɲ] ou j [ʒ]. Os grupos latinos mais citados são cl, fl, pl (que dão ch) e li ou ni seguidos de vogal (que dão lh e nh).`,
      examples: [
        { tag: "cl > ch", ex: `<span class="sc">clave</span> &gt; <b>ch</b>ave`, why: `O grupo [kl] dá origem a [ʃ], um som palatal. Não é uma sonorização (não há par surdo/sonoro) nem uma simples queda.` },
        { tag: "li > lh", ex: `<span class="sc">filiu</span> &gt; fi<b>lh</b>o`, why: `O [l] seguido de yod palataliza-se em [ʎ]. «Folha» (<span class="sc">folia</span>) e «mulher» (<span class="sc">mulier</span>) são o mesmo processo.` },
        { tag: "Outro resultado palatal", ex: `<span class="sc">hodie</span> &gt; ho<b>j</b>e`, why: `O grupo consonântico latino dá [ʒ], escrito j, também palatal. «Hoje» é o exemplo para não ficares preso só ao ch e ao lh.` },
        { tag: "Não confundir", ex: `<span class="sc">nocte</span> &gt; noi<b>te</b>`, why: `O [k] não dá um som palatal: transforma-se na semivogal [j] do ditongo «oi». Isso é vocalização.` },
      ],
      tips: [
        `Resultados a procurar na grafia: ch, lh, nh, j. Se o étimo latino tinha cl, fl, pl, li ou ni, desconfia de palatalização.`,
        `Série útil: chave (<span class="sc">clave</span>), chama (<span class="sc">flamma</span>), chão (<span class="sc">planu</span>), filho (<span class="sc">filiu</span>), folha (<span class="sc">folia</span>), mulher (<span class="sc">mulier</span>), hoje (<span class="sc">hodie</span>).`,
        `Palatalização produz uma consoante palatal. Vocalização produz uma semivogal. «Chave» ≠ «noite».`,
      ],
    },
    {
      id: "p-vocalizacao", t: "Vocalização",
      def: [
        { src: PMP + ", 11.º ano", txt: `proc. fon. de alteração: sonorização, palatalização, redução vocálica, contração (crase e sinérese), vocalização, metátese, assimilação e dissimilação.` },
        { src: "Gramáticas escolares (termo sem entrada no DT)", txt: `Transformação de uma consoante em vogal ou em semivogal. No português, o resultado típico é a semivogal [j], escrita i, que forma ditongo com a vogal anterior.` },
      ],
      note: "O DT não define «vocalização». O Programa do 11.º ano enumera-a entre os processos de alteração. A definição usada aqui é a das gramáticas escolares.",
      exp: `Há vocalização quando uma consoante passa a vogal ou, no caso mais frequente do português, a semivogal. A consoante não cai: muda de natureza e fica como [j], escrito «i», a formar ditongo com a vogal que estava antes. Vê-se bem nos grupos ct e g + consoante do latim.`,
      examples: [
        { tag: "ct > it", ex: `<span class="sc">nocte</span> &gt; no<b>i</b>te`, why: `O [k] de «ct» transforma-se na semivogal [j]. Com o [o] anterior forma o ditongo «oi». A consoante vocalizou-se.` },
        { tag: "O mesmo grupo", ex: `<span class="sc">lacte</span> &gt; le<b>i</b>te · <span class="sc">actu</span> &gt; a<b>u</b>to`, why: `Em «leite», ct &gt; it. Em «auto», o [k] passa à semivogal [w], escrita u. Nos dois, uma consoante torna-se semivogal.` },
        { tag: "g + consoante", ex: `<span class="sc">regnu</span> &gt; re<b>i</b>no`, why: `O [g] vocaliza-se em [j]. «Feito» (<span class="sc">factu</span>) repete o modelo de «noite» e de «leite».` },
        { tag: "Não confundir", ex: `<span class="sc">arena</span> &gt; areia`, why: `O ditongo nasce do desdobramento de uma vogal, não de uma consoante. É ditongação.` },
      ],
      tips: [
        `Vocalização: consoante &gt; semivogal. O i de «noite», «leite» e «reino» é a antiga consoante.`,
        `Ditongação também cria um ditongo, mas a partir de uma vogal que se desdobra («areia»). Pergunta: no étimo, nesse lugar, havia consoante ou vogal?`,
        `Série curta: noite, leite, feito, auto, reino.`,
      ],
    },
    {
      id: "p-sinerese", t: "Sinérese",
      def: [
        { src: PMP + ", 11.º ano", txt: `proc. fon. de alteração: sonorização, palatalização, redução vocálica, contração (crase e sinérese), vocalização, metátese, assimilação e dissimilação.` },
        { src: "Gramáticas escolares (termo sem entrada no DT)", txt: `Passagem de duas vogais em hiato a um ditongo, pronunciadas numa só sílaba. O Programa apresenta a sinérese como forma de contração, a par da crase. Na crase, as duas vogais fundem-se numa só vogal; na sinérese, o resultado é um ditongo.` },
      ],
      note: "O DT não define «sinérese». O Programa do 11.º ano lista-a, com a crase, como contração. A definição usada aqui é a das gramáticas escolares.",
      exp: `Há sinérese quando duas vogais que estavam em hiato — em sílabas diferentes — passam a pronunciar-se num ditongo, numa só sílaba. Uma delas torna-se semivogal. O Programa trata-a como contração, ao lado da crase. A diferença está no resultado: crase dá uma vogal; sinérese dá um ditongo.`,
      examples: [
        { tag: "Histórica", ex: `<span class="sc">lege</span> &gt; lee &gt; l<b>ei</b>`, why: `Cai o [g] e ficam duas vogais em sílabas distintas (le-e). Em vez de se fundirem num [e] só, a segunda fecha-se e forma-se o ditongo «ei».` },
        { tag: "Hiato que fecha", ex: `<span class="sc">meum</span> &gt; <b>meu</b>`, why: `O latim tinha duas sílabas (me-um). O português tem um ditongo numa sílaba só. Duas vogais passaram a vogal + semivogal.` },
        { tag: "No verso", ex: `po-e-si-a, lido numa sílaba a menos: <b>poe</b>-sia`, why: `Em métrica, a sinérese é pronunciar como ditongo o que, na dicção lenta, seria hiato. Não há queda de som: há contração silábica.` },
        { tag: "Não confundir", ex: `<span class="sc">pede</span> &gt; pee &gt; p<b>é</b>`, why: `O resultado é uma vogal única, não um ditongo. Duas vogais fundidas numa vogal = crase.` },
      ],
      tips: [
        `Crase: duas vogais &gt; uma vogal (pee &gt; pé; a + a &gt; à). Sinérese: duas vogais &gt; ditongo (lee &gt; lei).`,
        `As duas são «contração» no Programa. Se as opções distinguirem crase e sinérese, olha para o resultado: vogal simples ou ditongo.`,
        `Na leitura de um verso, contar «poesia» com três sílabas em vez de quatro é sinérese. Não é preciso haver evolução desde o latim.`,
      ],
    },
  ],
};
