/*
 * RECONHECER TEXTO LIVRE
 * Funções puras, sem dependências do app, para dar para testar com `npm test`.
 * Usadas por lib/interpretarOutro.ts com o catálogo (data/vicios.ts) e os sinônimos (data/sinonimos.ts).
 */

// Minúsculas, sem acento, sem pontuação e com espaços simples.
export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Procura o termo como palavra inteira (ou começo de palavra, se terminar em *).
export function contem(textoNormal: string, termo: string): boolean {
  const prefixo = termo.endsWith('*');
  const base = prefixo ? termo.slice(0, -1) : termo;
  const escapado = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(^|\\s)${escapado}${prefixo ? '' : '(\\s|$)'}`);
  return re.test(textoNormal);
}

export type Entrada<T> = { termos: string[]; dado: T };

/**
 * Devolve a entrada que mais pesa no texto. Termos específicos pesam o triplo dos genéricos (~),
 * e termos longos pesam mais que curtos. Em empate, vale a que vem antes na lista.
 */
export function melhorEntrada<T>(texto: string, entradas: Entrada<T>[]): { dado: T; peso: number; forte: boolean } | null {
  const t = normalizar(texto);
  let melhor: { dado: T; peso: number; forte: boolean } | null = null;
  for (const e of entradas) {
    let peso = 0;
    let forte = false;
    for (const bruto of e.termos) {
      const fraco = bruto.startsWith('~');
      const termo = fraco ? bruto.slice(1) : bruto;
      if (!contem(t, termo)) continue;
      peso += termo.replace('*', '').length * (fraco ? 1 : 3);
      if (!fraco) forte = true;
    }
    if (peso > 0 && (!melhor || peso > melhor.peso)) melhor = { dado: e.dado, peso, forte };
  }
  return melhor;
}
