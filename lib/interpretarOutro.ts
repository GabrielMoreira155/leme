/*
 * INTERPRETAR O TEXTO DO "OUTRO"
 * ------------------------------------------------------------------
 * Recebe o que a pessoa escreveu e devolve o que fazer com isso:
 *   - risco:          frase ligada a se machucar ou não querer viver (data/risco.ts). Vai para o Apoio.
 *   - tema_existente: bate com um tema da lista principal (ex.: "tigrinho" vira Apostas).
 *   - novo_tema:      bate com um tema novo fora da lista (ex.: "videogame" vira Jogos), ou, sem temaId,
 *                     não foi reconhecido e segue para o tema personalizado (3 perguntas).
 *
 * PREPARADO PARA IA
 * O resto do app só conhece a função interpretarOutro() e o tipo Interpretacao. Hoje quem responde é o
 * catálogo de vícios (data/vicios.ts) somado aos sinônimos por tema (data/sinonimos.ts). Para trocar por uma classificação com IA, basta criar outro objeto que
 * siga a interface Interpretador e apontar `interpretadorAtivo` para ele. A função já é assíncrona por
 * isso: uma chamada de rede encaixa sem mudar a ficha. A checagem de risco deve continuar acontecendo
 * antes, no próprio aparelho, mesmo com IA.
 */

import { TERMOS_RISCO } from '@/data/risco';
import { SINONIMOS } from '@/data/sinonimos';
import { IdTema, temaPorId } from '@/data/temas';
import { VICIOS } from '@/data/vicios';
import { contem, Entrada, melhorEntrada, normalizar } from './reconhecer';

export { normalizar };

export type Interpretacao = {
  tipo: 'tema_existente' | 'novo_tema' | 'risco';
  temaId?: IdTema;
  /** Nome do vício reconhecido no catálogo (data/vicios.ts), quando houver: "cocaína", "tigrinho"... */
  vicio?: string;
  /** 0 a 1. Termo específico encontrado: alto. Só termos genéricos: médio. Nada: 0. */
  confianca: number;
};

export interface Interpretador {
  interpretar(texto: string): Promise<Interpretacao>;
}

export function temRisco(texto: string): boolean {
  const t = normalizar(texto);
  return TERMOS_RISCO.some((termo) => contem(t, termo));
}

// Catálogo primeiro (tem nome do vício), depois os sinônimos por tema (frases de emoção e de hábito).
// Em empate de peso, vale o catálogo, que é mais específico.
type Achado = { tema?: IdTema; vicio?: string };
const ENTRADAS: Entrada<Achado>[] = [
  ...VICIOS.map((v) => ({ termos: v.termos, dado: { tema: v.tema, vicio: v.nome } })),
  ...(Object.entries(SINONIMOS) as [IdTema, string[]][]).map(([tema, termos]) => ({ termos, dado: { tema } })),
];

export const interpretadorDicionario: Interpretador = {
  async interpretar(texto) {
    if (temRisco(texto)) return { tipo: 'risco', confianca: 1 };
    const achado = melhorEntrada(texto, ENTRADAS);
    if (!achado) return { tipo: 'novo_tema', confianca: 0 };
    const { tema, vicio } = achado.dado;
    const confianca = achado.forte ? 0.9 : 0.6;
    // Vício conhecido sem tema próprio no app: reconhecido pelo nome, segue para o personalizado.
    if (!tema) return { tipo: 'novo_tema', vicio, confianca };
    return { tipo: temaPorId(tema).principal ? 'tema_existente' : 'novo_tema', temaId: tema, vicio, confianca };
  },
};

// Troque aqui por um interpretador com IA no futuro.
const interpretadorAtivo: Interpretador = interpretadorDicionario;

export function interpretarOutro(texto: string): Promise<Interpretacao> {
  return interpretadorAtivo.interpretar(texto);
}
