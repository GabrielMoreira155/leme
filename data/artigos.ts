// Conteúdos da aba Artigos: artigos e entrevistas REAIS, publicados e abertos para qualquer pessoa ler.
// Todos vêm do Portal Drauzio Varella (drauziovarella.uol.com.br), com link para o texto completo.
// O Leme não copia o texto: mostra só um resumo escrito por nós e leva a pessoa até a fonte.
// Links conferidos em 14/12/2026. Se algum sair do ar, troque o item aqui.
//
// `temas` diz para quais perfis o conteúdo é mais útil ('todos' vale para qualquer um).
// As recomendações (lib/recomendar.ts) escolhem SÓ deste catálogo: a IA nunca inventa conteúdo.

export type Artigo = {
  id: string;
  tipo: 'artigo' | 'entrevista';
  titulo: string;
  /** Uma linha, escrita pelo Leme, para a lista. */
  resumo: string;
  /** O que a pessoa vai encontrar no texto, escrito pelo Leme. */
  sobre: string;
  minutos: number;
  temas: string[];
  /** Ligações com "o que quer cuidar". */
  cuidados?: string[];
  fonte: string;
  url: string;
  /** Data de publicação na fonte (AAAA-MM-DD). */
  publicadoEm: string;
};

const VICIOS = ['apostas', 'alcool', 'cigarro', 'pornografia', 'substancias', 'compras', 'jogos', 'celular', 'doce', 'cafe', 'series', 'unha', 'outro', 'personalizado'];
const COMPORTAMENTOS = ['apostas', 'compras', 'jogos', 'celular', 'pornografia', 'series', 'doce', 'unha', 'outro', 'personalizado'];

const DRAUZIO = 'Portal Drauzio Varella';
const URL = 'https://drauziovarella.uol.com.br';

export const RODAPE_ARTIGOS =
  'Conteúdos do Portal Drauzio Varella, gratuitos e abertos. O Leme só resume e indica; o texto completo e os direitos são da fonte. Conteúdo educativo, não substitui acompanhamento profissional.';

export const ARTIGOS: Artigo[] = [
  // ─── Para qualquer vício ─────────────────────────────────────────
  {
    id: 'trocar-dependencia',
    tipo: 'artigo',
    temas: [...VICIOS, 'alimentacao'],
    titulo: 'Por que algumas pessoas trocam uma dependência por outra?',
    resumo: 'Largar um hábito e cair em outro acontece. Entender por que ajuda a evitar.',
    sobre:
      'O texto explica a chamada dependência substitutiva: quando alguém deixa um vício e passa para outro, como trocar o cigarro pela bebida ou as drogas pelas apostas. Um psiquiatra especialista em dependência química conta por que isso acontece e o que ajuda a não repetir o ciclo.',
    minutos: 8,
    fonte: DRAUZIO,
    url: `${URL}/drogas-licitas-e-ilicitas/por-que-algumas-pessoas-trocam-uma-dependencia-por-outra/`,
    publicadoEm: '2024-02-21',
  },
  {
    id: 'ent-dependencia',
    tipo: 'entrevista',
    temas: ['todos'],
    titulo: 'Dependência química',
    resumo: 'Como as drogas mexem com o sistema de recompensa do cérebro, numa conversa longa.',
    sobre:
      'Entrevista do Drauzio Varella sobre como a dependência se instala: as substâncias acionam a área do cérebro ligada ao prazer e, com o tempo, ela passa a se interessar quase só por isso. Ajuda a entender a vontade forte sem tratá-la como falta de caráter.',
    minutos: 20,
    fonte: DRAUZIO,
    url: `${URL}/drogas-licitas-e-ilicitas/dependencia-quimica-entrevista/`,
    publicadoEm: '2011-10-19',
  },
  {
    id: 'ent-compulsivos',
    tipo: 'entrevista',
    temas: COMPORTAMENTOS,
    cuidados: ['dinheiro'],
    titulo: 'Comportamentos compulsivos',
    resumo: 'Compras, internet, jogo: a compulsão não depende de droga para existir.',
    sobre:
      'Entrevista sobre compulsões ligadas a coisas que dão prazer, como comprar, ficar horas no computador ou jogar. Fala de quem estoura o cartão e o cheque especial, e de como reconhecer quando o comportamento saiu do controle.',
    minutos: 17,
    fonte: DRAUZIO,
    url: `${URL}/entrevistas-2/comportamentos-compulsivos-entrevista/`,
    publicadoEm: '2011-12-08',
  },
  {
    id: 'estresse',
    tipo: 'artigo',
    temas: ['todos'],
    cuidados: ['calma', 'corpo'],
    titulo: '7 dicas de especialistas para lidar melhor com o estresse',
    resumo: 'O que o estresse faz no corpo e sete atitudes práticas para aliviar.',
    sobre:
      'Explica a resposta do corpo ao estresse (adrenalina, cortisol, coração acelerado) e por que ela vira problema quando é constante. Depois traz sete dicas de especialistas para o dia a dia. Bom para quem usa o hábito como válvula de escape.',
    minutos: 8,
    fonte: DRAUZIO,
    url: `${URL}/saude-mental/7-dicas-de-especialistas-para-lidar-melhor-com-o-estresse/`,
    publicadoEm: '2026-11-26',
  },

  // ─── Apostas ─────────────────────────────────────────────────────
  {
    id: 'bets-vicio',
    tipo: 'artigo',
    temas: ['apostas'],
    cuidados: ['dinheiro'],
    titulo: 'Bets: quando apostar vira um vício?',
    resumo: 'Jogar para recuperar o que perdeu e esconder valores são sinais de alerta.',
    sobre:
      'Conta a história de um apostador que começou com valores pequenos e foi perdendo o controle, e lista os sinais de dependência em bets e jogos como o Tigrinho. Também fala de onde buscar ajuda.',
    minutos: 12,
    fonte: DRAUZIO,
    url: `${URL}/psiquiatria/bets-quando-apostar-vira-um-vicio/`,
    publicadoEm: '2024-10-04',
  },
  {
    id: 'ludopatia-sus',
    tipo: 'artigo',
    temas: ['apostas'],
    titulo: 'Ludopatia: as ações e opções de tratamento do SUS para o vício em apostas',
    resumo: 'Onde procurar ajuda de graça para o vício em apostas.',
    sobre:
      'Mostra como o SUS passou a atender pessoas com problemas ligados a apostas, quais são as portas de entrada para pedir ajuda e o que o guia de cuidado do governo recomenda.',
    minutos: 5,
    fonte: DRAUZIO,
    url: `${URL}/saude-mental/ludopatia-conheca-as-acoes-e-opcoes-de-tratamento-do-sus-para-lidar-com-o-vicio-em-apostas/`,
    publicadoEm: '2026-04-21',
  },
  {
    id: 'bets-jovens',
    tipo: 'artigo',
    temas: ['apostas'],
    cuidados: ['dinheiro', 'trabalho'],
    titulo: 'Apostas online levam jovens ao endividamento e evasão universitária',
    resumo: 'Dívidas, faculdade trancada e sofrimento: o impacto das bets nos jovens.',
    sobre:
      'Traz dados de uma pesquisa sobre jovens que adiaram ou trancaram a faculdade por causa de dívidas com apostas, e explica por que essa faixa de idade é mais vulnerável.',
    minutos: 5,
    fonte: DRAUZIO,
    url: `${URL}/psiquiatria/apostas-online-levam-jovens-ao-endividamento-e-evasao-universitaria/`,
    publicadoEm: '2026-01-19',
  },

  // ─── Álcool ──────────────────────────────────────────────────────
  {
    id: 'alcool-sinais',
    tipo: 'artigo',
    temas: ['alcool'],
    titulo: 'Como reconhecer os sinais do alcoolismo?',
    resumo: 'Não precisa beber todo dia para ter um problema com o álcool.',
    sobre:
      'Explica que beber para aliviar estresse ou exagerar em episódios específicos também pode ser sinal de problema. Um psiquiatra desfaz a ideia de que só depende quem bebe todos os dias.',
    minutos: 6,
    fonte: DRAUZIO,
    url: `${URL}/drogas-licitas-e-ilicitas/como-reconhecer-os-sinais-do-alcoolismo/`,
    publicadoEm: '2026-03-18',
  },
  {
    id: 'alcool-tratamento',
    tipo: 'artigo',
    temas: ['alcool', 'substancias'],
    titulo: 'Tratamento do alcoolismo vai além da abstinência',
    resumo: 'Reduzir com acompanhamento também é um caminho de recuperação.',
    sobre:
      'Mostra que parar de vez não é o único caminho: reduzir de forma controlada pode ser um avanço. Também alerta que, em casos graves, parar de repente é perigoso e precisa de acompanhamento médico.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/drogas-licitas-e-ilicitas/tratamento-do-alcoolismo-vai-alem-da-abstinencia/`,
    publicadoEm: '2025-11-18',
  },
  {
    id: 'alcool-sono',
    tipo: 'artigo',
    temas: ['alcool', 'sono'],
    cuidados: ['sono'],
    titulo: 'Por que o álcool atrapalha o sono?',
    resumo: 'A bebida ajuda a pegar no sono, mas piora o descanso.',
    sobre:
      'Uma médica do sono explica como o esforço do corpo para metabolizar o álcool bagunça as fases do sono. Desfaz o mito do drinque para dormir melhor.',
    minutos: 5,
    fonte: DRAUZIO,
    url: `${URL}/drogas-licitas-e-ilicitas/por-que-o-alcool-atrapalha-o-sono/`,
    publicadoEm: '2026-12-04',
  },
  {
    id: 'ent-alcool',
    tipo: 'entrevista',
    temas: ['alcool'],
    titulo: 'Tratamento do alcoolismo',
    resumo: 'Beber com moderação é possível, mas é difícil perceber quando passou do ponto.',
    sobre:
      'Entrevista sobre uso abusivo e dependência de álcool, uma droga aceita socialmente e por isso mesmo pouco percebida como risco. Fala de como o tratamento funciona.',
    minutos: 16,
    fonte: DRAUZIO,
    url: `${URL}/drogas-licitas-e-ilicitas/tratamento-do-alcoolismo-entrevista/`,
    publicadoEm: '2011-08-07',
  },

  // ─── Cigarro e vape ──────────────────────────────────────────────
  {
    id: 'vape-armadilha',
    tipo: 'artigo',
    temas: ['cigarro'],
    titulo: 'Cigarro eletrônico: a velha armadilha',
    resumo: 'O vape não ajuda a largar o cigarro e está criando novos dependentes.',
    sobre:
      'Artigo do Drauzio Varella sobre por que o cigarro eletrônico não é ferramenta para parar de fumar e comenta um estudo do Incor com usuários de vape.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/drogas-licitas-e-ilicitas/cigarro-eletronico-a-velha-armadilha/`,
    publicadoEm: '2025-01-13',
  },
  {
    id: 'parar-fumar-peso',
    tipo: 'artigo',
    temas: ['cigarro'],
    cuidados: ['corpo'],
    titulo: 'Por que algumas pessoas ganham peso ao parar de fumar?',
    resumo: 'Ganhar uns quilos pode acontecer. Mesmo assim, parar vale muito a pena.',
    sobre:
      'Explica por que o peso pode subir quando a pessoa larga o cigarro e quais cuidados ajudam a amenizar. O recado dos especialistas é claro: os riscos do cigarro são muito maiores.',
    minutos: 6,
    fonte: DRAUZIO,
    url: `${URL}/drogas-licitas-e-ilicitas/tabagismo/por-que-algumas-pessoas-ganham-peso-ao-parar-de-fumar/`,
    publicadoEm: '2025-03-21',
  },

  // ─── Telas ───────────────────────────────────────────────────────
  {
    id: 'nomofobia',
    tipo: 'artigo',
    temas: ['celular'],
    cuidados: ['foco'],
    titulo: 'Nomofobia: como o medo de ficar sem celular afeta a saúde mental?',
    resumo: 'A angústia de ficar sem bateria ou sem internet tem nome.',
    sobre:
      'Explica o que é nomofobia, de onde veio o termo e como o uso excessivo do celular afeta o corpo e a mente. O texto defende equilíbrio, não abandonar o aparelho.',
    minutos: 7,
    fonte: DRAUZIO,
    url: `${URL}/saude-mental/nomofobia-como-o-medo-de-ficar-sem-celular-afeta-a-saude-mental/`,
    publicadoEm: '2025-03-12',
  },
  {
    id: 'feed',
    tipo: 'artigo',
    temas: ['celular', 'series', 'jogos', 'procrastinacao'],
    cuidados: ['foco', 'lazer'],
    titulo: 'Rolando o feed sem parar? Veja como parar o hábito',
    resumo: 'Por que a gente rola o feed sem perceber e como sair do ciclo.',
    sobre:
      'Coluna da Mariana Varella sobre o tempo que passamos nas redes, o papel da dopamina nesse ciclo e o cansaço que vem de tanta informação. Termina com caminhos práticos para quebrar o hábito.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/coluna-da-mariana-varella/rolando-o-feed-sem-parar-veja-como-parar-o-habito-que-pode-fazer-mal-a-saude/`,
    publicadoEm: '2026-08-20',
  },
  {
    id: 'celular-sono',
    tipo: 'artigo',
    temas: ['celular', 'sono', 'series', 'jogos'],
    cuidados: ['sono'],
    titulo: 'Usar o celular antes de dormir faz mal?',
    resumo: 'O celular na cama atrasa o sono. O texto explica por quê.',
    sobre:
      'Mostra como a luz da tela e as notificações atrapalham o relógio do corpo e por que meia hora rolando a tela na cama faz diferença no sono.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/neurologia/usar-o-celular-antes-de-dormir-faz-mal-saiba-os-impactos-desse-habito-no-sono/`,
    publicadoEm: '2026-07-01',
  },

  // ─── Pornografia ─────────────────────────────────────────────────
  {
    id: 'pornografia',
    tipo: 'artigo',
    temas: ['pornografia'],
    cuidados: ['relacoes'],
    titulo: 'Assistir à pornografia faz mal?',
    resumo: 'O que a ciência sabe sobre o consumo de pornografia e quando ele vira problema.',
    sobre:
      'Mostra o tamanho do consumo de pornografia no Brasil e discute, com especialistas, quando o hábito passa a afetar a saúde e os relacionamentos.',
    minutos: 10,
    fonte: DRAUZIO,
    url: `${URL}/sexualidade/assistir-pornografia-faz-mal/`,
    publicadoEm: '2022-11-16',
  },

  // ─── Substâncias ─────────────────────────────────────────────────
  {
    id: 'maconha',
    tipo: 'artigo',
    temas: ['substancias'],
    titulo: 'A neurobiologia da maconha',
    resumo: 'Maconha é natural, mas não é inofensiva. O que o THC faz no cérebro.',
    sobre:
      'Artigo do Drauzio Varella que explica onde o THC age no cérebro (memória, emoções, motivação) e por que a maconha pode, sim, causar dependência.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/artigo-do-drauzio-varella/a-neurobiologia-da-maconha/`,
    publicadoEm: '2026-09-28',
  },
  {
    id: 'rivotril',
    tipo: 'artigo',
    temas: ['substancias', 'ansiedade', 'sono'],
    titulo: 'Rivotril: quando o remédio para ansiedade passa a ser um risco',
    resumo: 'Calmante sem acompanhamento pode virar dependência.',
    sobre:
      'Explica por que o clonazepam é seguro quando bem indicado, mas arriscado na automedicação e no uso prolongado, e quais outros caminhos tratam a ansiedade.',
    minutos: 6,
    fonte: DRAUZIO,
    url: `${URL}/medicamentos/rivotril-quando-o-medicamento-usado-para-ansiedade-passa-a-ser-um-risco/`,
    publicadoEm: '2026-07-22',
  },

  // ─── Comida ──────────────────────────────────────────────────────
  {
    id: 'comer-compulsivo',
    tipo: 'artigo',
    temas: ['doce', 'alimentacao'],
    cuidados: ['corpo'],
    titulo: 'Reeducação alimentar é a principal forma de tratar o comer compulsivo',
    resumo: 'Quando comer deixa de ser exagero pontual e vira perda de controle.',
    sobre:
      'Diferencia o exagero de fim de semana da compulsão alimentar e explica por que ela precisa de ajuda profissional, com a reeducação alimentar no centro do tratamento.',
    minutos: 5,
    fonte: DRAUZIO,
    url: `${URL}/alimentacao/reeducacao-alimentar-e-a-principal-forma-de-tratar-o-comer-compulsivo/`,
    publicadoEm: '2018-06-19',
  },
  {
    id: 'ent-comer',
    tipo: 'entrevista',
    temas: ['doce', 'alimentacao'],
    titulo: 'Comer compulsivo',
    resumo: 'Por que comer dá tanto prazer e como isso vira compulsão.',
    sobre:
      'Entrevista sobre a relação entre comida e prazer, a oferta enorme de alimentos nos dias de hoje e o que caracteriza a compulsão alimentar.',
    minutos: 17,
    fonte: DRAUZIO,
    url: `${URL}/obesidade/comer-compulsivo-entrevista/`,
    publicadoEm: '2011-10-06',
  },

  // ─── Café, unhas, séries ─────────────────────────────────────────
  {
    id: 'cafe',
    tipo: 'artigo',
    temas: ['cafe', 'sono', 'ansiedade'],
    titulo: 'Café: o que acontece no organismo quando você toma uma xícara?',
    resumo: 'Como a cafeína age no corpo e quando ela começa a atrapalhar.',
    sobre:
      'Conta um pouco da história do café e explica o caminho da cafeína no organismo: o efeito estimulante e o que ela pode causar no sono e na ansiedade.',
    minutos: 6,
    fonte: DRAUZIO,
    url: `${URL}/alimentacao/cafe-o-que-acontece-no-organismo-quando-voce-toma-uma-xicara/`,
    publicadoEm: '2026-12-02',
  },
  {
    id: 'tricotilomania',
    tipo: 'artigo',
    temas: ['unha'],
    titulo: 'Tricotilomania',
    resumo: 'O impulso de arrancar cabelo ou pelos tem nome e tem tratamento.',
    sobre:
      'Explica o ciclo de tensão e alívio de quem arranca fios de cabelo, sobrancelha ou cílios, os sinais do transtorno e as formas de tratamento. (Nota do Leme: quem roe unha ou cutuca a pele costuma reconhecer um ciclo parecido.)',
    minutos: 7,
    fonte: DRAUZIO,
    url: `${URL}/doencas-e-sintomas/tricotilomania/`,
    publicadoEm: '2018-05-24',
  },
  {
    id: 'procrastinacao',
    tipo: 'artigo',
    temas: ['procrastinacao', 'series'],
    cuidados: ['foco', 'trabalho'],
    titulo: 'Quando a procrastinação vira um problema de saúde mental?',
    resumo: 'Adiar é humano. O texto mostra quando passa do ponto.',
    sobre:
      'Explica por que o cérebro prefere o sofá à academia (menor esforço, recompensa rápida) e quando o adiamento constante pode indicar algo mais sério.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/psiquiatria/quando-a-procrastinacao-vira-um-problema-de-saude-mental/`,
    publicadoEm: '2022-12-02',
  },

  // ─── Emoções ─────────────────────────────────────────────────────
  {
    id: 'panico',
    tipo: 'artigo',
    temas: ['ansiedade'],
    cuidados: ['calma'],
    titulo: '8 estratégias para enfrentar crises de pânico',
    resumo: 'Coração disparado, falta de ar, medo de morrer: o que fazer na hora.',
    sobre:
      'Descreve o que acontece no corpo durante uma crise de pânico (a resposta de luta ou fuga disparando sem perigo real) e traz oito estratégias para atravessar a crise e tratar o problema.',
    minutos: 7,
    fonte: DRAUZIO,
    url: `${URL}/saude-mental/8-estrategias-para-enfrentar-crises-de-panico/`,
    publicadoEm: '2026-07-15',
  },
  {
    id: 'ansiedade-tipos',
    tipo: 'artigo',
    temas: ['ansiedade'],
    titulo: 'Transtornos de ansiedade não são todos iguais',
    resumo: 'Fobia, ansiedade generalizada, social e pânico: o que muda em cada um.',
    sobre:
      'Explica os tipos mais comuns de transtorno de ansiedade e o que diferencia cada um, que é o foco do medo. Ajuda a dar nome ao que se sente.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/saude-mental/transtornos-de-ansiedade-nao-sao-todos-iguais-entenda-as-caracteristicas-de-cada-tipo/`,
    publicadoEm: '2026-09-03',
  },
  {
    id: 'insonia',
    tipo: 'artigo',
    temas: ['sono', 'ansiedade'],
    cuidados: ['sono'],
    titulo: 'Por que você tem insônia?',
    resumo: 'Um terço dos adultos no Brasil dorme mal. As causas e o que fazer.',
    sobre:
      'Uma especialista em medicina do sono explica quando a dificuldade para dormir vira insônia crônica, quais são as causas mais comuns e como ela é tratada.',
    minutos: 6,
    fonte: DRAUZIO,
    url: `${URL}/otorrinolaringologia/por-que-voce-tem-insonia/`,
    publicadoEm: '2026-11-16',
  },
  {
    id: 'depressao-tarefas',
    tipo: 'artigo',
    temas: ['tristeza', 'procrastinacao'],
    cuidados: ['casa'],
    titulo: 'Não é preguiça: por que a depressão dificulta tarefas básicas',
    resumo: 'Levantar, tomar banho, comer: quando até o simples pesa.',
    sobre:
      'Explica como a depressão afeta a energia, a concentração e a motivação, tornando difíceis tarefas que antes eram automáticas. Um texto para tirar a culpa e entender o momento.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/saude-mental/nao-e-preguica-entenda-por-que-a-depressao-dificulta-tarefas-basicas/`,
    publicadoEm: '2026-10-06',
  },
  {
    id: 'impostor',
    tipo: 'artigo',
    temas: ['autoestima'],
    cuidados: ['autoestima', 'trabalho'],
    titulo: 'Síndrome do impostor: quem pode desenvolver, sintomas e tratamento',
    resumo: 'Quando você acha que não merece o que conquistou.',
    sobre:
      'Explica a sensação de ser uma fraude mesmo com bons resultados, quem é mais afetado, os sinais e como o tratamento ajuda a lidar com a cobrança e a insegurança constantes.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/psiquiatria/sindrome-do-impostor-quem-pode-desenvolver-sintomas-e-tratamento/`,
    publicadoEm: '2022-10-18',
  },
  {
    id: 'solidao-magoa',
    tipo: 'artigo',
    temas: ['solidao', 'tristeza'],
    cuidados: ['amizades', 'relacoes'],
    titulo: 'Solidão e mágoa',
    resumo: 'A solidão virou questão de saúde no mundo todo.',
    sobre:
      'Artigo do Drauzio Varella sobre a solidão e o isolamento social, que a Organização Mundial da Saúde passou a tratar como problema de saúde, e os efeitos disso no bem-estar.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/artigo-do-drauzio-varella/solidao-e-magoa/`,
    publicadoEm: '2026-08-03',
  },
  {
    id: 'eu-sozinho',
    tipo: 'artigo',
    temas: ['solidao', 'autoestima'],
    titulo: 'O eu sozinho',
    resumo: 'Por que é tão difícil ficar bem na própria companhia.',
    sobre:
      'Crônica do Drauzio Varella sobre estar consigo mesmo, partindo de versos de Manoel de Barros e das viagens pelo rio Negro. Uma leitura mais reflexiva, para dias quietos.',
    minutos: 4,
    fonte: DRAUZIO,
    url: `${URL}/artigo-do-drauzio-varella/o-eu-sozinho/`,
    publicadoEm: '2026-11-23',
  },
];
