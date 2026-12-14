import { voltar } from '@/lib/navegar';
import { Redirect, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, View } from 'react-native';
import { Botao, Cabecalho, Icone, Tela, Texto } from '@/components';
import { ARTIGOS, RODAPE_ARTIGOS } from '@/data/artigos';
import { useEstado } from '@/lib/estado';
import { cores, criarEstilos, espaco } from '@/theme';

const XP_ARTIGO = 10;
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function dataCurta(iso: string) {
  const [a, m] = iso.split('-');
  return `${MESES[Number(m) - 1]} de ${a}`;
}

export default function ArtigoTela() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const artigo = ARTIGOS.find((a) => a.id === id);
  const { estado, atualizar, ganharXP } = useEstado();
  const [abriu, setAbriu] = useState(false);

  if (!artigo) return <Redirect href="/artigos" />;
  const lido = estado.artigosLidos.includes(artigo.id);

  function abrir() {
    setAbriu(true);
    Linking.openURL(artigo!.url);
  }

  function terminar() {
    if (!lido) {
      atualizar((e) => ({ ...e, artigosLidos: [...e.artigosLidos, artigo!.id] }));
      ganharXP(XP_ARTIGO, 'leitura');
    }
    voltar('/artigos');
  }

  const entrevista = artigo.tipo === 'entrevista';

  return (
    <Tela
      topo={<Cabecalho titulo={entrevista ? 'Entrevista' : 'Artigo'} />}
      rodape={
        <>
          <Botao
            titulo={entrevista ? 'Ler a entrevista completa' : 'Ler o artigo completo'}
            icone="avancar"
            onPress={abrir}
            dica={`Abre ${artigo.fonte} numa nova aba`}
          />
          {lido ? (
            <Botao titulo="Voltar" variante="contorno" onPress={() => voltar('/artigos')} />
          ) : (
            <Botao titulo={`Terminei de ler · +${XP_ARTIGO} XP`} variante="contorno" desabilitado={!abriu} onPress={terminar} />
          )}
        </>
      }
    >
      <Texto v="rotulo">
        {entrevista ? 'ENTREVISTA' : 'ARTIGO'} · {artigo.minutos} MIN DE LEITURA
      </Texto>
      <Texto v="h1">{artigo.titulo}</Texto>
      <View style={estilos.fonte}>
        <Icone nome="livro" size={16} cor={cores.neblina} />
        <Texto v="apoio" style={{ flex: 1, fontSize: 13 }}>
          {artigo.fonte} · {dataCurta(artigo.publicadoEm)}
        </Texto>
      </View>
      <View style={estilos.bloco}>
        <Texto v="rotulo" style={{ color: cores.mare }}>
          O que você vai encontrar
        </Texto>
        <Texto v="corpo" style={{ fontSize: 17, lineHeight: 27 }}>
          {artigo.sobre}
        </Texto>
      </View>
      <Texto v="apoio" style={{ fontSize: 13 }}>
        O texto abre no site da fonte, de graça e sem cadastro. Depois de ler, volte aqui para marcar.
      </Texto>
      <View style={estilos.rodapeTexto}>
        <Texto v="apoio" style={{ fontSize: 12 }}>
          {RODAPE_ARTIGOS}
        </Texto>
      </View>
    </Tela>
  );
}

const estilos = criarEstilos(() => ({
  fonte: { flexDirection: 'row', alignItems: 'center', gap: espaco.sm },
  bloco: { gap: espaco.sm, borderLeftWidth: 2, borderLeftColor: cores.mare, paddingLeft: espaco.lg, marginVertical: espaco.sm },
  rodapeTexto: { borderTopWidth: 1, borderTopColor: cores.linha, paddingTop: espaco.lg, marginTop: espaco.md },
}));
