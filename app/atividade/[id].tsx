import { Redirect, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { BarraProgresso, Botao, Cabecalho, Cartao, Chip, Icone, Tela, Texto, Tuga } from '@/components';
import { Atividade, ATIVIDADES, IdAtividade, XP_ATIVIDADE } from '@/data/atividades';
import { useEstado } from '@/lib/estado';
import { voltar } from '@/lib/navegar';
import { gatilhosDoTema, temaDaFicha } from '@/lib/tema';
import { cores, espaco, fontes, raio } from '@/theme';

// Monta cada atividade a partir do catálogo (data/atividades.ts), pelo tipo.

export default function AtividadeTela() {
  const { id } = useLocalSearchParams<{ id: IdAtividade }>();
  const atividade = ATIVIDADES[id as IdAtividade];
  const { ganharXP } = useEstado();
  const [concluida, setConcluida] = useState(false);

  if (!atividade || atividade.tipo === 'respiracao') return <Redirect href="/atividades" />;

  function concluir() {
    ganharXP(XP_ATIVIDADE, atividade.titulo.toLowerCase());
    setConcluida(true);
  }

  if (concluida) {
    return (
      <Tela topo={<Cabecalho titulo={atividade.titulo} />} rodape={<Botao titulo="Voltar" onPress={() => voltar('/atividades')} />}>
        <View style={{ alignItems: 'center', gap: espaco.lg, marginTop: espaco.xxl }}>
          <Tuga pose="comemora" size={200} />
          <Texto v="h1" style={{ textAlign: 'center' }}>
            Feito. Mais uma milha.
          </Texto>
          <Texto v="corpo" style={{ textAlign: 'center' }}>
            Isso fica guardado só com você.
          </Texto>
        </View>
      </Tela>
    );
  }

  const props = { atividade, aoConcluir: concluir };
  if (atividade.tipo === 'passos') return <Passos {...props} />;
  if (atividade.tipo === 'diario') return <Diario {...props} />;
  if (atividade.tipo === 'campos') return <Campos {...props} />;
  return <Carta {...props} />;
}

type PropsAtividade = { atividade: Atividade; aoConcluir: () => void };

function Nota({ valor, aoMudar }: { valor: number | null; aoMudar: (n: number) => void }) {
  return (
    <View style={estilos.notas} accessibilityRole="radiogroup">
      {Array.from({ length: 11 }, (_, n) => (
        <Chip key={n} rotulo={`${n}`} selecionado={valor === n} onPress={() => aoMudar(n)} />
      ))}
    </View>
  );
}

function Passos({ atividade, aoConcluir }: PropsAtividade) {
  const passos = atividade.passos ?? [];
  const [passo, setPasso] = useState(0);
  const [antes, setAntes] = useState<number | null>(null);
  const [depois, setDepois] = useState<number | null>(null);
  const p = passos[passo];
  const ultimo = passo === passos.length - 1;
  const bloqueado = (p.nota === 'antes' && antes === null) || (p.nota === 'depois' && depois === null);

  return (
    <Tela
      topo={
        <View>
          <Cabecalho titulo={atividade.titulo} />
          <View style={{ paddingHorizontal: espaco.xl }}>
            <BarraProgresso valor={(passo + 1) / passos.length} rotulo="Progresso" />
          </View>
        </View>
      }
      rodape={<Botao titulo={ultimo ? 'Concluir' : 'Próximo'} desabilitado={bloqueado} onPress={() => (ultimo ? aoConcluir() : setPasso(passo + 1))} />}
    >
      <View style={{ alignItems: 'center' }}>
        <Tuga pose={p.respira ? 'respira' : 'padrao'} size={150} />
      </View>
      <Texto v="h1">{p.titulo}</Texto>
      <Texto v="corpo">{p.texto}</Texto>
      {p.nota === 'antes' && <Nota valor={antes} aoMudar={setAntes} />}
      {p.nota === 'depois' && <Nota valor={depois} aoMudar={setDepois} />}
      {p.nota === 'depois' && antes !== null && depois !== null && (
        <Cartao tom="turquesa">
          <Texto v="corpo">
            {depois < antes
              ? `Foi de ${antes} para ${depois}. Você atravessou essa onda.`
              : 'Ainda está alto, e tudo bem. Você ficou e observou, e isso já conta. Se quiser, respire mais um pouco.'}
          </Texto>
        </Cartao>
      )}
    </Tela>
  );
}

function Diario({ atividade, aoConcluir }: PropsAtividade) {
  const { estado, atualizar } = useEstado();
  const opcoes = atividade.opcoes === 'gatilhos' || !atividade.opcoes ? gatilhosDoTema(estado.ficha ? temaDaFicha(estado.ficha) : null) : atividade.opcoes;
  const [escolhas, setEscolhas] = useState<string[]>([]);
  const [intensidade, setIntensidade] = useState<number | null>(null);
  const [nota, setNota] = useState('');

  function salvar() {
    atualizar((e) => ({
      ...e,
      diario: [...e.diario, { em: new Date().toISOString(), atividade: atividade.id, gatilhos: escolhas, intensidade: intensidade ?? 0, nota }],
    }));
    aoConcluir();
  }

  // Mapa simples do que mais apareceu nesta atividade (registros antigos, sem atividade, são do diário de gatilhos).
  const contagem: Record<string, number> = {};
  estado.diario
    .filter((d) => (d.atividade ?? 'diario') === atividade.id)
    .forEach((d) => d.gatilhos.forEach((g) => (contagem[g] = (contagem[g] ?? 0) + 1)));
  const top = Object.entries(contagem)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <Tela topo={<Cabecalho titulo={atividade.titulo} />} rodape={<Botao titulo="Salvar no diário" desabilitado={escolhas.length === 0} onPress={salvar} />}>
      <Texto v="h1">{atividade.pergunta}</Texto>
      <View style={estilos.chips}>
        {opcoes.map((g) => {
          const sel = escolhas.includes(g);
          return <Chip key={g} multiplo rotulo={g} selecionado={sel} onPress={() => setEscolhas(sel ? escolhas.filter((x) => x !== g) : [...escolhas, g])} />;
        })}
      </View>
      {atividade.escala && (
        <>
          <Texto v="h3">{atividade.escala}</Texto>
          <Nota valor={intensidade} aoMudar={setIntensidade} />
        </>
      )}
      <Texto v="h3">Quer anotar algo? (opcional)</Texto>
      <TextInput
        value={nota}
        onChangeText={setNota}
        placeholder="Onde você estava, o que aconteceu..."
        placeholderTextColor={cores.neblina}
        multiline
        accessibilityLabel="Anotação do diário"
        style={[estilos.campo, { minHeight: 100 }]}
      />
      {top.length > 0 && (
        <Cartao tom="areia" style={{ gap: espaco.sm }}>
          <View style={{ flexDirection: 'row', gap: espaco.sm, alignItems: 'center' }}>
            <Icone nome="mapa" cor={cores.mare} />
            <Texto v="h3">Seu mapa até aqui</Texto>
          </View>
          {top.map(([g, n]) => (
            <Texto key={g} v="apoio">
              {g}: {n} {n === 1 ? 'vez' : 'vezes'}
            </Texto>
          ))}
        </Cartao>
      )}
    </Tela>
  );
}

function Campos({ atividade, aoConcluir }: PropsAtividade) {
  const { estado, atualizar } = useEstado();
  const campos = atividade.campos ?? [];
  // Começa com o que a pessoa escreveu da última vez (o plano para a hora difícil antigo também vale).
  const anterior =
    [...estado.anotacoes].reverse().find((a) => a.atividade === atividade.id)?.valores ??
    (atividade.id === 'hora-dificil' && estado.horaDificil ? [estado.horaDificil.sinais, estado.horaDificil.faco, estado.horaDificil.chamo] : []);
  const [valores, setValores] = useState<string[]>(campos.map((_, i) => anterior[i] ?? ''));

  function salvar() {
    atualizar((e) => ({ ...e, anotacoes: [...e.anotacoes, { atividade: atividade.id, em: new Date().toISOString(), valores }] }));
    aoConcluir();
  }

  return (
    <Tela
      topo={<Cabecalho titulo={atividade.titulo} />}
      rodape={<Botao titulo={atividade.botao ?? 'Guardar'} desabilitado={valores.some((v) => !v.trim())} onPress={salvar} />}
    >
      <Texto v="h1">{atividade.cabecalho ?? atividade.titulo}</Texto>
      {atividade.apoio && <Texto v="apoio">{atividade.apoio}</Texto>}
      {campos.map((c, i) => (
        <View key={c.rotulo} style={{ gap: espaco.sm }}>
          <Texto v="h3">{c.rotulo}</Texto>
          <TextInput
            value={valores[i]}
            onChangeText={(t) => setValores(valores.map((v, j) => (j === i ? t : v)))}
            placeholder={c.dica}
            placeholderTextColor={cores.neblina}
            multiline
            accessibilityLabel={c.rotulo}
            style={estilos.campo}
          />
        </View>
      ))}
    </Tela>
  );
}

function Carta({ atividade, aoConcluir }: PropsAtividade) {
  const { estado, atualizar } = useEstado();
  const [texto, setTexto] = useState('');
  const abreEm = new Date(Date.now() + 30 * 86400000);
  const ultima = estado.cartas[estado.cartas.length - 1];

  function salvar() {
    atualizar((e) => ({ ...e, cartas: [...e.cartas, { em: new Date().toISOString(), abreEm: abreEm.toISOString(), texto }] }));
    aoConcluir();
  }

  return (
    <Tela topo={<Cabecalho titulo={atividade.titulo} />} rodape={<Botao titulo="Lacrar a carta" desabilitado={texto.trim().length < 5} onPress={salvar} />}>
      <Texto v="h1">Uma carta para você daqui a 30 dias</Texto>
      <Texto v="apoio">
        O que você quer dizer para a pessoa que vai estar aqui em {abreEm.toLocaleDateString('pt-BR')}? Ela só abre nesse dia.
      </Texto>
      <TextInput
        value={texto}
        onChangeText={setTexto}
        placeholder="Oi, eu do futuro..."
        placeholderTextColor={cores.neblina}
        multiline
        accessibilityLabel="Texto da carta"
        style={[estilos.campo, { minHeight: 180 }]}
      />
      {ultima && (
        <Cartao tom="areia" style={{ flexDirection: 'row', gap: espaco.md, alignItems: 'center' }}>
          <Icone nome="carta" cor={cores.mare} />
          <Texto v="apoio" style={{ flex: 1 }}>
            Você já tem uma carta lacrada. Ela abre em {new Date(ultima.abreEm).toLocaleDateString('pt-BR')}.
          </Texto>
        </Cartao>
      )}
    </Tela>
  );
}

const estilos = StyleSheet.create({
  notas: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.sm },
  campo: {
    minHeight: 72,
    borderRadius: raio.md,
    borderWidth: 1.5,
    borderColor: cores.linha,
    backgroundColor: cores.cartao,
    padding: 16,
    fontFamily: fontes.texto,
    fontSize: 16,
    color: cores.texto,
    textAlignVertical: 'top',
  },
});
