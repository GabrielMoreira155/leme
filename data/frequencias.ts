import type { Frequencia } from '@/lib/nivel';
import type { Direcao } from './personalizado';
import type { IdTema } from './temas';

/*
 * PERGUNTA DE FREQUÊNCIA DA FICHA, POR TEMA
 * ------------------------------------------------------------------
 * Cada tema pergunta do seu jeito ("Com que frequência você aposta?", "Quantas noites o sono sai do
 * horário?"), mas as 4 respostas sempre caem nos mesmos 4 valores usados pela regra de nível
 * (lib/nivel.ts), do mais intenso para o mais leve:
 *   varias-dia > quase-todo-dia > algumas-semana > fases
 * Nos temas de "fazer mais", a escala é invertida: quem quase nunca consegue precisa de mais apoio.
 */

export type OpcaoFrequencia = { nome: string; detalhe?: string };
export type PerguntaFrequencia = {
  titulo: string;
  sub?: string;
  opcoes: Record<Frequencia, OpcaoFrequencia>;
};

export const ORDEM_FREQUENCIA: Frequencia[] = ['varias-dia', 'quase-todo-dia', 'algumas-semana', 'fases'];

const PADRAO: PerguntaFrequencia = {
  titulo: 'Com que frequência isso acontece?',
  opcoes: {
    'varias-dia': { nome: 'Várias vezes ao dia', detalhe: 'Já faz parte da rotina' },
    'quase-todo-dia': { nome: 'Quase todo dia' },
    'algumas-semana': { nome: 'Algumas vezes por semana' },
    fases: { nome: 'Em fases', detalhe: 'Some por um tempo e depois volta' },
  },
};

const FAZER_MAIS: PerguntaFrequencia = {
  titulo: 'Hoje, com que frequência você consegue fazer isso?',
  sub: 'Vale qualquer passo, mesmo pequeno.',
  opcoes: {
    'varias-dia': { nome: 'Quase nunca', detalhe: 'Fica sempre para depois' },
    'quase-todo-dia': { nome: 'Raramente', detalhe: 'Uma vez ou outra no mês' },
    'algumas-semana': { nome: 'Algumas vezes por semana' },
    fases: { nome: 'Em fases', detalhe: 'Tem semanas boas e semanas paradas' },
  },
};

const POR_TEMA: Partial<Record<IdTema, PerguntaFrequencia>> = {
  apostas: {
    titulo: 'Com que frequência você aposta?',
    sub: 'Bets, cassino online, tigrinho, loteria, qualquer jogo valendo dinheiro.',
    opcoes: {
      'varias-dia': { nome: 'Várias vezes ao dia', detalhe: 'Abro o app quase sem pensar' },
      'quase-todo-dia': { nome: 'Quase todo dia' },
      'algumas-semana': { nome: 'Alguns dias por semana', detalhe: 'Em dia de jogo ou quando o dinheiro entra' },
      fases: { nome: 'Em fases', detalhe: 'Fico um tempo sem e depois volto com tudo' },
    },
  },
  alcool: {
    titulo: 'Com que frequência você bebe?',
    sub: 'Qualquer bebida alcoólica: cerveja, vinho, destilado.',
    opcoes: {
      'varias-dia': { nome: 'Todo dia, mais de uma dose', detalhe: 'Às vezes começo cedo' },
      'quase-todo-dia': { nome: 'Quase todo dia', detalhe: 'Uma ou duas para relaxar' },
      'algumas-semana': { nome: 'Alguns dias por semana', detalhe: 'Fim de semana, festas e saídas' },
      fases: { nome: 'Em fases', detalhe: 'Passo semanas sem e depois exagero' },
    },
  },
  cigarro: {
    titulo: 'Quanto você fuma ou usa vape?',
    opcoes: {
      'varias-dia': { nome: 'O dia todo', detalhe: 'Mais de 10 cigarros, ou o vape sempre na mão' },
      'quase-todo-dia': { nome: 'Todo dia, algumas vezes', detalhe: 'Até 10 cigarros, ou umas pausas com o vape' },
      'algumas-semana': { nome: 'Alguns dias por semana', detalhe: 'Mais em festas ou com amigos' },
      fases: { nome: 'Em fases', detalhe: 'Paro e depois volto' },
    },
  },
  pornografia: {
    titulo: 'Com que frequência você acessa pornografia?',
    sub: 'Sem julgamento. A resposta fica só no seu aparelho.',
    opcoes: {
      'varias-dia': { nome: 'Mais de uma vez por dia' },
      'quase-todo-dia': { nome: 'Quase todo dia' },
      'algumas-semana': { nome: 'Algumas vezes por semana' },
      fases: { nome: 'Em fases', detalhe: 'Fico um tempo longe e depois volta forte' },
    },
  },
  substancias: {
    titulo: 'Com que frequência você usa?',
    sub: 'Sem julgamento. A resposta fica só no seu aparelho e ajuda a montar o apoio certo.',
    opcoes: {
      'varias-dia': { nome: 'Todo dia, mais de uma vez' },
      'quase-todo-dia': { nome: 'Quase todo dia' },
      'algumas-semana': { nome: 'Alguns dias por semana', detalhe: 'Mais no fim de semana ou em festas' },
      fases: { nome: 'Em fases', detalhe: 'Fico um tempo sem e depois volto' },
    },
  },
  celular: {
    titulo: 'Quanto do seu dia vai para o celular?',
    sub: 'Pense num dia comum, sem contar o uso para trabalho.',
    opcoes: {
      'varias-dia': { nome: 'Mais de 5 horas', detalhe: 'Pego o celular sem perceber' },
      'quase-todo-dia': { nome: 'De 3 a 5 horas', detalhe: 'Quase todo dia passo do que queria' },
      'algumas-semana': { nome: 'De 1 a 3 horas', detalhe: 'Exagero em alguns dias' },
      fases: { nome: 'Depende da fase', detalhe: 'Tem semanas em que foge do controle' },
    },
  },
  sono: {
    titulo: 'Quantas noites o seu sono sai do horário?',
    sub: 'Dormir muito tarde, acordar no meio da noite ou levantar cansado.',
    opcoes: {
      'varias-dia': { nome: 'Quase todas as noites', detalhe: 'Faz tempo que não durmo bem' },
      'quase-todo-dia': { nome: 'Mais da metade da semana' },
      'algumas-semana': { nome: 'Uma ou duas por semana' },
      fases: { nome: 'Em fases', detalhe: 'Piora em época de prova, trabalho ou estresse' },
    },
  },
  procrastinacao: {
    titulo: 'Com que frequência você adia o que importa?',
    opcoes: {
      'varias-dia': { nome: 'Todo dia, em quase tudo', detalhe: 'Até coisas simples ficam para depois' },
      'quase-todo-dia': { nome: 'Quase todo dia', detalhe: 'Principalmente as tarefas grandes' },
      'algumas-semana': { nome: 'Algumas vezes por semana' },
      fases: { nome: 'Em fases', detalhe: 'Aperta perto dos prazos' },
    },
  },
  doce: {
    titulo: 'Com que frequência bate a vontade de comer por impulso?',
    sub: 'Doce, delivery ou beliscar sem fome.',
    opcoes: {
      'varias-dia': { nome: 'Várias vezes ao dia', detalhe: 'Belisco o dia inteiro' },
      'quase-todo-dia': { nome: 'Quase todo dia', detalhe: 'Principalmente à noite' },
      'algumas-semana': { nome: 'Algumas vezes por semana' },
      fases: { nome: 'Em fases', detalhe: 'Quando estou ansioso ou cansado' },
    },
  },
  ansiedade: {
    titulo: 'Com que frequência a ansiedade aparece?',
    opcoes: {
      'varias-dia': { nome: 'Quase o tempo todo', detalhe: 'Acordo e durmo com ela' },
      'quase-todo-dia': { nome: 'Quase todo dia', detalhe: 'Em algum momento do dia ela aparece' },
      'algumas-semana': { nome: 'Algumas vezes por semana', detalhe: 'Em situações específicas' },
      fases: { nome: 'Em crises', detalhe: 'Vem forte de vez em quando' },
    },
  },
  jogos: {
    titulo: 'Quanto tempo você passa jogando?',
    opcoes: {
      'varias-dia': { nome: 'Mais de 5 horas por dia', detalhe: 'Perco a noção da hora' },
      'quase-todo-dia': { nome: 'Todo dia, algumas horas' },
      'algumas-semana': { nome: 'Alguns dias por semana', detalhe: 'Mais no fim de semana' },
      fases: { nome: 'Em fases', detalhe: 'Quando sai um jogo novo' },
    },
  },
  compras: {
    titulo: 'Com que frequência você compra por impulso?',
    sub: 'Lojas, sites, apps e parcelamentos.',
    opcoes: {
      'varias-dia': { nome: 'Todo dia', detalhe: 'Sempre tem algo no carrinho' },
      'quase-todo-dia': { nome: 'Várias vezes por semana' },
      'algumas-semana': { nome: 'Algumas vezes por mês' },
      fases: { nome: 'Em fases', detalhe: 'Quando o dinheiro entra ou quando estou mal' },
    },
  },
  unha: {
    titulo: 'Com que frequência você mexe nas unhas, na pele ou no cabelo?',
    opcoes: {
      'varias-dia': { nome: 'Várias vezes ao dia', detalhe: 'Quase sem perceber' },
      'quase-todo-dia': { nome: 'Quase todo dia' },
      'algumas-semana': { nome: 'Algumas vezes por semana' },
      fases: { nome: 'Em fases', detalhe: 'Em época de estresse' },
    },
  },
  cafe: {
    titulo: 'Quanto café ou energético você toma?',
    opcoes: {
      'varias-dia': { nome: '5 ou mais por dia', detalhe: 'Não funciono sem' },
      'quase-todo-dia': { nome: '3 ou 4 por dia' },
      'algumas-semana': { nome: '1 ou 2 por dia', detalhe: 'Mas sinto falta quando não tomo' },
      fases: { nome: 'Em fases', detalhe: 'Exagero em época de prova ou entrega' },
    },
  },
  series: {
    titulo: 'Quanto tempo vai para séries e vídeos?',
    opcoes: {
      'varias-dia': { nome: 'Mais de 4 horas por dia', detalhe: 'Um episódio puxa o outro' },
      'quase-todo-dia': { nome: 'Todo dia, algumas horas' },
      'algumas-semana': { nome: 'Algumas noites por semana', detalhe: 'Viro a noite de vez em quando' },
      fases: { nome: 'Em fases', detalhe: 'Quando começo uma série nova' },
    },
  },
  alimentacao: {
    titulo: 'Com que frequência a comida vira um peso?',
    sub: 'Comer demais, ficar sem comer, contar tudo ou sentir culpa depois.',
    opcoes: {
      'varias-dia': { nome: 'Todo dia, em quase toda refeição' },
      'quase-todo-dia': { nome: 'Quase todo dia' },
      'algumas-semana': { nome: 'Algumas vezes por semana' },
      fases: { nome: 'Em fases' },
    },
  },
  autoestima: {
    titulo: 'Com que frequência você se sente assim?',
    sub: 'Se cobrando, se comparando ou sem gostar de si.',
    opcoes: {
      'varias-dia': { nome: 'O tempo todo', detalhe: 'Já é o jeito como me vejo' },
      'quase-todo-dia': { nome: 'Quase todo dia' },
      'algumas-semana': { nome: 'Em algumas situações', detalhe: 'Redes sociais, trabalho, espelho' },
      fases: { nome: 'Em fases' },
    },
  },
  tristeza: {
    titulo: 'Com que frequência você tem se sentido pra baixo?',
    opcoes: {
      'varias-dia': { nome: 'Quase todo dia, o dia todo' },
      'quase-todo-dia': { nome: 'Na maior parte dos dias' },
      'algumas-semana': { nome: 'Alguns dias por semana' },
      fases: { nome: 'Em fases', detalhe: 'Vem e vai' },
    },
  },
  raiva: {
    titulo: 'Com que frequência a raiva sai do controle?',
    opcoes: {
      'varias-dia': { nome: 'Várias vezes ao dia', detalhe: 'Qualquer coisa me tira do sério' },
      'quase-todo-dia': { nome: 'Quase todo dia' },
      'algumas-semana': { nome: 'Algumas vezes por semana' },
      fases: { nome: 'Em fases', detalhe: 'Em época de muita pressão' },
    },
  },
  solidao: {
    titulo: 'Com que frequência você se sente só?',
    opcoes: {
      'varias-dia': { nome: 'Quase o tempo todo' },
      'quase-todo-dia': { nome: 'Quase todo dia', detalhe: 'Principalmente à noite' },
      'algumas-semana': { nome: 'Alguns dias por semana' },
      fases: { nome: 'Em fases' },
    },
  },
};

/** Pergunta de frequência do tema escolhido. No personalizado, depende de "diminuir" ou "fazer mais". */
export function perguntaFrequencia(tema: IdTema | null, direcao?: Direcao | null): PerguntaFrequencia {
  if (tema === 'personalizado') return direcao === 'fazer-mais' ? FAZER_MAIS : PADRAO;
  return (tema && POR_TEMA[tema]) || PADRAO;
}
