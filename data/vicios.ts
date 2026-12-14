import type { IdTema } from './temas';

/*
 * CATÁLOGO DE VÍCIOS E HÁBITOS COMPULSIVOS
 * ------------------------------------------------------------------
 * Base usada para reconhecer o que a pessoa escreve no "Outro" da ficha, inclusive vícios menos
 * conhecidos. Cada item tem um nome (mostrado para a pessoa: "Parece que é sobre {nome}") e o tema do
 * app que cuida dele. Itens sem tema são reconhecidos pelo nome e seguem para o tema personalizado
 * (3 perguntas), já com "diminuir" marcado.
 *
 * Regras dos termos (as mesmas de data/sinonimos.ts):
 *  - escreva já normalizado: minúsculas, sem acento, sem pontuação;
 *  - termo terminado em * vale como começo de palavra ("cassino*" pega cassinos);
 *  - termo começando com ~ é genérico e pesa menos (só decide quando nada mais específico aparece).
 *
 * A pontuação soma o peso de todos os termos que aparecem no texto. Termos longos e específicos
 * pesam mais. Por isso, frases como "cheirar lolo" vencem um termo solto como "cheirar".
 *
 * Fora daqui: frases de risco (data/risco.ts) são checadas antes de tudo e vão para o Apoio.
 * PROVISÓRIO: a lista deve ser revisada pelo psicólogo responsável.
 */

export type Vicio = {
  /** Como o app chama esse vício na conversa com a pessoa. */
  nome: string;
  /** Tema do app que cuida disso. Sem tema: segue para o tema personalizado. */
  tema?: IdTema;
  termos: string[];
};

export const VICIOS: Vicio[] = [
  // ─── Apostas e jogos de azar ─────────────────────────────────────
  {
    nome: 'apostas esportivas',
    tema: 'apostas',
    termos: [
      'aposta esportiva', 'apostas esportivas', 'apostar em futebol', 'apostar no jogo', 'bet', 'bets', 'betano',
      'bet365', 'superbet', 'estrela bet', 'esporte da sorte', 'esportes da sorte', 'pixbet', 'sportingbet', 'betfair',
      'novibet', 'kto', 'betnacional', 'casa de aposta*', 'palpite*', '~multipla*', '~odd*',
    ],
  },
  {
    nome: 'cassino online e tigrinho',
    tema: 'apostas',
    termos: [
      'tigrinho', 'fortune tiger', 'fortune ox', 'fortune rabbit', 'fortune mouse', 'jogo do tigre', 'cassino*',
      'casino*', 'slot*', 'roleta*', 'blackjack', 'aviator', 'aviaozinho', 'mines', 'spaceman', 'crash game',
      'blaze', 'jogo do aviao', 'jogo da bombinha',
    ],
  },
  { nome: 'pôquer', tema: 'apostas', termos: ['poker', 'poquer', 'texas holdem'] },
  {
    nome: 'loteria e raspadinha',
    tema: 'apostas',
    termos: [
      'loteria*', 'mega sena', 'megasena', 'mega da virada', 'lotofacil', 'quina', 'timemania', 'raspadinha*',
      'tele sena', 'telesena', 'rifa*', 'bolao',
    ],
  },
  {
    nome: 'jogos de azar',
    tema: 'apostas',
    termos: [
      'jogo de azar', 'jogos de azar', 'jogo do bicho', 'bingo', 'caca niquel', 'caca niqueis', 'maquininha*',
      'valendo dinheiro', 'truco valendo', 'sinuca valendo', 'carteado', 'corrida de cavalo', 'turfe', 'apost*',
    ],
  },
  {
    nome: 'day trade e especulação',
    tema: 'apostas',
    termos: [
      'day trade', 'daytrade', 'trade', 'trader', 'trading', 'opcoes binarias', 'opcao binaria', 'forex',
      'cripto*', 'bitcoin', 'memecoin*', 'alavancagem', 'mini indice', 'mini dolar', '~futuros',
    ],
  },

  // ─── Álcool ──────────────────────────────────────────────────────
  { nome: 'cerveja', tema: 'alcool', termos: ['cerveja*', 'breja', 'chopp', 'chope', 'latinha*', 'litrao'] },
  { nome: 'vinho', tema: 'alcool', termos: ['vinho*', 'espumante'] },
  {
    nome: 'destilados',
    tema: 'alcool',
    termos: [
      'cachaca', 'pinga', 'vodka', 'whisky', 'uisque', 'gin', 'tequila', 'rum', 'conhaque', 'catuaba', 'corote',
      'licor*', 'destilado*', '~dose*', 'caipirinha*', 'drink*', 'cuba libre',
    ],
  },
  {
    nome: 'álcool',
    tema: 'alcool',
    termos: [
      'alcool', 'alcoolismo', 'alcoolatra', 'bebida alcoolica', 'beber', 'bebo', 'bebendo', 'bebedeira', 'porre*',
      'encher a cara', 'ressaca*', 'birita', 'beber demais', 'beber sozinho', 'beber todo dia', '~bebida*',
    ],
  },

  // ─── Tabaco e nicotina ───────────────────────────────────────────
  { nome: 'cigarro', tema: 'cigarro', termos: ['cigarro', 'cigarros', 'fumar', 'fumo', 'fumando', 'tabaco', 'tabagismo', 'maco*', 'bituca*'] },
  {
    nome: 'vape e pod',
    tema: 'cigarro',
    termos: ['vape*', 'vaper', 'pod', 'pods', 'cigarro eletronico', 'juul', 'ignite', 'elfbar', 'elf bar', 'puff*', 'essencia de vape'],
  },
  { nome: 'narguilé', tema: 'cigarro', termos: ['narguile', 'arguile', 'nargui', 'hookah', 'rosh', 'essencia de narguile'] },
  { nome: 'charuto e cachimbo', tema: 'cigarro', termos: ['charuto*', 'cachimbo', 'palheiro', 'paiero', 'cigarrilha*', 'cigarro de palha'] },
  {
    nome: 'nicotina',
    tema: 'cigarro',
    termos: ['nicotina', 'snus', 'rape', 'fumo de mascar', 'chiclete de nicotina', 'adesivo de nicotina', 'sache de nicotina'],
  },

  // ─── Outras substâncias ──────────────────────────────────────────
  {
    nome: 'maconha',
    tema: 'substancias',
    termos: [
      'maconha', 'baseado', 'beck', 'beque', 'skunk', 'haxixe', 'cannabis', 'marijuana', 'fumar um', 'bolado',
      'prensado', 'dab', 'thc', 'seda', 'bong', '~erva', 'fumar maconha',
    ],
  },
  { nome: 'cocaína', tema: 'substancias', termos: ['cocaina', 'pade', 'carreira de po', 'cheirar po', '~cheirar', '~coca', '~po'] },
  { nome: 'crack', tema: 'substancias', termos: ['crack', 'oxi', 'fumar pedra', '~pedra'] },
  { nome: 'ecstasy e MDMA', tema: 'substancias', termos: ['ecstasy', 'extasy', 'mdma', 'molly', 'bala de festa', 'balinha de festa'] },
  {
    nome: 'alucinógenos',
    tema: 'substancias',
    termos: ['lsd', '~acido', 'doce de festa', 'cogumelo*', 'psilocibina', 'ayahuasca', 'dmt', 'mescalina', 'peiote', 'alucinogeno*'],
  },
  { nome: 'ketamina', tema: 'substancias', termos: ['ketamina', 'keta', 'special k'] },
  {
    nome: 'inalantes',
    tema: 'substancias',
    termos: [
      'lanca perfume', '~lanca', 'lolo', 'cheirar lolo', 'cheirinho da lolo', 'cheirinho', 'solvente*', 'cola de sapateiro',
      'thinner', 'cheirar gasolina', 'poppers', 'inalante*', 'gas do riso', 'balao de gas', 'oxido nitroso',
    ],
  },
  {
    nome: 'opioides',
    tema: 'substancias',
    termos: ['heroina', 'morfina', 'tramadol', 'codeina', 'oxicodona', 'fentanil', 'opioide*', 'opiaceo*', 'tylex', 'metadona'],
  },
  {
    nome: 'calmantes e remédios para dormir',
    tema: 'substancias',
    termos: [
      'rivotril', 'clonazepam', 'alprazolam', 'frontal', 'diazepam', 'lorazepam', 'bromazepam', 'lexotan', 'zolpidem',
      'stilnox', 'calmante*', 'remedio para dormir', 'remedio pra dormir', 'tarja preta', 'remedio controlado',
      'benzodiazepinico*', 'tomar remedio demais', 'automedicacao',
    ],
  },
  {
    nome: 'estimulantes',
    tema: 'substancias',
    termos: [
      'ritalina', 'venvanse', 'venvance', 'metilfenidato', 'anfetamina*', 'rebite', 'bolinha', 'metanfetamina',
      '~cristal', '~speed', 'modafinil', 'estimulante*',
    ],
  },
  {
    nome: 'anabolizantes',
    tema: 'substancias',
    termos: [
      'anabolizante*', 'esteroide*', 'durateston', 'deca durabolin', 'oxandrolona', 'trembolona', 'stanozolol',
      'winstrol', 'ciclo de bomba', 'tomar bomba', '~bomba', '~testosterona',
    ],
  },
  { nome: 'xarope e lean', tema: 'substancias', termos: ['xarope*', 'lean', 'purple drank', 'codeina com refri'] },
  { nome: 'GHB', tema: 'substancias', termos: ['ghb', 'gbl', 'boa noite cinderela'] },
  { nome: 'kratom', tema: 'substancias', termos: ['kratom', 'kava'] },
  { nome: 'drogas', tema: 'substancias', termos: ['droga', 'drogas', 'entorpecente*', 'usar droga', 'usar drogas', 'dependencia quimica'] },

  // ─── Comida ──────────────────────────────────────────────────────
  {
    nome: 'doce e açúcar',
    tema: 'doce',
    termos: [
      'doce', 'doces', 'acucar', 'chocolate*', 'brigadeiro*', 'bolo*', 'sorvete*', 'biscoito*', 'bolacha*',
      'nutella', 'acai', 'sobremesa*', '~bala', '~balas', 'chiclete*', 'pao doce', 'carboidrato*',
    ],
  },
  { nome: 'refrigerante', tema: 'doce', termos: ['refrigerante*', 'refri', 'coca cola', 'cocacola', 'coca zero', 'guarana', 'fanta', 'pepsi'] },
  {
    nome: 'fast food e delivery',
    tema: 'doce',
    termos: [
      'fast food', 'delivery', 'ifood', 'hamburguer*', 'pizza*', 'lanche*', 'mcdonalds', 'mc donalds', 'burger king',
      'salgadinho*', 'fritura*', 'besteira*', 'comer de madrugada', 'beliscar', 'comer por ansiedade', 'comer por impulso',
    ],
  },
  {
    nome: 'compulsão alimentar',
    tema: 'alimentacao',
    termos: [
      'compulsao alimentar', 'comer compulsivo*', 'como compulsivamente', 'comer compulsivamente', 'comer escondido',
      'nao consigo parar de comer', 'como demais', 'binge', 'episodio de compulsao', 'comer ate passar mal',
    ],
  },
  {
    nome: 'restrição e purgação',
    tema: 'alimentacao',
    termos: [
      'bulimia', 'anorexia', 'vomitar depois de comer', 'provocar vomito', 'ficar sem comer', 'jejum demais',
      'contar calorias', 'obsessao com dieta', 'ortorexia', 'medo de engordar', 'laxante*', 'diuretico*', 'purgar',
    ],
  },
  {
    nome: 'remédio para emagrecer',
    tema: 'alimentacao',
    termos: ['remedio para emagrecer', 'remedio pra emagrecer', 'sibutramina', 'anfepramona', 'inibidor de apetite', 'ozempic', 'caneta para emagrecer'],
  },
  { nome: 'comer coisas que não são comida', tema: 'alimentacao', termos: ['comer gelo', 'comer terra', 'comer papel', 'comer giz', 'picamalacia', 'pica malacia'] },

  // ─── Telas e internet ────────────────────────────────────────────
  {
    nome: 'redes sociais',
    tema: 'celular',
    termos: [
      'instagram', 'insta', 'tiktok', 'tik tok', 'kwai', 'twitter', 'facebook', 'threads', 'reels', 'stories',
      'rede social', 'redes sociais', 'scroll*', 'rolar o feed', 'rolar a tela', 'curtida*', 'likes', 'seguidores', '~feed',
    ],
  },
  { nome: 'vídeos curtos', tema: 'celular', termos: ['youtube', 'shorts', 'videos curtos', 'video curto', 'videozinho*'] },
  {
    nome: 'celular',
    tema: 'celular',
    termos: [
      'celular', 'smartphone', 'iphone', 'nomofobia', 'checar o celular', 'olhar o celular', 'pegar o celular',
      'notificaca*', '~telefone', '~tela*',
    ],
  },
  { nome: 'mensagens', tema: 'celular', termos: ['whatsapp', 'zap', 'telegram', 'discord', 'responder mensagem', '~mensage*'] },
  { nome: 'internet', tema: 'celular', termos: ['internet', 'reddit', 'pinterest', 'navegar na internet', 'ficar online', '~forum*'] },
  { nome: 'notícias', tema: 'celular', termos: ['noticia*', 'doomscrolling', 'doom scrolling', 'ler noticia*', 'acompanhar politica'] },
  {
    nome: 'apps de relacionamento',
    tema: 'celular',
    termos: ['tinder', 'bumble', 'happn', 'grindr', 'badoo', 'app de namoro', 'aplicativo de namoro', 'apps de namoro', 'dar match'],
  },
  { nome: 'olhar o perfil do ex', tema: 'celular', termos: ['stalkear*', 'olhar o perfil do ex', 'ver o perfil do ex', 'fuçar o perfil', 'fucar o perfil'] },

  // ─── Sexualidade ─────────────────────────────────────────────────
  {
    nome: 'pornografia',
    tema: 'pornografia',
    termos: [
      'porno', 'pornografia', 'xvideos', 'pornhub', 'site adulto', 'video adulto', 'conteudo adulto', 'conteudo 18',
      'onlyfans', 'privacy', 'putaria', 'hentai', 'nudes', 'conteudo erotico',
    ],
  },
  { nome: 'masturbação compulsiva', tema: 'pornografia', termos: ['masturbacao', 'masturbar', 'me masturbar', 'punheta', 'siririca', 'bater uma'] },
  { nome: 'sexo virtual', tema: 'pornografia', termos: ['camgirl', 'cam girl', 'chat erotico', 'sexo virtual', 'videochamada erotica'] },
  {
    nome: 'compulsão por sexo',
    termos: [
      'sexo compulsivo', 'compulsao sexual', 'vicio em sexo', 'viciado em sexo', 'viciada em sexo', 'hipersexualidade',
      'garota de programa', 'garoto de programa', 'acompanhante*', 'prostituicao', 'sexo casual demais',
    ],
  },

  // ─── Jogos ───────────────────────────────────────────────────────
  {
    nome: 'videogame',
    tema: 'jogos',
    termos: ['videogame', 'video game', 'playstation', 'ps4', 'ps5', 'xbox', 'nintendo', 'steam', 'pc gamer', 'gamer', '~console', '~switch', '~game*', '~jogar', '~jogando'],
  },
  {
    nome: 'jogos online',
    tema: 'jogos',
    termos: [
      'free fire', 'fortnite', 'minecraft', 'roblox', 'valorant', 'league of legends', 'lol', 'counter strike', 'cs2',
      'gta', 'fifa', 'ea fc', 'clash royale', 'clash of clans', 'pubg', 'call of duty', 'warzone', 'dota', 'genshin',
      'brawl stars', 'candy crush', 'jogo de celular', 'jogos de celular', 'joguinho*', 'mmorpg', 'rpg online', 'world of warcraft',
    ],
  },
  { nome: 'loot box e gacha', tema: 'jogos', termos: ['loot box', 'lootbox', 'gacha', 'comprar skin', 'skins', 'caixinha de jogo', 'passe de batalha', 'diamantes no free fire', 'robux'] },

  // ─── Compras e dinheiro ──────────────────────────────────────────
  {
    nome: 'compras por impulso',
    tema: 'compras',
    termos: [
      'comprar por impulso', 'compra por impulso', 'compras online', 'compras', 'shopee', 'shein', 'mercado livre',
      'aliexpress', 'temu', 'amazon', 'magalu', 'carrinho', 'consumismo', 'oniomania', 'skincare', 'maquiagem*',
      '~compr*', '~roupa*', '~sapato*', '~tenis', '~shopping', '~promoca*',
    ],
  },
  {
    nome: 'gastar demais',
    tema: 'compras',
    termos: [
      'cartao de credito', 'parcelar', 'parcelamento', 'divida*', 'emprestimo*', 'cheque especial', 'gastar demais',
      'gasto demais', 'gastar dinheiro', 'estourar o cartao', 'nome sujo', '~gastar', '~gastando', '~gasto*', '~cartao',
    ],
  },
  { nome: 'leilões', tema: 'compras', termos: ['leilao', 'leiloes', 'arremate*'] },
  { nome: 'acumulação', termos: ['acumular coisas', 'acumulador', 'acumuladora', 'acumulacao', 'nao consigo jogar nada fora', 'guardar tudo', 'colecionar demais'] },

  // ─── Comportamentos repetitivos ──────────────────────────────────
  { nome: 'roer unhas', tema: 'unha', termos: ['roer unha*', 'roer as unhas', 'roo unha*', 'roo as unhas', 'roendo unha*', 'onicofagia', '~unha*'] },
  {
    nome: 'cutucar a pele',
    tema: 'unha',
    termos: [
      'cutucar*', 'espremer espinha*', 'mexer na pele', 'arrancar pele', 'arrancar a pele', 'pele do dedo', 'cuticula*',
      'dermatilomania', 'skin picking', 'machucar a pele sem querer', '~espinha*', '~pele',
    ],
  },
  {
    nome: 'arrancar cabelo',
    tema: 'unha',
    termos: ['arrancar cabelo', 'arrancar o cabelo', 'puxar cabelo', 'puxar o cabelo', 'tricotilomania', 'arrancar pelo*', 'arrancar sobrancelha', 'arrancar cilio*'],
  },
  { nome: 'morder boca e bochecha', tema: 'unha', termos: ['morder a boca', 'morder o labio', 'morder labio', 'morder bochecha', 'morder a bochecha', 'morder caneta', 'morder a caneta'] },
  { nome: 'estalar os dedos', tema: 'unha', termos: ['estalar dedo*', 'estalar os dedos', 'estalar o pescoco', 'estalar as costas'] },

  // ─── Cafeína ─────────────────────────────────────────────────────
  { nome: 'café', tema: 'cafe', termos: ['cafe', 'cafezinho', 'cafeina', 'expresso', 'capuccino', 'cappuccino', 'cafe preto'] },
  { nome: 'energético', tema: 'cafe', termos: ['energetico*', 'red bull', 'redbull', 'monster', 'tnt', 'baly', 'pre treino', 'pretreino'] },
  { nome: 'chimarrão e mate', tema: 'cafe', termos: ['chimarrao', 'terere', 'erva mate', '~mate'] },

  // ─── Séries e vídeos ─────────────────────────────────────────────
  {
    nome: 'séries e streaming',
    tema: 'series',
    termos: [
      'serie*', 'netflix', 'maratona*', 'maratonar', 'streaming', 'prime video', 'disney plus', 'hbo', 'globoplay',
      'episodio*', '~filme*', '~tv',
    ],
  },
  { nome: 'anime, dorama e novela', tema: 'series', termos: ['anime*', 'dorama*', 'kdrama', 'k drama', 'novela*', 'manga*', 'manhwa*', 'webtoon*'] },
  { nome: 'lives e streamers', tema: 'series', termos: ['twitch', 'streamer*', 'assistir live*', 'lives', '~kick'] },
  { nome: 'fanfics', tema: 'series', termos: ['fanfic*', 'wattpad', 'ler fanfic*'] },

  // ─── Sono ────────────────────────────────────────────────────────
  {
    nome: 'sono bagunçado',
    tema: 'sono',
    termos: ['dormir tarde', 'insonia', 'acordar tarde', 'nao durmo', 'dormir mal', 'virar a noite', 'madrugada acordado', 'trocar o dia pela noite', '~sono'],
  },
  { nome: 'dormir demais', tema: 'sono', termos: ['dormir demais', 'durmo demais', 'hipersonia', 'cochilar demais', 'soneca*'] },

  // ─── Tempo e trabalho ────────────────────────────────────────────
  {
    nome: 'procrastinação',
    tema: 'procrastinacao',
    termos: [
      'procrastin*', 'adiar', 'adiando', 'enrolar', 'enrolando', 'deixar pra depois', 'deixar para depois',
      'empurrar com a barriga', 'nao consigo comecar', 'nao fazer as coisas', '~preguica',
    ],
  },
  {
    nome: 'excesso de trabalho',
    termos: [
      'trabalhar demais', 'trabalho demais', 'workaholic', 'viciado em trabalho', 'viciada em trabalho', 'vicio em trabalho',
      'nao consigo desligar do trabalho', 'levar trabalho pra casa', 'trabalhar no fim de semana', 'hora extra demais',
    ],
  },
  {
    nome: 'exercício em excesso',
    termos: ['treinar demais', 'academia demais', 'vigorexia', 'exercicio compulsivo', 'obsessao por academia', 'nao consigo ficar sem treinar'],
  },
  { nome: 'adrenalina e risco', termos: ['adrenalina', '~racha', 'correr de carro', 'correr de moto', 'dirigir rapido', 'velocidade demais', 'esporte radical', 'esportes radicais'] },

  // ─── Emoções e relações ──────────────────────────────────────────
  {
    nome: 'dependência emocional',
    tema: 'autoestima',
    termos: [
      'dependencia emocional', 'dependente emocional', 'nao consigo ficar sem ele', 'nao consigo ficar sem ela',
      'relacionamento toxico', 'voltar com o ex', 'apego ao ex', 'carencia afetiva', 'medo de ficar sozinho', 'medo de ficar sozinha',
    ],
  },
  {
    nome: 'aparência e procedimentos estéticos',
    tema: 'autoestima',
    termos: [
      'cirurgia plastica', 'plastica*', 'procedimento estetico*', 'harmonizacao', 'botox', 'preenchimento', 'bronzeamento*',
      'tanorexia', 'selfie*', 'filtro de foto', 'dismorfia', 'olhar no espelho',
    ],
  },
  { nome: 'ciúme', termos: ['ciume*', 'ciumento', 'ciumenta', 'possessivo', 'possessiva', 'controlar o celular', 'mexer no celular dele', 'mexer no celular dela'] },
  { nome: 'mentir', termos: ['mentir', 'minto', 'mentira*', 'mitomania', 'inventar historia*'] },
  { nome: 'pegar o que não é seu', termos: ['cleptomania', 'roubar', 'furtar', 'pegar coisas de loja'] },
  {
    nome: 'manias e checagens',
    tema: 'ansiedade',
    termos: [
      'toc', 'checar se trancou', 'conferir a porta', 'lavar as maos', 'mania de limpeza', 'organizar demais', 'ruminacao',
      'ruminar', 'pensamento obsessivo', 'pensamentos obsessivos', 'hipocondria', 'pesquisar sintoma*', 'ansiedade social', 'timidez',
    ],
  },
  { nome: 'tatuagens', termos: ['tatuagem*', 'tatuar', 'tattoo*', 'piercing*'] },
];
