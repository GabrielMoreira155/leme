import { Pressable, View } from 'react-native';
import { cores, criarEstilos, espaco } from '@/theme';
import { Icone } from './Icone';
import { Texto } from './Texto';

type Props = {
  marcado: boolean;
  aoMudar: (v: boolean) => void;
  titulo: string;
  detalhe?: string;
  etiqueta?: string;
};

// Caixa de aceite. Usada no consentimento e nas autorizações das sessões.
export function Marcar({ marcado, aoMudar, titulo, detalhe, etiqueta }: Props) {
  return (
    <Pressable
      onPress={() => aoMudar(!marcado)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: marcado }}
      accessibilityLabel={etiqueta ? `${etiqueta}: ${titulo}` : titulo}
      style={({ pressed }) => [estilos.linha, marcado && estilos.linhaMarcada, pressed && { opacity: 0.9 }]}
    >
      <View style={[estilos.caixa, marcado && estilos.caixaMarcada]}>{marcado && <Icone nome="check" size={16} cor={cores.branco} />}</View>
      <View style={{ flex: 1, gap: 4 }}>
        {etiqueta && <Texto v="rotulo">{etiqueta}</Texto>}
        <Texto v="corpo" style={{ fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 15, lineHeight: 22 }}>
          {titulo}
        </Texto>
        {detalhe && <Texto v="apoio">{detalhe}</Texto>}
      </View>
    </Pressable>
  );
}

const estilos = criarEstilos(() => ({
  linha: {
    flexDirection: 'row',
    gap: espaco.md,
    paddingVertical: espaco.lg,
    borderBottomWidth: 1,
    borderBottomColor: cores.linha,
    minHeight: 56,
  },
  linhaMarcada: {},
  caixa: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.75,
    borderColor: cores.sutil,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  caixaMarcada: { backgroundColor: cores.oceano, borderColor: cores.oceano },
}));
