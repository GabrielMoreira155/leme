// Rota da Vercel: POST /api/recomendar
// Recebe o perfil (sem dados pessoais) e o catálogo de conteúdos, e pede ao Claude para escolher os
// mais úteis e explicar por quê. Só funciona com ANTHROPIC_API_KEY configurada no projeto da Vercel;
// sem ela, devolve 503 e o app usa as regras locais (lib/recomendar.ts).

import Anthropic from '@anthropic-ai/sdk';

type ItemCatalogo = { id: string; tipo: string; titulo: string; resumo: string; temas: string[] };
type Perfil = { temaNome: string; cuidadosNomes: string[]; rota: string; humorRecente: string | null };

const ORIGENS_PERMITIDAS = [/^https:\/\/leme-[a-z0-9-]+\.vercel\.app$/, /^http:\/\/localhost(:\d+)?$/];

const ESQUEMA = {
  type: 'object',
  properties: {
    mensagem: { type: 'string' },
    itens: {
      type: 'array',
      items: {
        type: 'object',
        properties: { id: { type: 'string' }, motivo: { type: 'string' } },
        required: ['id', 'motivo'],
        additionalProperties: false,
      },
    },
  },
  required: ['mensagem', 'itens'],
  additionalProperties: false,
};

const SISTEMA = `Você escolhe leituras e entrevistas para uma pessoa que usa o Leme, um app de saúde mental para hábitos que pesam e vícios.
Regras:
- Escolha de 3 a 4 itens, SÓ entre os ids do catálogo enviado. Nunca invente conteúdo.
- Ordene do mais útil para o perfil ao menos útil.
- "mensagem": 1 ou 2 frases curtas de abertura, acolhedoras, em português do Brasil, falando com a pessoa por "você".
- "motivo": uma frase curta para cada item, dizendo por que ele ajuda essa pessoa.
- Tom de parceiro de viagem: calmo, sem culpa, sem cobrança, sem prometer cura, sem diagnóstico. Nunca use a palavra "viciado".
- Não use travessão nem hífen para separar frases.`;

function texto(v: unknown, max: number): string {
  return typeof v === 'string' ? v.slice(0, max) : '';
}

export async function POST(request: Request): Promise<Response> {
  const origem = request.headers.get('origin');
  if (origem && !ORIGENS_PERMITIDAS.some((r) => r.test(origem))) {
    return Response.json({ erro: 'origem não permitida' }, { status: 403 });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ erro: 'IA não configurada' }, { status: 503 });
  }

  let corpo: { perfil?: Perfil; catalogo?: ItemCatalogo[] };
  try {
    corpo = await request.json();
  } catch {
    return Response.json({ erro: 'corpo inválido' }, { status: 400 });
  }

  // Limita o que entra: só campos esperados, curtos, e no máximo 40 itens.
  const catalogo = (corpo.catalogo ?? []).slice(0, 40).map((c) => ({
    id: texto(c.id, 40),
    tipo: texto(c.tipo, 20),
    titulo: texto(c.titulo, 120),
    resumo: texto(c.resumo, 200),
    temas: Array.isArray(c.temas) ? c.temas.slice(0, 20).map((t) => texto(t, 30)) : [],
  }));
  const p = corpo.perfil;
  if (!p || catalogo.length === 0) return Response.json({ erro: 'dados faltando' }, { status: 400 });
  const perfil = {
    tema: texto(p.temaNome, 60),
    quer_cuidar: Array.isArray(p.cuidadosNomes) ? p.cuidadosNomes.slice(0, 13).map((c) => texto(c, 40)) : [],
    rota: texto(p.rota, 20),
    humor_recente: p.humorRecente ? texto(p.humorRecente, 20) : null,
  };

  const client = new Anthropic();
  try {
    const resposta = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 16000,
      // Se o modelo recusar por política, a própria API tenta de novo num modelo de reserva.
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      // Tarefa curta de escolher e explicar: esforço baixo responde rápido.
      output_config: { effort: 'low', format: { type: 'json_schema', schema: ESQUEMA } },
      system: SISTEMA,
      messages: [
        {
          role: 'user',
          content: `Perfil (sem dados pessoais):\n${JSON.stringify(perfil)}\n\nCatálogo:\n${JSON.stringify(catalogo)}`,
        },
      ],
    });

    if (resposta.stop_reason === 'refusal') return Response.json({ erro: 'recusado' }, { status: 502 });
    const bloco = resposta.content.find((b) => b.type === 'text');
    if (!bloco || bloco.type !== 'text') return Response.json({ erro: 'sem resposta' }, { status: 502 });

    const dados = JSON.parse(bloco.text) as { mensagem: string; itens: { id: string; motivo: string }[] };
    const ids = new Set(catalogo.map((c) => c.id));
    const itens = dados.itens.filter((i) => ids.has(i.id)).slice(0, 4);
    return Response.json({ mensagem: dados.mensagem, itens });
  } catch (erro) {
    if (erro instanceof Anthropic.RateLimitError) return Response.json({ erro: 'limite de uso' }, { status: 429 });
    if (erro instanceof Anthropic.APIError) return Response.json({ erro: `erro da API (${erro.status})` }, { status: 502 });
    return Response.json({ erro: 'falha ao recomendar' }, { status: 500 });
  }
}
