/*
 * RECOMENDAÇÕES DA ABA ARTIGOS
 * ------------------------------------------------------------------
 * Escolhe, do catálogo (data/artigos.ts), os artigos e entrevistas mais úteis para o perfil da
 * pessoa, com uma mensagem de abertura e o motivo de cada escolha.
 *
 * Dois caminhos, com a mesma interface (Recomendador):
 *   - IA: a rota /api/recomendar (na Vercel) pede ao Claude para escolher e explicar. Só é usada
 *     quando a chave da Anthropic está configurada no servidor.
 *   - Local: regras simples por tema e "o que quer cuidar". Sempre funciona, inclusive sem internet.
 * A IA só escolhe itens que já existem no catálogo: ela não escreve artigos nem entrevistas.
 *
 * Privacidade: para a IA vão só o nome do tema, o que a pessoa quer cuidar (as opções da lista,
 * nunca o texto livre), a rota e o humor recente. Nada de apelido, e-mail, CPF ou texto do "Outro".
 */

import { Platform } from 'react-native';
import { ARTIGOS, Artigo } from '@/data/artigos';
import { cuidadoPorId } from '@/data/cuidados';
import type { Estado } from './estado';
import { temaDaFicha } from './tema';

export type PerfilConteudo = {
  tema: string;
  temaNome: string;
  cuidados: string[];
  cuidadosNomes: string[];
  rota: string;
  humorRecente: string | null;
};

export type Recomendacao = {
  mensagem: string;
  itens: { id: string; motivo: string }[];
  origem: 'ia' | 'local';
};

export interface Recomendador {
  recomendar(perfil: PerfilConteudo, catalogo: Artigo[]): Promise<Recomendacao>;
}

const NOMES_HUMOR: Record<string, string> = {
  bem: 'bem',
  ansiedade: 'com ansiedade',
  tristeza: 'com tristeza',
  irritacao: 'com irritação',
  cansaco: 'com cansaço',
  vontade: 'com vontade forte',
};

// Conteúdos que ajudam em cada humor do check-in.
const TEMA_DO_HUMOR: Record<string, string> = { ansiedade: 'ansiedade', tristeza: 'tristeza', irritacao: 'raiva', vontade: 'apostas' };

export function perfilDoEstado(estado: Estado): PerfilConteudo | null {
  if (!estado.ficha) return null;
  const tema = temaDaFicha(estado.ficha);
  const cuidados = estado.ficha.cuidar.filter((c) => c !== 'livre');
  const humor = [...estado.humor].sort((a, b) => (a.data < b.data ? 1 : -1))[0]?.valor ?? null;
  return {
    tema: tema.id,
    temaNome: tema.nome,
    cuidados,
    cuidadosNomes: cuidados.map((c) => cuidadoPorId(c).nome),
    rota: estado.plano?.nivel ?? 'leve',
    humorRecente: humor && NOMES_HUMOR[humor] ? humor : null,
  };
}

// Chave para saber se a recomendação guardada ainda vale para este perfil.
export function chavePerfil(p: PerfilConteudo): string {
  return [p.tema, p.cuidados.join(','), p.rota, p.humorRecente ?? ''].join('|');
}

export const recomendadorLocal: Recomendador = {
  async recomendar(perfil, catalogo) {
    const pontuados = catalogo.map((c) => {
      let pontos = 0;
      let motivo = 'Vale para qualquer momento da viagem.';
      if (c.temas.includes(perfil.tema)) {
        pontos += 10;
        motivo = `Porque você está cuidando de ${perfil.temaNome.toLowerCase()}.`;
      }
      const cuidadoEmComum = (c.cuidados ?? []).find((x) => perfil.cuidados.includes(x));
      if (cuidadoEmComum) {
        pontos += 3;
        if (pontos < 10) motivo = `Ligado ao que você quer cuidar: ${cuidadoPorId(cuidadoEmComum as never).nome.toLowerCase()}.`;
      }
      const temaHumor = perfil.humorRecente ? TEMA_DO_HUMOR[perfil.humorRecente] : null;
      if (temaHumor && c.temas.includes(temaHumor)) {
        pontos += 4;
        if (pontos < 10) motivo = `Porque você contou que está ${NOMES_HUMOR[perfil.humorRecente!]}.`;
      }
      if (c.temas.includes('todos')) pontos += 1;
      if (c.tipo === 'entrevista') pontos += 0.5;
      return { c, pontos, motivo };
    });
    const itens = pontuados
      .filter((x) => x.pontos > 0)
      .sort((a, b) => b.pontos - a.pontos)
      .slice(0, 4)
      .map((x) => ({ id: x.c.id, motivo: x.motivo }));
    return {
      mensagem: `Separamos leituras e entrevistas para quem está cuidando de ${perfil.temaNome.toLowerCase()}. Comece pela que chamar mais a sua atenção.`,
      itens,
      origem: 'local',
    };
  },
};

// Endereço da rota de IA. No navegador, o próprio site; no celular, o site publicado.
const URL_API =
  Platform.OS === 'web' ? '/api/recomendar' : `${process.env.EXPO_PUBLIC_SITE_URL ?? 'https://leme-mauve.vercel.app'}/api/recomendar`;

export const recomendadorIA: Recomendador = {
  async recomendar(perfil, catalogo) {
    const controle = new AbortController();
    const prazo = setTimeout(() => controle.abort(), 20000);
    try {
      const resposta = await fetch(URL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          perfil,
          catalogo: catalogo.map((c) => ({ id: c.id, tipo: c.tipo, titulo: c.titulo, resumo: c.resumo, temas: c.temas })),
        }),
        signal: controle.signal,
      });
      if (!resposta.ok) throw new Error(`status ${resposta.status}`);
      const dados = (await resposta.json()) as { mensagem?: string; itens?: { id: string; motivo: string }[] };
      const ids = new Set(catalogo.map((c) => c.id));
      const itens = (dados.itens ?? []).filter((i) => ids.has(i.id) && typeof i.motivo === 'string').slice(0, 4);
      if (!dados.mensagem || itens.length === 0) throw new Error('resposta vazia');
      return { mensagem: dados.mensagem, itens, origem: 'ia' };
    } finally {
      clearTimeout(prazo);
    }
  },
};

// Tenta a IA e cai para as regras locais se ela não estiver disponível (sem chave, sem rede, erro).
export async function recomendarConteudos(perfil: PerfilConteudo): Promise<Recomendacao> {
  try {
    return await recomendadorIA.recomendar(perfil, ARTIGOS);
  } catch {
    return recomendadorLocal.recomendar(perfil, ARTIGOS);
  }
}
