import { Pressable, Text, View, ViewStyle } from 'react-native';
import { cores, criarEstilos, fontes, raio, TOQUE_MIN } from '@/theme';
import { Icone, NomeIcone } from './Icone';

type Variante = 'primario' | 'oceano' | 'alerta' | 'contorno' | 'contornoClaro' | 'fantasma' | 'claro';

type Props = {
  titulo: string;
  onPress?: () => void;
  variante?: Variante;
  icone?: NomeIcone;
  desabilitado?: boolean;
  grande?: boolean;
  acessibilidade?: string;
  dica?: string;
  style?: ViewStyle;
};

// Botão cheio (oceano) só para a ação mais importante da tela. Coral (alerta) só no momento de vontade.
// Função (e não constante) para ler as cores do tema ativo a cada desenho.
const variantes = (): Record<Variante, { fundo: string; texto: string; borda: string }> => ({
  primario: { fundo: cores.oceano, texto: cores.branco, borda: cores.oceano },
  oceano: { fundo: cores.oceano, texto: cores.branco, borda: cores.oceano },
  alerta: { fundo: cores.coral, texto: cores.textoCoral, borda: cores.coral },
  contorno: { fundo: 'transparent', texto: cores.texto, borda: cores.borda },
  contornoClaro: { fundo: 'transparent', texto: cores.branco, borda: 'rgba(255,255,255,0.6)' },
  fantasma: { fundo: 'transparent', texto: cores.mare, borda: 'transparent' },
  claro: { fundo: cores.branco, texto: cores.oceano, borda: cores.branco },
});

export function Botao({ titulo, onPress, variante = 'primario', icone, desabilitado, grande, acessibilidade, dica, style }: Props) {
  const v = variantes()[variante];
  return (
    <Pressable
      onPress={desabilitado ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={acessibilidade ?? titulo}
      accessibilityHint={dica}
      accessibilityState={{ disabled: !!desabilitado }}
      style={({ pressed }) => [
        estilos.base,
        grande && estilos.grande,
        { backgroundColor: v.fundo, borderColor: v.borda },
        desabilitado && estilos.desabilitado,
        pressed && !desabilitado && { opacity: 0.85 },
        style,
      ]}
    >
      <View style={estilos.linha}>
        {icone && <Icone nome={icone} size={20} cor={desabilitado ? cores.neblina : v.texto} />}
        <Text style={[estilos.texto, grande && estilos.textoGrande, { color: desabilitado ? cores.neblina : v.texto }]}>{titulo}</Text>
      </View>
    </Pressable>
  );
}

const estilos = criarEstilos(() => ({
  base: {
    minHeight: 52,
    borderRadius: raio.sm,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grande: { minHeight: 56, paddingVertical: 14 },
  desabilitado: { backgroundColor: cores.areiaEscura, borderColor: cores.areiaEscura },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  texto: { fontFamily: fontes.textoNegrito, fontSize: 16, textAlign: 'center' },
  textoGrande: { fontSize: 16 },
}));

// Botão só com ícone. Sempre exige rótulo de acessibilidade.
export function BotaoIcone({
  icone,
  rotulo,
  onPress,
  cor = cores.texto,
  fundo = 'transparent',
}: {
  icone: NomeIcone;
  rotulo: string;
  onPress?: () => void;
  cor?: string;
  fundo?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      hitSlop={4}
      style={({ pressed }) => [
        { minWidth: TOQUE_MIN, minHeight: TOQUE_MIN, borderRadius: raio.pilula, alignItems: 'center', justifyContent: 'center', backgroundColor: fundo },
        pressed && { opacity: 0.7 },
      ]}
    >
      <Icone nome={icone} cor={cor} />
    </Pressable>
  );
}
