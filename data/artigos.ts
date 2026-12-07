// Conteúdos da aba Artigos: artigos curtos e entrevistas, todos gratuitos.
// Textos provisórios, a revisar pelo psicólogo responsável.
// `temas` diz para quais perfis o conteúdo é mais útil ('todos' vale para qualquer um).
// As recomendações (lib/recomendar.ts) escolhem SÓ deste catálogo: a IA nunca inventa conteúdo.
//
// ENTREVISTAS: são ilustrativas. Os entrevistados são os psicólogos fictícios do protótipo
// (data/psicologos.ts) e o texto é de exemplo. Na versão real, viram entrevistas de verdade,
// gravadas e revisadas, com autorização de quem fala.

export type Artigo = {
  id: string;
  tipo: 'artigo' | 'entrevista';
  titulo: string;
  resumo: string;
  minutos: number;
  temas: string[];
  /** Ligações com "o que quer cuidar". */
  cuidados?: string[];
  /** Entrevistas: quem fala. */
  entrevistado?: string;
  paragrafos: string[];
};

const VICIOS = ['apostas', 'alcool', 'cigarro', 'pornografia', 'substancias', 'compras', 'jogos', 'celular', 'doce', 'cafe', 'series', 'unha', 'outro', 'personalizado'];

export const RODAPE_ARTIGOS =
  'Conteúdo educativo, não substitui acompanhamento profissional. Revisado por [psicólogo responsável · CRP a definir].';

export const ARTIGOS: Artigo[] = [
  {
    id: 'fissura',
    tipo: 'artigo',
    temas: VICIOS,
    titulo: 'O que é a fissura e por que ela passa',
    resumo: 'A vontade forte parece que vai durar para sempre. Ela não dura.',
    minutos: 3,
    paragrafos: [
      'Fissura é aquela vontade intensa que aparece de repente e parece ocupar a cabeça inteira. Ela é uma reação do corpo e do cérebro a um costume antigo, e não um sinal de fraqueza.',
      'A boa notícia é que a fissura se comporta como uma onda. Ela sobe, chega num pico e desce. Na maioria das vezes, o pico passa em poucos minutos, mesmo quando parece que não vai passar.',
      'O que ajuda é atravessar o pico sem brigar com ele. Respirar devagar, mudar de lugar, beber água ou falar com alguém dá tempo para a onda baixar.',
      'Cada vez que você atravessa uma onda, o cérebro aprende que dá para sentir a vontade sem obedecer a ela. Com o tempo, as ondas tendem a ficar menores e mais espaçadas.',
    ],
  },
  {
    id: 'gatilhos',
    tipo: 'artigo',
    temas: [...VICIOS, 'raiva', 'ansiedade'],
    titulo: 'Gatilhos: como descobrir os seus',
    resumo: 'Lugares, horários e sentimentos que puxam o hábito. Dá para mapear.',
    minutos: 4,
    paragrafos: [
      'Gatilho é tudo aquilo que costuma vir antes do hábito: um horário, um lugar, uma pessoa, um sentimento. Tédio à noite, estresse depois do trabalho e celular na cama são exemplos comuns.',
      'Para descobrir os seus, observe sem julgar. Quando a vontade aparecer, anote rapidinho onde você estava, o que estava sentindo e o que tinha acabado de acontecer.',
      'Depois de alguns dias, os padrões aparecem. É como desenhar um mapa das áreas de mar agitado.',
      'Com o mapa em mãos, dá para planejar: evitar algumas rotas, preparar uma alternativa para outras e chegar mais preparado nas horas difíceis.',
    ],
  },
  {
    id: 'tropecar',
    tipo: 'artigo',
    temas: ['todos'],
    titulo: 'Tropeçar não apaga o que você construiu',
    resumo: 'Uma onda forte não desfaz as milhas que você já navegou.',
    minutos: 3,
    paragrafos: [
      'Quase toda mudança de hábito tem idas e vindas. Um tropeço não significa voltar para o começo. Tudo o que você aprendeu continua com você.',
      'O pensamento de "já que errei, tanto faz" é uma armadilha comum. Ele transforma uma onda num temporal. O caminho mais leve é olhar para o que aconteceu com curiosidade.',
      'Pergunte: o que veio antes? O que eu estava sentindo? O que posso fazer diferente da próxima vez? Essas respostas ajustam a rota.',
      'No Leme, os seus dias cuidados e o seu nível não somem quando você tropeça. A gente só ajusta a meta para ela caber na semana que você está vivendo.',
    ],
  },
  {
    id: 'contar',
    tipo: 'artigo',
    temas: ['todos'],
    cuidados: ['relacoes', 'familia', 'amizades'],
    titulo: 'Como contar para alguém de confiança',
    resumo: 'Ter uma pessoa por perto faz a viagem ficar mais leve.',
    minutos: 4,
    paragrafos: [
      'Contar para alguém pode dar medo, mas costuma aliviar. Você não precisa contar tudo de uma vez nem para todo mundo.',
      'Escolha uma pessoa que costuma ouvir sem julgar. Pode ser um amigo, alguém da família ou um profissional.',
      'Comece simples: "Estou cuidando de um hábito que tem pesado para mim. Queria que você soubesse." Depois diga como ela pode ajudar, por exemplo mandando uma mensagem à noite.',
      'Se a conversa não sair como você esperava, tudo bem. Isso diz mais sobre o momento da outra pessoa do que sobre você. Dá para tentar com outra pessoa.',
    ],
  },
  {
    id: 'sono-humor',
    tipo: 'artigo',
    temas: ['sono', 'ansiedade', 'tristeza', 'celular', 'series', 'jogos', 'cafe'],
    cuidados: ['sono', 'corpo'],
    titulo: 'Sono, humor e vontade: tudo conectado',
    resumo: 'Noites mal dormidas deixam as ondas mais fortes no dia seguinte.',
    minutos: 3,
    paragrafos: [
      'Quando a gente dorme pouco, o cérebro fica com menos freio e mais busca por recompensa rápida. Por isso a vontade costuma bater mais forte no dia seguinte a uma noite ruim.',
      'Cuidar do sono é uma das formas mais simples de deixar o mar mais calmo. Horário parecido para deitar, luz baixa à noite e celular longe da cama já ajudam.',
      'Se o sono estiver muito difícil por muitas semanas, vale conversar com um profissional de saúde.',
    ],
  },
  {
    id: 'apostas-recuperar',
    tipo: 'artigo',
    titulo: 'A vontade de recuperar o que perdeu engana',
    resumo: 'Por que a próxima aposta parece a solução, e não é.',
    minutos: 3,
    temas: ['apostas'],
    cuidados: ['dinheiro'],
    paragrafos: [
      'Depois de perder, é comum vir a ideia de que só mais uma aposta resolve. Essa sensação tem nome: perseguir a perda. Ela é uma das armadilhas mais fortes das apostas.',
      'O cérebro lembra mais das vitórias do que das derrotas, e os aplicativos são feitos para reforçar isso, com quase acertos e bônus. Por isso a próxima aposta parece sempre mais perto de dar certo do que de fato está.',
      'O que ajuda é tirar a decisão do momento quente: limite de depósito, autoexclusão nos sites e deixar o dinheiro longe do celular. Decidir com calma, antes, protege você na hora da onda.',
      'Se as dívidas estiverem pesando, conversar com alguém de confiança e com um profissional faz diferença. Você não precisa resolver tudo só nem tudo de uma vez.',
    ],
  },
  {
    id: 'alcool-reduzir',
    tipo: 'artigo',
    titulo: 'Reduzir o álcool com segurança',
    resumo: 'Diminuir aos poucos, com apoio, costuma ser o caminho mais seguro.',
    minutos: 3,
    temas: ['alcool', 'substancias'],
    cuidados: ['corpo', 'sono'],
    paragrafos: [
      'Para quem bebe muito e com frequência, parar de uma vez pode trazer sintomas fortes no corpo, como tremor, suor e agitação. Por isso, o mais seguro é reduzir aos poucos e com acompanhamento de um profissional de saúde.',
      'Comece pelo que é mais fácil de mudar: alternar cada bebida com água, combinar um limite antes de sair, ter dias sem beber na semana.',
      'Anote como você dorme e acorda nos dias com e sem álcool. Ver a diferença no papel ajuda a manter a decisão quando a vontade aparece.',
      'Se você sentir mal-estar forte ao diminuir, procure um serviço de saúde. Pedir ajuda faz parte do cuidado.',
    ],
  },
  {
    id: 'telas-atencao',
    tipo: 'artigo',
    titulo: 'Como as telas disputam a sua atenção',
    resumo: 'Rolagem infinita e próximo episódio automático não são por acaso.',
    minutos: 3,
    temas: ['celular', 'jogos', 'series', 'pornografia', 'procrastinacao'],
    cuidados: ['foco', 'sono', 'lazer'],
    paragrafos: [
      'Aplicativos e plataformas são desenhados para prender: a rolagem nunca acaba, o próximo vídeo começa sozinho e as notificações chamam você de volta. Não é falta de força de vontade, é um jogo desigual.',
      'Por isso, mudar o ambiente funciona melhor do que só tentar resistir. Tirar notificações, deixar o celular em outro cômodo e desligar o próximo episódio automático diminuem as ondas antes que elas cheguem.',
      'Vale também combinar consigo quando usar, e não só quanto. Um horário de início e de fim dá um porto para a atenção voltar.',
    ],
  },
  {
    id: 'ansiedade-corpo',
    tipo: 'artigo',
    titulo: 'O que a ansiedade faz no corpo, e como acalmar',
    resumo: 'Coração acelerado, aperto no peito, cabeça a mil. Tem explicação.',
    minutos: 4,
    temas: ['ansiedade', 'raiva', 'sono'],
    cuidados: ['calma', 'sono', 'corpo'],
    paragrafos: [
      'A ansiedade é o alarme do corpo se preparando para um perigo. Ele acelera o coração, deixa a respiração curta e os músculos tensos. É útil diante de um perigo real, mas às vezes dispara sem motivo claro.',
      'Respirar devagar, com a expiração mais longa que a inspiração, é um jeito direto de avisar o corpo que dá para baixar o alarme. Por isso a respiração 4, 4, 6 do Leme ajuda.',
      'Usar os sentidos também traz a cabeça para o agora: perceber o que você vê, ouve e toca. A ansiedade costuma morar no futuro.',
      'Se a ansiedade estiver atrapalhando o dia a dia por semanas, conversar com um psicólogo ajuda a entender o que está por trás.',
    ],
  },
  {
    id: 'autocritica',
    tipo: 'artigo',
    titulo: 'A voz crítica na cabeça',
    resumo: 'De onde vem a autocrítica dura e como baixar o volume dela.',
    minutos: 4,
    temas: ['autoestima', 'tristeza'],
    cuidados: ['autoestima'],
    paragrafos: [
      'Quase todo mundo tem uma voz interna que critica. Em algumas fases ela fica alta demais: tudo vira prova de que você não é bom o suficiente.',
      'Essa voz costuma repetir coisas que ouvimos ao longo da vida, e não a verdade sobre quem somos. Perceber isso já tira um pouco da força dela.',
      'Um exercício simples: quando a crítica aparecer, pergunte o que você diria a um amigo na mesma situação. Depois, tente dizer isso para você.',
      'Comparar a sua rotina com os melhores momentos dos outros nas redes também aumenta o volume da crítica. Silenciar alguns perfis por um tempo pode ajudar.',
    ],
  },
  {
    id: 'dias-pesados',
    tipo: 'artigo',
    titulo: 'Quando tudo pesa',
    resumo: 'Pequenos passos para os dias de desânimo, sem cobrança.',
    minutos: 3,
    temas: ['tristeza', 'solidao', 'autoestima'],
    cuidados: ['corpo', 'proposito'],
    paragrafos: [
      'Nos dias de desânimo, até o básico parece grande. Esperar ter vontade para começar raramente funciona: muitas vezes a vontade vem depois de um passo pequeno.',
      'Escolha uma coisa bem simples: abrir a janela, tomar um banho, comer algo, sair até a esquina. Fazer uma já conta.',
      'Se o desânimo durar semanas, tirar o prazer das coisas que você gostava ou vier junto com pensamentos de não querer viver, procure ajuda. O CVV atende pelo 188, de graça, a qualquer hora, e o botão Ajuda agora está sempre no topo do app.',
    ],
  },
  {
    id: 'solidao-conexao',
    tipo: 'artigo',
    titulo: 'Solidão não é defeito',
    resumo: 'Caminhos pequenos para se reconectar com as pessoas.',
    minutos: 3,
    temas: ['solidao', 'tristeza'],
    cuidados: ['relacoes', 'amizades', 'familia'],
    paragrafos: [
      'Sentir solidão não quer dizer que há algo errado com você. É um sinal, como a fome: avisa que falta conexão.',
      'Reconectar costuma começar pequeno: responder uma mensagem parada, mandar um oi para alguém, frequentar um lugar com gente por perto.',
      'Grupos de interesse, como leitura, esporte ou voluntariado, facilitam conversas porque já existe um assunto em comum. As rodas anônimas do Leme também são um lugar para isso.',
    ],
  },
  {
    id: 'procrastinar-medo',
    tipo: 'artigo',
    titulo: 'Procrastinar não é preguiça',
    resumo: 'Muitas vezes é medo, cansaço ou tarefa grande demais.',
    minutos: 3,
    temas: ['procrastinacao', 'ansiedade', 'autoestima'],
    cuidados: ['foco', 'trabalho'],
    paragrafos: [
      'Adiar costuma ser uma forma de fugir de um desconforto: medo de errar, tédio, cansaço ou uma tarefa que parece enorme. Não é falta de caráter.',
      'O truque é encolher a tarefa até ela caber em 2 minutos: abrir o arquivo, escrever o título, separar o material. Começar é a parte mais difícil.',
      'Tirar distrações do caminho antes de começar, como o celular por perto, ajuda mais do que tentar resistir a elas durante.',
    ],
  },
  {
    id: 'compras-impulso',
    tipo: 'artigo',
    titulo: 'O que acontece antes do clique',
    resumo: 'Compras e lanches por impulso costumam ter um gatilho em comum.',
    minutos: 3,
    temas: ['compras', 'doce', 'cafe'],
    cuidados: ['dinheiro'],
    paragrafos: [
      'Muitas compras por impulso acontecem em momentos de cansaço, tédio ou dia ruim. A compra traz um alívio rápido, e o arrependimento vem depois.',
      'Criar um intervalo entre a vontade e a compra ajuda muito: esperar 24 horas, tirar o cartão salvo dos aplicativos, desligar as notificações de promoção.',
      'Vale perguntar, na hora da vontade: o que eu estou sentindo agora? Às vezes a resposta pede descanso ou companhia, e não uma compra.',
    ],
  },
  {
    id: 'ent-apostas',
    tipo: 'entrevista',
    titulo: 'Entrevista: como sair do ciclo das apostas',
    resumo: 'Por que tanta gente se enrosca nas apostas e por onde começar a sair.',
    minutos: 5,
    temas: ['apostas'],
    cuidados: ['dinheiro'],
    entrevistado: 'Rafael Nunes, psicólogo',
    paragrafos: [
      'Leme: Por que as apostas prendem tanto?',
      'Rafael: Elas misturam dinheiro, emoção e a sensação de que dá para controlar o resultado. Os aplicativos estão no bolso, abertos o tempo todo, e isso deixa a decisão muito rápida.',
      'Leme: Qual é o primeiro passo para quem quer parar?',
      'Rafael: Criar barreiras: autoexclusão nos sites, limite de depósito, sair de grupos de palpites. E contar para alguém de confiança. A vergonha isola, e o isolamento alimenta o ciclo.',
      'Leme: E quando a pessoa tropeça?',
      'Rafael: Tropeçar é comum. O importante é olhar o que veio antes, ajustar o plano e não tentar recuperar a perda com outra aposta.',
    ],
  },
  {
    id: 'ent-ansiedade',
    tipo: 'entrevista',
    titulo: 'Entrevista: ansiedade no dia a dia',
    resumo: 'Como diferenciar a ansiedade comum da que pede ajuda.',
    minutos: 5,
    temas: ['ansiedade', 'sono', 'raiva'],
    cuidados: ['calma', 'sono'],
    entrevistado: 'Marina Costa, psicóloga',
    paragrafos: [
      'Leme: Toda ansiedade é um problema?',
      'Marina: Não. Ela faz parte da vida e ajuda a gente a se preparar. Vira problema quando aparece forte demais, muito tempo, ou atrapalha dormir, trabalhar e se relacionar.',
      'Leme: O que dá para fazer na hora do aperto?',
      'Marina: Respirar devagar, com a expiração mais longa, e trazer a atenção para o corpo e o ambiente. Brigar com o pensamento costuma piorar.',
      'Leme: E fora das crises?',
      'Marina: Sono, movimento e menos cafeína ajudam muito. E conversar com um profissional para entender o que alimenta a ansiedade.',
    ],
  },
  {
    id: 'ent-autoestima',
    tipo: 'entrevista',
    titulo: 'Entrevista: autoestima não é se achar perfeito',
    resumo: 'O que é, de fato, gostar de si, e como isso se constrói.',
    minutos: 5,
    temas: ['autoestima', 'tristeza', 'solidao'],
    cuidados: ['autoestima'],
    entrevistado: 'Helena Prado, psicóloga',
    paragrafos: [
      'Leme: O que é ter autoestima?',
      'Helena: É conseguir se tratar com respeito mesmo quando erra. Não é se achar melhor que os outros, é não se tratar como inimigo.',
      'Leme: Dá para melhorar a autoestima?',
      'Helena: Dá, com prática. Perceber o que você faz bem, cuidar do corpo, estar perto de pessoas que te respeitam e diminuir comparações.',
      'Leme: E quando a autocrítica é muito forte?',
      'Helena: Aí vale procurar terapia. Muitas vezes essa voz vem de histórias antigas, e entender isso alivia bastante.',
    ],
  },
  {
    id: 'ent-telas',
    tipo: 'entrevista',
    titulo: 'Entrevista: a relação com o celular e os jogos',
    resumo: 'Quando o uso de telas deixa de ser lazer e começa a pesar.',
    minutos: 5,
    temas: ['celular', 'jogos', 'series', 'pornografia'],
    cuidados: ['foco', 'sono', 'lazer'],
    entrevistado: 'João Teixeira, psicólogo',
    paragrafos: [
      'Leme: Como saber se o uso de telas passou do ponto?',
      'João: Quando você usa mais do que gostaria, sente dificuldade para parar e isso começa a tirar sono, estudo, trabalho ou relações.',
      'Leme: O que funciona para diminuir?',
      'João: Mudar o ambiente. Notificações desligadas, celular fora do quarto, horários combinados. E colocar alguma coisa boa no lugar do tempo que sobra.',
      'Leme: E os jogos?',
      'João: Jogo pode ser ótimo lazer. O sinal de alerta é usar o jogo para fugir de tudo o tempo todo. Aí vale conversar sobre o que está difícil fora dele.',
    ],
  },
  {
    id: 'ent-recaida',
    tipo: 'entrevista',
    titulo: 'Entrevista: recaída faz parte do caminho',
    resumo: 'Como olhar para o tropeço sem desistir de tudo.',
    minutos: 4,
    temas: ['todos'],
    entrevistado: 'Bianca Rocha, psicóloga',
    paragrafos: [
      'Leme: Recaída quer dizer que não deu certo?',
      'Bianca: Não. Mudança de hábito quase nunca é uma linha reta. Recaída é informação: mostra um gatilho ou um momento difícil que ainda precisa de cuidado.',
      'Leme: O que fazer logo depois?',
      'Bianca: Ser gentil consigo, olhar o que veio antes e retomar o plano no dia seguinte. Pensar que já que errou tanto faz é o que transforma um tropeço em uma recaída longa.',
    ],
  },
];
