// Identidade visual do Leme.
// Proporção: muita areia e oceano, turquesa para celebrar, coral só onde a pessoa precisa agir.
// Não existe cor de erro. Tropeço não é falha.

import { Platform } from 'react-native';

// Paleta do tema claro (o padrão).
const claro = {
  oceano: '#123A5A', // cor principal e fundos fortes
  texto: '#123A5A', // texto principal (igual ao oceano no tema claro)
  coral: '#F2795B', // ação, botões principais
  textoCoral: '#2B1D02', // texto sobre coral
  turquesa: '#3FB8AF', // progresso, conquistas e o símbolo
  mare: '#1F7A72', // turquesa para textos e links (contraste 4.5:1 sobre areia)
  areia: '#F8F1E4', // fundo padrão
  neblina: '#4F6478', // textos de apoio

  // apoio derivado da paleta
  branco: '#FFFFFF',
  cartao: '#FFFCF6',
  linha: '#E6DCCB',
  areiaEscura: '#EFE5D3',
  oceanoClaro: '#1C4C72',
  turquesaSuave: '#DDF2EF',
  coralSuave: '#FCE4DC',
  tugaPele: '#5CC2B0',
  tugaCasco: '#2E8C7E',
  tugaLinha: '#226D62',
  fundoWeb: '#081A29', // fora da moldura de celular no navegador
};

type Paleta = Record<keyof typeof claro, string>;

// Modo noturno: mar à noite. Texto claro, cartões em azul profundo, turquesa e coral iguais.
// Contrastes de texto acima de 4.5:1 sobre o fundo.
const escuro: Paleta = {
  ...claro,
  oceano: '#174C74',
  texto: '#E9EFF4',
  mare: '#5FD0C6',
  areia: '#0C1A26',
  neblina: '#A7B6C4',
  cartao: '#13263A',
  linha: '#2A3E52',
  areiaEscura: '#1A2E42',
  oceanoClaro: '#24597F',
  turquesaSuave: '#123B3D',
  coralSuave: '#3D2620',
  fundoWeb: '#03090F',
};

export type ModoTema = 'claro' | 'escuro' | 'automatico';

// No navegador, cada cor vira uma variável CSS (var(--leme-areia)). Trocar o tema só troca os valores,
// sem recarregar nada. No celular, o protótipo usa o tema claro: o modo noturno nativo pede trocar os
// estilos fixos por estilos que leem o tema na hora (ver README).
const naWeb = Platform.OS === 'web';
export const temaEscuroDisponivel = naWeb;

export const cores: Paleta = naWeb
  ? (Object.fromEntries(Object.entries(claro).map(([k, v]) => [k, `var(--leme-${k}, ${v})`])) as Paleta)
  : claro;

const CHAVE_TEMA = '@leme/tema';

function sistemaEscuro() {
  return naWeb && typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-color-scheme: dark)').matches;
}

export function aplicarTema(modo: ModoTema) {
  if (!naWeb || typeof document === 'undefined') return;
  const escuroAtivo = modo === 'escuro' || (modo === 'automatico' && sistemaEscuro());
  const paleta = escuroAtivo ? escuro : claro;
  const raiz = document.documentElement;
  for (const [k, v] of Object.entries(paleta)) raiz.style.setProperty(`--leme-${k}`, v);
  raiz.style.colorScheme = escuroAtivo ? 'dark' : 'light';
  try {
    // Guardado à parte para o tema certo aparecer já no primeiro desenho da página.
    window.localStorage.setItem(CHAVE_TEMA, modo);
  } catch {}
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
  titulo: 'Sora_800ExtraBold',
  tituloMedio: 'Sora_700Bold',
  texto: 'Figtree_400Regular',
  textoMedio: 'Figtree_500Medium',
  textoForte: 'Figtree_600SemiBold',
  textoNegrito: 'Figtree_700Bold',
} as const;

export const espaco = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const raio = {
  sm: 10,
  md: 16,
  lg: 22,
  pilula: 999,
} as const;

// Área mínima de toque (acessibilidade).
export const TOQUE_MIN = 44;

export const tipo = {
  display: { fontFamily: fontes.titulo, fontSize: 30, lineHeight: 38, color: cores.texto },
  h1: { fontFamily: fontes.titulo, fontSize: 24, lineHeight: 31, color: cores.texto },
  h2: { fontFamily: fontes.tituloMedio, fontSize: 19, lineHeight: 26, color: cores.texto },
  h3: { fontFamily: fontes.tituloMedio, fontSize: 16, lineHeight: 22, color: cores.texto },
  corpo: { fontFamily: fontes.texto, fontSize: 16, lineHeight: 24, color: cores.texto },
  apoio: { fontFamily: fontes.texto, fontSize: 14, lineHeight: 20, color: cores.neblina },
  rotulo: { fontFamily: fontes.textoForte, fontSize: 13, lineHeight: 18, color: cores.neblina, letterSpacing: 0.3 },
  link: { fontFamily: fontes.textoForte, fontSize: 15, lineHeight: 22, color: cores.mare },
} as const;
