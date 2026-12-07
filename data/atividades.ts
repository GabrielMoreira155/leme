import type { NomeIcone } from '@/components/Icone';
import type { Tema } from './temas';

// Atividades da aba Atividades. Cada perfil vê a lista que faz sentido para a questão dele
// (ATIVIDADES_POR_TEMA). A tela app/atividade/[id].tsx monta cada uma a partir do tipo:
//   respiracao: abre a respiração guiada (sempre livre, nunca gasta energia)
//   passos:     sequência guiada, com nota de 0 a 10 antes e depois quando faz sentido
//   diario:     escolher o que veio antes (chips), dar uma nota e anotar
//   campos:     escrever em 2 ou 3 campos curtos (fica guardado só no aparelho)
//   carta:      carta para você daqui a 30 dias

export type IdAtividade =
  | 'respiracao'
  | 'surfar'
  | 'diario'
  | 'hora-dificil'
  | 'carta'
  | 'aterramento'
  | 'preocupacoes'
  | 'tres-coisas'
  | 'pensamento-duro'
  | 'diario-emocoes'
  | 'pequenas-coisas'
  | 'mapa-pessoas'
  | 'esfriar'
  | 'diario-irritacao'
  | 'ritual-sono'
  | 'diario-sono'
  | 'primeiro-passo'
  | 'diario-travas'
  | 'diario-progresso';

export type Passo = { titulo: string; texto: string; nota?: 'antes' | 'depois'; respira?: boolean };
export type CampoAtividade = { rotulo: string; dica: string };

export type Atividade = {
  id: IdAtividade;
  titulo: string;
  descricao: string;
  minutos: string;
  icone: NomeIcone;
  /** Respiração é sempre livre. As interativas custam 1 de energia e dão +15 XP. */
  custaEnergia: boolean;
  tipo: 'respiracao' | 'passos' | 'diario' | 'campos' | 'carta';
  // passos
  passos?: Passo[];
  // diario
  pergunta?: string;
  /** 'gatilhos' usa os gatilhos do tema da pessoa. */
  opcoes?: 'gatilhos' | string[];
  escala?: string;
  // campos
  cabecalho?: string;
  apoio?: string;
  campos?: CampoAtividade[];
  botao?: string;
};

export const XP_ATIVIDADE = 15;

const EMOCOES = ['Tristeza', 'Raiva', 'Medo', 'Vergonha', 'Solidão', 'Cansaço', 'Ansiedade', 'Alívio', 'Esperança'];

export const ATIVIDADES: Record<IdAtividade, Atividade> = {
  respiracao: {
    id: 'respiracao',
    titulo: 'Respiração de emergência',
    descricao: 'Inspira 4, segura 4, solta 6. Sempre livre.',
    minutos: '2 a 3 min',
    icone: 'onda',
    custaEnergia: false,
    tipo: 'respiracao',
  },
  surfar: {
    id: 'surfar',
    titulo: 'Surfar a vontade',
    descricao: 'Observar a onda subir e descer sem precisar obedecer.',
    minutos: '5 min',
    icone: 'vela',
    custaEnergia: true,
    tipo: 'passos',
    passos: [
      { titulo: 'Repare na onda', texto: 'Onde você sente a vontade no corpo? Peito, barriga, mãos, cabeça? Só repare.' },
      { titulo: 'Dê uma nota', texto: 'De 0 a 10, qual a força dessa vontade agora?', nota: 'antes' },
      { titulo: 'Deixe ela subir', texto: 'Imagine a vontade como uma onda. Você está na prancha. Não precisa lutar, só equilibrar.' },
      { titulo: 'Respire junto', texto: 'Inspire contando 4, solte contando 6. Repita algumas vezes enquanto observa a onda.', respira: true },
      { titulo: 'Nota de novo', texto: 'E agora, de 0 a 10? Mesmo que tenha baixado pouco, você atravessou um pedaço.', nota: 'depois' },
    ],
  },
  diario: {
    id: 'diario',
    titulo: 'Diário de gatilhos',
    descricao: 'Anotar o que veio antes da vontade e desenhar seu mapa.',
    minutos: '3 min',
    icone: 'mapa',
    custaEnergia: true,
    tipo: 'diario',
    pergunta: 'O que veio antes da vontade?',
    opcoes: 'gatilhos',
    escala: 'Força da vontade, de 0 a 10',
  },
  'hora-dificil': {
    id: 'hora-dificil',
    titulo: 'Plano para a hora difícil',
    descricao: 'Seus sinais, o que fazer e para quem chamar.',
    minutos: '5 min',
    icone: 'farol',
    custaEnergia: true,
    tipo: 'campos',
    cabecalho: 'Um farol para a hora difícil',
    apoio: 'Escrito com calma agora, para usar quando o mar estiver agitado.',
    campos: [
      { rotulo: 'Meus sinais de que a hora difícil está chegando', dica: 'Ex.: fico inquieto à noite, me isolo, perco o sono' },
      { rotulo: 'O que eu faço quando ela chegar', dica: 'Ex.: tomo banho, saio para andar, abro o Leme' },
      { rotulo: 'Para quem eu posso chamar', dica: 'Ex.: minha irmã, um amigo, o CVV 188' },
    ],
    botao: 'Guardar meu plano',
  },
  carta: {
    id: 'carta',
    titulo: 'Carta para você daqui a 30 dias',
    descricao: 'Uma mensagem que só abre daqui a um mês.',
    minutos: '5 min',
    icone: 'carta',
    custaEnergia: true,
    tipo: 'carta',
  },
  aterramento: {
    id: 'aterramento',
    titulo: 'Aterramento 5, 4, 3, 2, 1',
    descricao: 'Usar os sentidos para trazer a cabeça de volta para o agora.',
    minutos: '4 min',
    icone: 'bussola',
    custaEnergia: true,
    tipo: 'passos',
    passos: [
      { titulo: 'Como está agora?', texto: 'De 0 a 10, quanto a ansiedade está alta agora?', nota: 'antes' },
      { titulo: '5 coisas que você vê', texto: 'Olhe ao redor e diga, em voz baixa ou na cabeça, 5 coisas que você está vendo.' },
      { titulo: '4 coisas que você toca', texto: 'Repare em 4 coisas que você sente no corpo: a roupa, o chão, a cadeira, o ar.' },
      { titulo: '3 sons', texto: 'Escute 3 sons, perto ou longe.' },
      { titulo: '2 cheiros e 1 gosto', texto: 'Perceba 2 cheiros e 1 gosto na boca. Se não tiver, só respire fundo pelo nariz.', respira: true },
      { titulo: 'E agora?', texto: 'De 0 a 10, como está a ansiedade?', nota: 'depois' },
    ],
  },
  preocupacoes: {
    id: 'preocupacoes',
    titulo: 'Separar a preocupação',
    descricao: 'O que está no seu controle e o que não está.',
    minutos: '4 min',
    icone: 'lapis',
    custaEnergia: true,
    tipo: 'campos',
    cabecalho: 'Separar a preocupação',
    apoio: 'Colocar no papel ajuda a cabeça a parar de girar.',
    campos: [
      { rotulo: 'O que está me preocupando', dica: 'Ex.: a reunião de amanhã' },
      { rotulo: 'O que está no meu controle', dica: 'Ex.: separar os pontos principais hoje' },
      { rotulo: 'Um passo pequeno que eu posso dar hoje', dica: 'Ex.: escrever 3 tópicos em 10 minutos' },
    ],
    botao: 'Guardar',
  },
  'tres-coisas': {
    id: 'tres-coisas',
    titulo: '3 coisas boas de hoje',
    descricao: 'Treinar o olhar para o que deu certo, mesmo pequeno.',
    minutos: '3 min',
    icone: 'estrela',
    custaEnergia: true,
    tipo: 'campos',
    cabecalho: '3 coisas boas de hoje',
    apoio: 'Pode ser pequeno: um café bom, uma conversa, ter levantado da cama.',
    campos: [
      { rotulo: 'Primeira coisa boa', dica: 'Ex.: consegui sair para caminhar' },
      { rotulo: 'Segunda coisa boa', dica: 'Ex.: alguém me mandou mensagem' },
      { rotulo: 'Terceira coisa boa', dica: 'Ex.: terminei uma tarefa' },
    ],
    botao: 'Guardar',
  },
  'pensamento-duro': {
    id: 'pensamento-duro',
    titulo: 'Trocar o pensamento duro',
    descricao: 'Falar consigo como falaria com alguém de quem gosta.',
    minutos: '4 min',
    icone: 'coracao',
    custaEnergia: true,
    tipo: 'campos',
    cabecalho: 'Trocar o pensamento duro',
    apoio: 'A gente costuma ser bem mais duro consigo do que com os outros.',
    campos: [
      { rotulo: 'O pensamento duro que apareceu', dica: 'Ex.: eu nunca faço nada direito' },
      { rotulo: 'O que eu diria a um amigo que pensasse isso', dica: 'Ex.: você está cansado, e mesmo assim fez bastante' },
      { rotulo: 'Uma frase mais justa sobre mim', dica: 'Ex.: errei nisso, e acerto em muita coisa' },
    ],
    botao: 'Guardar',
  },
  'diario-emocoes': {
    id: 'diario-emocoes',
    titulo: 'Diário do que estou sentindo',
    descricao: 'Dar nome ao que você sente ajuda a sentir menos peso.',
    minutos: '3 min',
    icone: 'lapis',
    custaEnergia: true,
    tipo: 'diario',
    pergunta: 'O que você está sentindo agora?',
    opcoes: EMOCOES,
    escala: 'Intensidade, de 0 a 10',
  },
  'pequenas-coisas': {
    id: 'pequenas-coisas',
    titulo: 'Minha lista de coisas pequenas',
    descricao: 'Coisas simples que fazem bem, para usar nos dias pesados.',
    minutos: '4 min',
    icone: 'sol',
    custaEnergia: true,
    tipo: 'campos',
    cabecalho: 'Coisas pequenas que me fazem bem',
    apoio: 'Nos dias pesados é difícil lembrar. Deixe a lista pronta agora.',
    campos: [
      { rotulo: 'Uma coisa que leva 5 minutos', dica: 'Ex.: tomar um café na janela' },
      { rotulo: 'Uma coisa que envolve outra pessoa', dica: 'Ex.: ligar para minha avó' },
      { rotulo: 'Uma coisa que mexe o corpo', dica: 'Ex.: andar até a padaria' },
    ],
    botao: 'Guardar minha lista',
  },
  'mapa-pessoas': {
    id: 'mapa-pessoas',
    titulo: 'Mapa de pessoas',
    descricao: 'Quem está por perto, mesmo que pouco, e por onde começar.',
    minutos: '4 min',
    icone: 'grupo',
    custaEnergia: true,
    tipo: 'campos',
    cabecalho: 'Mapa de pessoas',
    apoio: 'Conexão começa pequena: uma mensagem, um oi, um lugar.',
    campos: [
      { rotulo: 'Alguém com quem posso conversar', dica: 'Ex.: um colega da faculdade' },
      { rotulo: 'Um lugar onde encontro gente', dica: 'Ex.: a praça, a academia, um grupo de leitura' },
      { rotulo: 'Uma mensagem que posso mandar hoje', dica: 'Ex.: lembrei de você, como você está?' },
    ],
    botao: 'Guardar meu mapa',
  },
  esfriar: {
    id: 'esfriar',
    titulo: 'Esfriar antes de agir',
    descricao: 'Baixar a temperatura da raiva antes de responder.',
    minutos: '4 min',
    icone: 'raio',
    custaEnergia: true,
    tipo: 'passos',
    passos: [
      { titulo: 'Pare um instante', texto: 'Se puder, saia de perto da situação. Ninguém precisa de resposta agora.' },
      { titulo: 'Dê uma nota', texto: 'De 0 a 10, qual o tamanho da raiva agora?', nota: 'antes' },
      { titulo: 'Repare no corpo', texto: 'Onde ela está? Mandíbula, mãos, peito? Solte os ombros e abra as mãos.' },
      { titulo: 'Respire devagar', texto: 'Inspire contando 4, solte contando 6. A raiva baixa quando o corpo desacelera.', respira: true },
      { titulo: 'Do que você precisava?', texto: 'Por trás da raiva costuma ter uma necessidade: respeito, descanso, ser ouvido. Qual é a sua?' },
      { titulo: 'Nota de novo', texto: 'E agora, de 0 a 10?', nota: 'depois' },
    ],
  },
  'diario-irritacao': {
    id: 'diario-irritacao',
    titulo: 'Diário do que me irritou',
    descricao: 'Mapear o que acende a raiva para se preparar.',
    minutos: '3 min',
    icone: 'mapa',
    custaEnergia: true,
    tipo: 'diario',
    pergunta: 'O que te irritou?',
    opcoes: 'gatilhos',
    escala: 'Tamanho da raiva, de 0 a 10',
  },
  'ritual-sono': {
    id: 'ritual-sono',
    titulo: 'Ritual de desligar',
    descricao: 'Uma sequência curta para o corpo entender que é hora de dormir.',
    minutos: '5 min',
    icone: 'nuvem',
    custaEnergia: true,
    tipo: 'passos',
    passos: [
      { titulo: 'Telas longe', texto: 'Deixe o celular carregando fora do alcance da cama.' },
      { titulo: 'Luz baixa', texto: 'Apague a luz forte. Deixe só uma luz fraca, se precisar.' },
      { titulo: 'Esvaziar a cabeça', texto: 'Anote em um papel o que ficou pendente. Amanhã você resolve.' },
      { titulo: 'Respirar devagar', texto: 'Inspire contando 4, solte contando 6, por alguns minutos.', respira: true },
    ],
  },
  'diario-sono': {
    id: 'diario-sono',
    titulo: 'Diário do sono',
    descricao: 'Anotar como foi a noite para achar o seu padrão.',
    minutos: '2 min',
    icone: 'relogio',
    custaEnergia: true,
    tipo: 'campos',
    cabecalho: 'Como foi a noite',
    apoio: 'Uns dias anotando já mostram o que ajuda e o que atrapalha.',
    campos: [
      { rotulo: 'Que horas deitei e que horas dormi, mais ou menos', dica: 'Ex.: deitei 23h, dormi perto de 1h' },
      { rotulo: 'O que ajudou ou atrapalhou', dica: 'Ex.: café à tarde, celular na cama' },
    ],
    botao: 'Guardar',
  },
  'primeiro-passo': {
    id: 'primeiro-passo',
    titulo: 'Primeiro passo de 2 minutos',
    descricao: 'Encolher a tarefa até ela caber em 2 minutos e começar.',
    minutos: '3 min',
    icone: 'avancar',
    custaEnergia: true,
    tipo: 'passos',
    passos: [
      { titulo: 'Escolha uma coisa', texto: 'Qual é a tarefa ou o hábito que você quer começar agora?' },
      { titulo: 'Encolha', texto: 'Qual é a menor parte disso que cabe em 2 minutos? Abrir o arquivo, separar o tênis, escrever o título.' },
      { titulo: 'Prepare o lugar', texto: 'Tire do caminho o que distrai. Celular longe, se der.' },
      { titulo: 'Comece', texto: 'Faça só os 2 minutos. Se quiser continuar depois, ótimo. Se não, já valeu.' },
    ],
  },
  'diario-travas': {
    id: 'diario-travas',
    titulo: 'Diário do que me trava',
    descricao: 'Entender o que faz você adiar para desmontar a trava.',
    minutos: '3 min',
    icone: 'mapa',
    custaEnergia: true,
    tipo: 'diario',
    pergunta: 'O que te travou?',
    opcoes: 'gatilhos',
    escala: 'Tamanho da trava, de 0 a 10',
  },
  'diario-progresso': {
    id: 'diario-progresso',
    titulo: 'Diário do que eu fiz',
    descricao: 'Registrar cada vez que você fez, mesmo pouco.',
    minutos: '2 min',
    icone: 'check',
    custaEnergia: true,
    tipo: 'campos',
    cabecalho: 'O que eu fiz hoje',
    apoio: 'Cada registro mostra que o hábito está nascendo.',
    campos: [
      { rotulo: 'O que eu fiz', dica: 'Ex.: 10 minutos de violão' },
      { rotulo: 'Como me senti depois', dica: 'Ex.: mais leve, orgulhoso' },
    ],
    botao: 'Guardar',
  },
};

// Lista de atividades por perfil. Quem não está aqui (hábitos e vontades) usa a lista padrão.
const PADRAO: IdAtividade[] = ['respiracao', 'surfar', 'diario', 'hora-dificil', 'carta'];

const POR_TEMA: Partial<Record<string, IdAtividade[]>> = {
  ansiedade: ['respiracao', 'aterramento', 'preocupacoes', 'hora-dificil', 'carta'],
  autoestima: ['respiracao', 'tres-coisas', 'pensamento-duro', 'diario-emocoes', 'carta'],
  tristeza: ['respiracao', 'pequenas-coisas', 'tres-coisas', 'diario-emocoes', 'hora-dificil', 'carta'],
  solidao: ['respiracao', 'mapa-pessoas', 'diario-emocoes', 'tres-coisas', 'carta'],
  raiva: ['respiracao', 'esfriar', 'diario-irritacao', 'hora-dificil', 'carta'],
  sono: ['respiracao', 'ritual-sono', 'diario-sono', 'preocupacoes', 'carta'],
  procrastinacao: ['respiracao', 'primeiro-passo', 'diario-travas', 'carta'],
  alimentacao: ['respiracao', 'diario-emocoes', 'tres-coisas', 'hora-dificil', 'carta'],
  // Personalizado de "fazer mais": criar um hábito bom.
  'fazer-mais': ['respiracao', 'primeiro-passo', 'diario-progresso', 'carta'],
};

export function atividadesDoTema(tema: Pick<Tema, 'id' | 'fazerMais'> | null): Atividade[] {
  const chave = tema?.id === 'personalizado' && tema.fazerMais ? 'fazer-mais' : tema?.id;
  return (POR_TEMA[chave ?? ''] ?? PADRAO).map((id) => ATIVIDADES[id]);
}

export const DISTRACOES = [
  'Beba um copo de água gelada bem devagar.',
  'Mande uma mensagem para alguém de quem você gosta.',
  'Dê uma volta no quarteirão ou mude de cômodo.',
  'Conte 5 coisas que você vê e 4 que você ouve.',
  'Lave o rosto com água fria.',
  'Coloque uma música e arrume uma gaveta.',
  'Faça 10 polichinelos ou alongue os braços.',
];
