import { Pressable, Text, View } from 'react-native';
import { cores, criarEstilos, espaco, fontes, raio, TOQUE_MIN } from '@/theme';
import { Icone, NomeIcone } from './Icone';

type Props = {
  rotulo: string;
  selecionado?: boolean;
  onPress?: () => void;
  icone?: NomeIcone;
  multiplo?: boolean;
  largo?: boolean;
  /** Segunda linha, menor, embaixo do rótulo (só no largo). */
  detalhe?: string;
};

// Largo: linha de lista na largura toda, com o círculo (ou a caixa, se for múltipla escolha) à direita.
// Curto: botão de contorno com cantos 8. Sem pílulas.
export function Chip({ rotulo, selecionado, onPress, icone, multiplo, largo, detalhe }: Props) {
  const papel = multiplo ? 'checkbox' : 'radio';
  const estado = multiplo ? { checked: !!selecionado } : { selected: !!selecionado };
  if (largo) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole={papel}
        accessibilityState={estado}
        accessibilityLabel={detalhe ? `${rotulo}. ${detalhe}` : rotulo}
        style={({ pressed }) => [estilos.linha, pressed && { opacity: 0.6 }]}
      >
        <View style={estilos.textos}>
          <Text style={[estilos.textoLinha, selecionado && estilos.textoMarcado]}>{rotulo}</Text>
          {!!detalhe && <Text style={estilos.detalhe}>{detalhe}</Text>}
        </View>
        {multiplo ? (
          <View style={[estilos.caixa, selecionado && estilos.caixaMarcada]}>
            {selecionado && <Icone nome="check" size={16} cor={cores.branco} />}
          </View>
        ) : (
          <View style={[estilos.radio, selecionado && estilos.caixaMarcada]}>
            {selecionado && <Icone nome="check" size={14} cor={cores.branco} />}
          </View>
        )}
      </Pressable>
    );
  }
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={papel}
      accessibilityState={estado}
      accessibilityLabel={rotulo}
      style={({ pressed }) => [estilos.chip, selecionado && estilos.selecionado, pressed && { opacity: 0.7 }]}
    >
      <View style={estilos.conteudo}>
        {icone && <Icone nome={icone} size={18} cor={selecionado ? cores.branco : cores.texto} />}
        <Text style={[estilos.texto, selecionado && { color: cores.branco, fontFamily: fontes.textoForte }]}>{rotulo}</Text>
      </View>
    </Pressable>
  );
}

const estilos = criarEstilos(() => ({
  chip: {
    minHeight: TOQUE_MIN,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: raio.sm,
    borderWidth: 1,
    borderColor: cores.borda,
    justifyContent: 'center',
  },
  selecionado: { backgroundColor: cores.oceano, borderColor: cores.oceano },
  conteudo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  texto: { fontFamily: fontes.texto, fontSize: 14, color: cores.texto, textAlign: 'center' },

  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.md,
    minHeight: 60,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: cores.linha,
  },
  textos: { flex: 1, gap: 2 },
  textoLinha: { fontFamily: fontes.texto, fontSize: 16, lineHeight: 22, color: cores.texto },
  textoMarcado: { fontFamily: fontes.textoForte, color: cores.oceano },
  detalhe: { fontFamily: fontes.texto, fontSize: 13, lineHeight: 18, color: cores.neblina },
  radio: {
    width: 22,
    height: 22,
    borderRadius: raio.pilula,
    borderWidth: 1.75,
    borderColor: cores.sutil,
    alignItems: 'center',
    justifyContent: 'center',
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
  caixaMarcada: { backgroundColor: cores.oceano, borderColor: cores.oceano },
}));
