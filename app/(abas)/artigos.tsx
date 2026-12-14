import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Cartao, Chip, Icone, Texto } from '@/components';
import { ARTIGOS, Artigo, RODAPE_ARTIGOS } from '@/data/artigos';
import { useEstado } from '@/lib/estado';
import { chavePerfil, perfilDoEstado, recomendadorLocal, recomendarConteudos, Recomendacao } from '@/lib/recomendar';
import { cores, criarEstilos, espaco, raio } from '@/theme';

const UM_DIA = 24 * 60 * 60 * 1000;

function CartaoConteudo({ c, lido, motivo }: { c: Artigo; lido: boolean; motivo?: string }) {
  const entrevista = c.tipo === 'entrevista';
  return (
    <Cartao
      onPress={() => router.push({ pathname: '/artigo/[id]', params: { id: c.id } })}
      acessibilidade={`${entrevista ? 'Entrevista' : 'Artigo'}: ${c.titulo}. ${c.minutos} minutos${lido ? ', já lido' : ''}`}
      style={{ gap: espaco.xs }}
    >
      <View style={estilos.meta}>
        <Icone nome={entrevista ? 'conversa' : 'livro'} size={16} cor={cores.neblina} />
        <Texto v="rotulo">
          {entrevista ? 'ENTREVISTA' : 'ARTIGO'} · {c.minutos} MIN
        </Texto>
        {lido ? (
          <View style={estilos.lido}>
            <Icone nome="check" size={14} cor={cores.mare} />
            <Texto v="rotulo" style={{ color: cores.mare }}>
              LIDO
            </Texto>
          </View>
        ) : (
          <Texto v="rotulo" style={{ color: cores.mare, marginLeft: 'auto' }}>
            +10 XP
          </Texto>
        )}
      </View>
      <Texto v="h3" style={{ fontSize: 17 }}>
        {c.titulo}
      </Texto>
      <Texto v="apoio">{c.resumo}</Texto>
      <Texto v="apoio" style={{ fontSize: 12 }}>
        {c.fonte} · {c.publicadoEm.slice(0, 4)}
      </Texto>
      {motivo && (
        <View style={estilos.motivo}>
          <Texto v="apoio" style={{ flex: 1, color: cores.mare, fontSize: 13 }}>
            {motivo}
          </Texto>
        </View>
      )}
    </Cartao>
  );
}

export default function Artigos() {
  const { estado, atualizar } = useEstado();
  const [filtro, setFiltro] = useState<'todos' | 'artigo' | 'entrevista'>('todos');
  const [buscando, setBuscando] = useState(false);
  const perfil = useMemo(() => perfilDoEstado(estado), [estado]);
  const chave = perfil ? chavePerfil(perfil) : null;
  const guardada = estado.recomendacao;
  const valida = !!guardada && guardada.chave === chave && Date.now() - new Date(guardada.em).getTime() < UM_DIA;
  const [local, setLocal] = useState<Recomendacao | null>(null);

  // Recomendações: mostra as regras locais na hora e troca pela escolha da IA quando ela responder.
  useEffect(() => {
    if (!perfil || !chave || valida) return;
    let ativo = true;
    recomendadorLocal.recomendar(perfil, ARTIGOS).then((r) => ativo && setLocal(r));
    setBuscando(true);
    recomendarConteudos(perfil)
      .then((resultado) => {
        if (!ativo) return;
        atualizar((e) => ({ ...e, recomendacao: { chave, em: new Date().toISOString(), resultado } }));
      })
      .finally(() => ativo && setBuscando(false));
    return () => {
      ativo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave, valida]);

  const rec = valida ? guardada!.resultado : local;
  const recomendados = (rec?.itens ?? [])
    .map((i) => ({ c: ARTIGOS.find((a) => a.id === i.id), motivo: i.motivo }))
    .filter((x): x is { c: Artigo; motivo: string } => !!x.c);
  const idsRecomendados = new Set(recomendados.map((r) => r.c.id));
  const demais = ARTIGOS.filter((a) => !idsRecomendados.has(a.id) && (filtro === 'todos' || a.tipo === filtro));

  return (
    <ScrollView contentContainerStyle={estilos.conteudo}>
      <Texto v="h1">Artigos</Texto>
      <Texto v="apoio">
        Artigos e entrevistas de verdade, abertos para qualquer pessoa ler. A gente resume e indica, e o texto completo abre no site da
        fonte. A primeira leitura de cada um vale +10 XP e nunca gasta energia.
      </Texto>

      {rec && recomendados.length > 0 && (
        <View style={{ gap: espaco.md }}>
          <View style={estilos.paraVoce}>
            <View style={estilos.linha}>
              <Texto v="rotulo" style={{ flex: 1 }}>
                Para você
              </Texto>
              <Texto v="rotulo">{rec.origem === 'ia' ? 'Escolhido com IA' : 'Pelo seu perfil'}</Texto>
            </View>
            <Texto v="corpo" style={{ fontSize: 15 }}>
              {rec.mensagem}
            </Texto>
            {buscando && rec.origem === 'local' && (
              <Texto v="apoio" style={{ fontSize: 12 }}>
                Ajustando as recomendações...
              </Texto>
            )}
          </View>
          <View style={estilos.lista}>
            {recomendados.map(({ c, motivo }) => (
              <CartaoConteudo key={c.id} c={c} lido={estado.artigosLidos.includes(c.id)} motivo={motivo} />
            ))}
          </View>
        </View>
      )}

      <Texto v="rotulo" style={{ marginTop: espaco.xl }}>
        Todos os conteúdos
      </Texto>
      <View style={estilos.chips} accessibilityRole="radiogroup">
        <Chip rotulo="Todos" selecionado={filtro === 'todos'} onPress={() => setFiltro('todos')} />
        <Chip rotulo="Artigos" selecionado={filtro === 'artigo'} onPress={() => setFiltro('artigo')} />
        <Chip rotulo="Entrevistas" selecionado={filtro === 'entrevista'} onPress={() => setFiltro('entrevista')} />
      </View>
      <View style={estilos.lista}>
        {demais.map((c) => (
          <CartaoConteudo key={c.id} c={c} lido={estado.artigosLidos.includes(c.id)} />
        ))}
      </View>

      <Texto v="apoio" style={{ fontSize: 12, marginTop: espaco.sm }}>
        {RODAPE_ARTIGOS}
      </Texto>
    </ScrollView>
  );
}

const estilos = criarEstilos(() => ({
  conteudo: { padding: espaco.xl, gap: espaco.md, paddingBottom: espaco.xxxl },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  lido: { flexDirection: 'row', alignItems: 'center', gap: 4, marginLeft: 'auto' },
  linha: { flexDirection: 'row', alignItems: 'center', gap: espaco.sm },
  paraVoce: { gap: espaco.sm, marginTop: espaco.lg },
  lista: { borderTopWidth: 1, borderTopColor: cores.linha },
  motivo: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.sm },
}));
