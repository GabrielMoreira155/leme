// Identidade visual do Leme.
// Visual limpo de banco digital: fundo branco, oceano como única cor de marca (blocos e botão principal),
// turquesa só para progresso e conquista, coral pouco e só como alerta suave. Sem sombras.
// Não existe cor de erro. Tropeço não é falha.

import { Appearance, Platform, StyleSheet } from 'react-native';

// Paleta do tema claro (o padrão). Os nomes antigos continuam valendo para não mexer na lógica das telas.
const claro = {
  oceano: '#123A5A', // marca: blocos de cor e botão principal
  texto: '#111418', // texto principal
  coral: '#F2795B', // alerta suave, usado pouco
  textoCoral: '#2B1D02', // texto sobre coral
  turquesa: '#3FB8AF', // progresso e conquistas
  mare: '#1F7A72', // links (contraste 5:1 sobre branco)
  areia: '#FFFFFF', // fundo das telas
  neblina: '#5B6370', // texto de apoio (6:1 sobre branco)
  sutil: '#9AA1AC', // só ícones, bordas e marcadores, nunca texto
  borda: '#D5D9DF', // contorno de campos, botões e caixas de seleção

  branco: '#FFFFFF',
  cartao: '#FFFFFF',
  linha: '#EEF0F3', // divisórias das listas
  areiaEscura: '#EEF0F3', // trilho de barras e estado desabilitado
  oceanoClaro: '#1C4C72',
  turquesaSuave: '#F5F6F8', // fundo neutro de notas
  coralSuave: '#FDF0EB', // fundo de alerta suave
  sobreOceano: '#B9C9D8', // texto de apoio sobre o bloco oceano
  tugaPele: '#5CC2B0',
  tugaCasco: '#2E8C7E',
  tugaLinha: '#226D62',
  fundoWeb: '#E4E7EB', // fora da moldura de celular no navegador
};

type Paleta = Record<keyof typeof claro, string>;

// Modo escuro: fundo quase preto, o oceano continua sendo a marca. Contrastes acima de 4.5:1.
const escuro: Paleta = {
  ...claro,
  texto: '#F2F4F7',
  mare: '#5FD0C6',
  areia: '#0F1115',
  neblina: '#A3AAB5',
  sutil: '#5D6470',
  borda: '#343943',
  cartao: '#0F1115',
  linha: '#22262D',
  areiaEscura: '#22262D',
  oceanoClaro: '#24597F',
  turquesaSuave: '#181B21',
  coralSuave: '#2A1D19',
  fundoWeb: '#000000',
};

export type ModoTema = 'claro' | 'escuro' | 'automatico';

// No navegador, cada cor vira uma variável CSS (var(--leme-areia)): trocar o tema só troca os valores.
// No celular, `cores` lê a paleta ativa na hora de cada acesso, e os estilos das telas são criados com
// `criarEstilos`, que guarda uma versão por tema. O EstadoProvider aplica o tema antes de desenhar as
// telas, e todas elas desenham de novo quando o tema muda (ver lib/estado.tsx).
const naWeb = Platform.OS === 'web';
export const temaEscuroDisponivel = true;

let escuroAtivoAgora = false;
const paletaAtiva = (): Paleta => (escuroAtivoAgora ? escuro : claro);

export const cores: Paleta = naWeb
  ? (Object.fromEntries(Object.entries(claro).map(([k, v]) => [k, `var(--leme-${k}, ${v})`])) as Paleta)
  : new Proxy({} as Paleta, { get: (_alvo, chave) => paletaAtiva()[chave as keyof Paleta] });

/** O tema escuro está valendo agora? */
export function temaEscuroAtivo() {
  return escuroAtivoAgora;
}

/**
 * Igual ao StyleSheet.create, mas acompanha o tema no celular: cria os estilos uma vez por tema,
 * na primeira vez em que são usados, e devolve sempre os do tema ativo.
 */
type Estilos = Parameters<typeof StyleSheet.create>[0];
export function criarEstilos<T extends Estilos>(fabrica: () => T & Estilos): Readonly<T> {
  if (naWeb) return StyleSheet.create(fabrica());
  const porTema: { claro?: Readonly<T>; escuro?: Readonly<T> } = {};
  return new Proxy({} as Readonly<T>, {
    get: (_alvo, chave) => {
      const nome = escuroAtivoAgora ? 'escuro' : 'claro';
      const estilos = (porTema[nome] ??= StyleSheet.create(fabrica()));
      return estilos[chave as keyof T];
    },
  });
}

const CHAVE_TEMA = '@leme/tema';

function sistemaEscuro() {
  if (!naWeb) return Appearance.getColorScheme() === 'dark';
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-color-scheme: dark)').matches;
}

/** Aplica o tema e devolve se ficou escuro. No celular só troca a paleta ativa (sem efeitos fora). */
export function aplicarTema(modo: ModoTema): boolean {
  const escuroAtivo = modo === 'escuro' || (modo === 'automatico' && sistemaEscuro());
  escuroAtivoAgora = escuroAtivo;
  if (!naWeb || typeof document === 'undefined') return escuroAtivo;
  const paleta = escuroAtivo ? escuro : claro;
  const raiz = document.documentElement;
  for (const [k, v] of Object.entries(paleta)) raiz.style.setProperty(`--leme-${k}`, v);
  raiz.style.colorScheme = escuroAtivo ? 'dark' : 'light';
  try {
    // Guardado à parte para o tema certo aparecer já no primeiro desenho da página.
    window.localStorage.setItem(CHAVE_TEMA, modo);
  } catch {}
  return escuroAtivo;
}

// Aplica o tema salvo assim que o módulo carrega (evita piscar claro antes do escuro).
if (naWeb && typeof window !== 'undefined') {
  let salvo: ModoTema = 'claro';
  try {
    salvo = (window.localStorage.getItem(CHAVE_TEMA) as ModoTema) || 'claro';
  } catch {}
  aplicarTema(salvo);
}

export const fontes = {
  titulo: 'PlusJakartaSans_800ExtraBold',
  tituloMedio: 'PlusJakartaSans_800ExtraBold',
  texto: 'PlusJakartaSans_400Regular',
  textoMedio: 'PlusJakartaSans_400Regular',
  textoForte: 'PlusJakartaSans_600SemiBold',
  textoNegrito: 'PlusJakartaSans_800ExtraBold',
} as const;

export const espaco = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 32,
  xxxl: 40,
} as const;

// 8 em botões e campos, 0 em listas e blocos de cor, 16 só em folhas que sobem do rodapé.
export const raio = {
  sm: 8,
  md: 8,
  lg: 0,
  folha: 16,
  pilula: 999, // só para círculos (radio, pontos)
} as const;

// Área mínima de toque (acessibilidade).
export const TOQUE_MIN = 44;

// Números sempre com algarismos de largura fixa.
export const numeros = { fontVariant: ['tabular-nums'] as ('tabular-nums')[] };

export const tipo = criarEstilos(() => ({
  display: { fontFamily: fontes.titulo, fontSize: 30, lineHeight: 36, color: cores.texto, letterSpacing: -0.5 },
  h1: { fontFamily: fontes.titulo, fontSize: 26, lineHeight: 32, color: cores.texto, letterSpacing: -0.4 },
  h2: { fontFamily: fontes.titulo, fontSize: 19, lineHeight: 25, color: cores.texto, letterSpacing: -0.2 },
  h3: { fontFamily: fontes.textoForte, fontSize: 16, lineHeight: 22, color: cores.texto },
  corpo: { fontFamily: fontes.texto, fontSize: 15, lineHeight: 22, color: cores.texto },
  apoio: { fontFamily: fontes.texto, fontSize: 13, lineHeight: 19, color: cores.neblina },
  rotulo: { fontFamily: fontes.textoForte, fontSize: 11, lineHeight: 16, color: cores.neblina, letterSpacing: 0.9, textTransform: 'uppercase' as const },
  link: { fontFamily: fontes.textoForte, fontSize: 15, lineHeight: 22, color: cores.mare },
  numero: { fontFamily: fontes.titulo, fontSize: 40, lineHeight: 44, color: cores.texto, letterSpacing: -1, fontVariant: ['tabular-nums'] as ('tabular-nums')[] },
}));
