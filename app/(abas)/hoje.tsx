import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { BarraProgresso, Botao, Chip, Icone, NomeIcone, Texto, Tuga } from '@/components';
import { CartaoGanhos } from '@/components/CartaoGanhos';
import { useEnergiaAtual } from '@/components/Energia';
import { Secao } from '@/components/Secao';
import { MapaRota } from '@/components/MapaRota';
import { PerguntaDoDia } from '@/components/PerguntaDoDia';
import { diasDaSemana, diasSemanaAnterior, ENERGIA_MAX, hoje, Humor, nivelXP, temSemanaCompleta, TITULOS_NIVEL, useEstado, XP_POR_NIVEL } from '@/lib/estado';
import { diasMeta, MISSAO_RECOMECO, missoesDoDia, textoMeta } from '@/lib/plano';
import { focoDaFicha, momentoDoTema, temaDaFicha } from '@/lib/tema';
import { tocarSininho, vibrarSucesso } from '@/lib/som';
import { cores, criarEstilos, espaco, fontes, raio } from '@/theme';

const XP_MISSAO = 20;
const XP_QUEST = 50;
const LETRAS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];

const QUESTS = [
  'Mande uma mensagem de carinho para alguém, sem motivo nenhum.',
  'Escreva 3 coisas que deram certo hoje, mesmo pequenas.',
  'Saia para olhar o céu por 2 minutos.',
  'Arrume um cantinho da casa por 10 minutos.',
];

// Check-in de 1 toque. Cada estado leva a uma ajuda que faz sentido para ele.
const HUMORES: { id: Humor; nome: string; icone: NomeIcone; resposta?: string }[] = [
  { id: 'bem', nome: 'Bem', icone: 'sol' },
  { id: 'ansiedade', nome: 'Ansiedade', icone: 'onda', resposta: 'A ansiedade sobe e desce. Uns minutos de respiração ajudam o corpo a baixar o volume.' },
  { id: 'tristeza', nome: 'Tristeza', icone: 'chuva', resposta: 'Dias pesados acontecem. Você não precisa passar por isso só.' },
  { id: 'irritacao', nome: 'Irritação', icone: 'raio', resposta: 'Antes de responder ou agir, dá para baixar a temperatura com a respiração.' },
  { id: 'cansaco', nome: 'Cansaço', icone: 'nuvem', resposta: 'Cansaço deixa tudo mais difícil. Pegue leve hoje: uma missão já conta.' },
  { id: 'vontade', nome: 'Vontade forte', icone: 'boia', resposta: 'A vontade é uma onda: ela passa. Use o botão acima e atravesse com a gente.' },
];

export default function Hoje() {
  const { estado, atualizar, ganharXP, mostrarAviso } = useEstado();
  const [questAberta, setQuestAberta] = useState(false);
  const { atual: energiaAtual, recarga } = useEnergiaAtual(estado.energia, estado.energiaRecargaEm);
  const { ficha, plano } = estado;
  if (!ficha || !plano) return <Redirect href="/" />;

  const tema = temaDaFicha(ficha);
  const foco = focoDaFicha(ficha);
  const momento = momentoDoTema(tema, estado.modoDiscreto);
  const { nivel, noNivel } = nivelXP(estado.xp);
  const titulo = TITULOS_NIVEL[Math.min(nivel - 1, TITULOS_NIVEL.length - 1)];
  const semana = diasDaSemana();
  const hojeStr = hoje();
  const cuidadosSemana = semana.filter((d) => estado.diasCuidados.includes(d)).length;
  const meta = diasMeta(plano.degrau, ficha);

  const missoes = missoesDoDia(ficha);
  const feitas = estado.missoes.feitas;
  const todasFeitas = missoes.every((m) => feitas.includes(m.id));
  const recomecoAtivo = estado.recomeco === hojeStr;
  const questFeitaHoje = estado.questFeita === hojeStr;
  const quest = QUESTS[Math.floor(Date.now() / 86400000) % QUESTS.length];
  const humorHoje = estado.humor.find((h) => h.data === hojeStr)?.valor;
  const humorEscolhido = HUMORES.find((h) => h.id === humorHoje);

  function concluirMissao(id: string) {
    if (feitas.includes(id)) return;
    atualizar((e) => ({ ...e, missoes: { data: hojeStr, feitas: [...e.missoes.feitas, id] } }));
    vibrarSucesso();
    tocarSininho(estado.somLigado);
    const vaiCompletar = missoes.every((m) => m.id === id || feitas.includes(m.id)) && missoes.some((m) => m.id === id);
    ganharXP(XP_MISSAO, vaiCompletar ? 'quest secreta liberada' : 'missão feita');
  }

  function concluirQuest() {
    atualizar((e) => ({ ...e, questFeita: hojeStr }));
    vibrarSucesso();
    tocarSininho(estado.somLigado);
    ganharXP(XP_QUEST, 'quest secreta');
  }

  function registrarHumor(valor: Humor) {
    atualizar((e) => ({ ...e, humor: [...e.humor.filter((h) => h.data !== hojeStr), { data: hojeStr, valor }] }));
    mostrarAviso('Anotado. Obrigado por contar.');
  }

  const semanaCompleta = temSemanaCompleta(estado);
  const feitosMeta = Math.min(cuidadosSemana, meta);

  return (
    <ScrollView contentContainerStyle={estilos.conteudo} style={{ backgroundColor: cores.areia }}>
      {/* Topo oceano: nome, nível, XP e os números da semana */}
      <View style={estilos.topo}>
        <Texto v="h1" style={{ color: cores.branco }}>
          Oi, {ficha.apelido}
        </Texto>
        <Texto style={estilos.sobre}>
          Nível {nivel} · {titulo}
        </Texto>
        {foco && <Texto style={[estilos.sobre, { fontFamily: fontes.texto }]}>Foco: {foco}</Texto>}

        <View style={[estilos.linhaEntre, { marginTop: espaco.xl }]}>
          <Texto style={estilos.sobrePequeno}>Experiência</Texto>
          <Texto style={estilos.sobrePequeno}>
            {noNivel} / {XP_POR_NIVEL} XP
          </Texto>
        </View>
        <View style={{ marginTop: espaco.sm }}>
          <BarraProgresso valor={noNivel / XP_POR_NIVEL} trilho="rgba(255,255,255,0.18)" rotulo={`Experiência: ${noNivel} de ${XP_POR_NIVEL}`} />
        </View>

        <View style={estilos.stats}>
          <Numero valor={String(cuidadosSemana)} rotulo={cuidadosSemana === 1 ? 'Dia cuidado na semana' : 'Dias cuidados na semana'} />
          <Numero
            valor={`${energiaAtual}/${ENERGIA_MAX}`}
            rotulo="Energia"
            leitor={`Energia: ${energiaAtual} de ${ENERGIA_MAX}${recarga ? `. Recarrega em ${recarga}` : ''}`}
            borda
          />
          {semanaCompleta ? (
            <Numero valor={String(diasSemanaAnterior(estado))} rotulo="Semana passada" borda />
          ) : (
            <Numero valor="1ª" rotulo="Semana de viagem" leitor="Sua primeira semana de viagem" borda />
          )}
        </View>

        {/* A semana em 7 marcas: turquesa nos dias cuidados */}
        <View style={estilos.semana} accessible accessibilityLabel={`${cuidadosSemana} dias cuidados nesta semana`}>
          {semana.map((d, i) => {
            const cuidado = estado.diasCuidados.includes(d);
            const ehHoje = d === hojeStr;
            return (
              <View key={d} style={{ flex: 1, gap: 6, alignItems: 'center' }}>
                <View style={[estilos.marcaDia, cuidado && { backgroundColor: cores.turquesa }, ehHoje && !cuidado && { backgroundColor: 'rgba(255,255,255,0.55)' }]} />
                <Texto style={[estilos.sobrePequeno, { fontSize: 11 }, ehHoje && { color: cores.branco }]}>{LETRAS[i]}</Texto>
              </View>
            );
          })}
        </View>
        {recarga && <Texto style={[estilos.sobrePequeno, { marginTop: espaco.md }]}>Energia recarrega em {recarga}</Texto>}
      </View>

      <View style={estilos.corpo}>
        {/* Botão de vontade: o único coral da tela */}
        <Pressable
          onPress={() => router.push('/fissura')}
          accessibilityRole="button"
          accessibilityLabel={momento.botao}
          accessibilityHint="Abre uma respiração guiada de poucos minutos"
          style={({ pressed }) => [estilos.fissura, pressed && { opacity: 0.85 }]}
        >
          <View style={{ flex: 1, gap: 2 }}>
            <Texto style={estilos.fissuraTitulo}>{momento.botao}</Texto>
            <Texto style={estilos.fissuraSub}>{momento.sub}</Texto>
          </View>
          <Icone nome="avancar" cor={cores.textoCoral} />
        </Pressable>

        {/* Check-in de humor */}
        <Secao titulo="Como você está agora">
          <View style={estilos.grade} accessibilityRole="radiogroup">
            {HUMORES.map((h) => (
              <View key={h.id} style={estilos.celula}>
                <Chip rotulo={h.nome} selecionado={humorHoje === h.id} onPress={() => registrarHumor(h.id)} />
              </View>
            ))}
          </View>
          {humorEscolhido?.resposta && (
            <View style={{ gap: espaco.xs, marginTop: espaco.xs }}>
              <Texto v="apoio" style={{ fontSize: 14, lineHeight: 20 }}>
                {humorEscolhido.resposta}
              </Texto>
              <View style={estilos.chips}>
                {humorHoje === 'vontade' ? (
                  <Link texto={momento.botao} onPress={() => router.push('/fissura')} />
                ) : humorHoje === 'cansaco' ? (
                  <Link texto="Ver atividades leves" onPress={() => router.push('/atividades')} />
                ) : (
                  <Link texto="Respirar um pouco" onPress={() => router.push({ pathname: '/fissura', params: { modo: 'respiracao' } })} />
                )}
                {(humorHoje === 'tristeza' || humorHoje === 'ansiedade') && <Link texto="Falar com alguém" onPress={() => router.push('/sessoes')} />}
              </View>
            </View>
          )}
          <PerguntaDoDia />
        </Secao>

        {/* Missões do dia, com a quest secreta no fim da lista */}
        <Secao titulo="Missões de hoje" direita={`+${XP_MISSAO} XP cada`}>
          <View style={estilos.lista}>
            {recomecoAtivo && (
              <ItemMissao
                texto={MISSAO_RECOMECO.texto}
                feita={feitas.includes(MISSAO_RECOMECO.id)}
                onPress={() => concluirMissao(MISSAO_RECOMECO.id)}
                destaque
              />
            )}
            {missoes.map((m) => (
              <ItemMissao key={m.id} texto={m.texto} feita={feitas.includes(m.id)} onPress={() => concluirMissao(m.id)} />
            ))}
            {!todasFeitas ? (
              <View style={estilos.linhaLista} accessible accessibilityLabel={`Quest secreta: complete as 3 missões de hoje para abrir. Vale ${XP_QUEST} XP.`}>
                <Icone nome="cadeado" cor={cores.sutil} />
                <Texto v="apoio" style={{ flex: 1, fontSize: 14 }}>
                  Quest secreta · abre com as 3 missões, +{XP_QUEST} XP
                </Texto>
              </View>
            ) : questFeitaHoje ? (
              <View style={estilos.linhaLista}>
                <View style={[estilos.caixa, estilos.caixaFeita]}>
                  <Icone nome="check" size={16} cor={cores.oceano} />
                </View>
                <View style={{ flex: 1 }}>
                  <Texto v="corpo">Quest concluída</Texto>
                  <Texto v="apoio">Dia completo. Amanhã tem outra esperando.</Texto>
                </View>
              </View>
            ) : questAberta ? (
              <View style={[estilos.linhaLista, { flexDirection: 'column', alignItems: 'stretch', gap: espaco.md, paddingVertical: espaco.xl }]}>
                <View style={{ alignItems: 'center' }}>
                  <Tuga pose="comemora" size={120} />
                </View>
                <Texto v="h2" style={{ textAlign: 'center' }}>
                  Quest secreta aberta
                </Texto>
                <Texto v="corpo" style={{ textAlign: 'center' }}>
                  {quest}
                </Texto>
                <Botao titulo={`Concluí · +${XP_QUEST} XP`} onPress={concluirQuest} />
              </View>
            ) : (
              <Pressable
                onPress={() => setQuestAberta(true)}
                accessibilityRole="button"
                accessibilityLabel="Abrir quest secreta"
                style={({ pressed }) => [estilos.linhaLista, pressed && { opacity: 0.6 }]}
              >
                <Icone nome="estrela" cor={cores.turquesa} />
                <Texto v="corpo" style={{ flex: 1, fontFamily: fontes.textoForte }}>
                  Quest secreta liberada
                </Texto>
                <Texto v="link">Abrir</Texto>
              </Pressable>
            )}
          </View>
        </Secao>

        {/* Meta da semana (temas de cuidado, como a relação com a comida, não têm meta de dias livres) */}
        {tema.semMetas ? (
          <Secao titulo="Uma rota de cuidado">
            <Texto v="corpo">
              Aqui não tem contagem de dias livres. Cuidar disso fica mais leve com a companhia de um psicólogo, e a primeira conversa é gratuita.
            </Texto>
            <Botao titulo="Conhecer as sessões" variante="contorno" onPress={() => router.push('/sessoes')} />
          </Secao>
        ) : (
          <Secao titulo="Meta da semana" direita={`Porto ${plano.semana + 1} de 4`}>
            <View accessible accessibilityLabel={`${feitosMeta} de ${meta} dias. Meta: ${textoMeta(plano.degrau, ficha)}`}>
              <Texto style={estilos.numeroGrande}>
                {feitosMeta}
                <Texto style={estilos.numeroDe}>/{meta}</Texto>
              </Texto>
              <Texto v="corpo" style={{ marginTop: espaco.xs }}>
                {textoMeta(plano.degrau, ficha)}
              </Texto>
            </View>
            <View style={{ marginTop: espaco.sm }}>
              <BarraProgresso valor={feitosMeta / meta} rotulo="Progresso da meta da semana" />
            </View>
            <Texto v="apoio">Cada semana cuidada é uma milha a mais.</Texto>
            <View style={{ marginTop: espaco.md }}>
              <MapaRota atual={plano.semana} />
            </View>
          </Secao>
        )}

        {/* Ganhos reais, personalizados pelo tema */}
        <View style={{ marginTop: espaco.lg }}>
          <CartaoGanhos />
        </View>

        <View style={[estilos.lista, { marginTop: espaco.lg }]}>
          <Pressable
            onPress={() => router.push('/tropeco')}
            accessibilityRole="button"
            accessibilityLabel="Tive um tropeço"
            style={({ pressed }) => [estilos.linhaLista, pressed && { opacity: 0.6 }]}
          >
            <View style={{ flex: 1 }}>
              <Texto v="corpo">Tive um tropeço</Texto>
              <Texto v="apoio">Tropeçar faz parte. Nada do que você construiu se perde.</Texto>
            </View>
            <Icone nome="avancar" cor={cores.sutil} />
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

function Numero({ valor, rotulo, leitor, borda }: { valor: string; rotulo: string; leitor?: string; borda?: boolean }) {
  return (
    <View style={[{ flex: 1 }, borda && estilos.statBorda]} accessible accessibilityLabel={leitor ?? `${valor} ${rotulo}`}>
      <Texto style={estilos.statNumero}>{valor}</Texto>
      <Texto style={[estilos.sobrePequeno, { fontSize: 11, lineHeight: 14, marginTop: 6, textTransform: 'uppercase', letterSpacing: 0.6 }]}>{rotulo}</Texto>
    </View>
  );
}

function Link({ texto, onPress }: { texto: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" hitSlop={8} style={({ pressed }) => [{ minHeight: 44, justifyContent: 'center' }, pressed && { opacity: 0.6 }]}>
      <Texto v="link">{texto}</Texto>
    </Pressable>
  );
}

function ItemMissao({ texto, feita, onPress, destaque }: { texto: string; feita: boolean; onPress: () => void; destaque?: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: feita }}
      accessibilityLabel={texto}
      style={({ pressed }) => [estilos.linhaLista, destaque && { backgroundColor: cores.coralSuave, marginHorizontal: -espaco.xl, paddingHorizontal: espaco.xl }, pressed && { opacity: 0.6 }]}
    >
      <View style={[estilos.caixa, feita && estilos.caixaFeita]}>{feita && <Icone nome="check" size={16} cor={cores.oceano} />}</View>
      <Texto v="corpo" style={[{ flex: 1 }, feita && { color: cores.neblina }]}>
        {texto}
      </Texto>
    </Pressable>
  );
}

const estilos = criarEstilos(() => ({
  conteudo: { paddingBottom: espaco.xxxl },
  topo: { backgroundColor: cores.oceano, paddingHorizontal: espaco.xl, paddingTop: espaco.md, paddingBottom: espaco.xl },
  sobre: { fontFamily: fontes.textoForte, fontSize: 14, lineHeight: 20, color: cores.sobreOceano, marginTop: 2 },
  sobrePequeno: { fontFamily: fontes.textoForte, fontSize: 13, lineHeight: 18, color: cores.sobreOceano },
  stats: { flexDirection: 'row', marginTop: espaco.xl },
  statBorda: { borderLeftWidth: 1, borderLeftColor: 'rgba(255,255,255,0.16)', paddingLeft: espaco.lg },
  statNumero: { fontFamily: fontes.titulo, fontSize: 28, lineHeight: 30, letterSpacing: -0.6, color: cores.branco, fontVariant: ['tabular-nums'] },
  semana: { flexDirection: 'row', gap: 6, marginTop: espaco.xl },
  marcaDia: { height: 4, alignSelf: 'stretch', backgroundColor: 'rgba(255,255,255,0.18)' },
  corpo: { paddingHorizontal: espaco.xl, paddingTop: espaco.lg, gap: espaco.lg },
  linhaEntre: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', columnGap: espaco.lg },
  grade: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.sm },
  celula: { width: '31.5%', flexGrow: 1 },
  fissura: {
    backgroundColor: cores.coral,
    borderRadius: raio.sm,
    paddingHorizontal: espaco.lg,
    paddingVertical: espaco.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.md,
    minHeight: 60,
  },
  fissuraTitulo: { fontFamily: fontes.titulo, fontSize: 16, lineHeight: 22, color: cores.textoCoral },
  fissuraSub: { fontFamily: fontes.texto, fontSize: 13, lineHeight: 18, color: cores.textoCoral },
  lista: { borderTopWidth: 1, borderTopColor: cores.linha },
  linhaLista: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.md,
    minHeight: 56,
    paddingVertical: espaco.md,
    borderBottomWidth: 1,
    borderBottomColor: cores.linha,
  },
  caixa: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.75,
    borderColor: cores.sutil,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caixaFeita: { backgroundColor: cores.turquesa, borderColor: cores.turquesa },
  numeroGrande: { fontFamily: fontes.titulo, fontSize: 44, lineHeight: 50, letterSpacing: -1.2, color: cores.texto, fontVariant: ['tabular-nums'] },
  numeroDe: { fontFamily: fontes.textoForte, fontSize: 24, letterSpacing: 0, color: cores.neblina },
}));
