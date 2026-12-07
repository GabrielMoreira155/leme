import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { ReactNode } from 'react';
import { cores, espaco } from '@/theme';

type Tom = 'claro' | 'oceano' | 'turquesa' | 'areia' | 'coral';

// Sem cartões flutuando: o tom claro é um bloco de lista entre divisórias finas.
// Os outros tons são blocos de cor retos, sem cantos e sem sombra.
const FUNDOS: Record<Tom, string> = {
  claro: 'transparent',
  oceano: cores.oceano,
  turquesa: cores.turquesaSuave,
  areia: cores.turquesaSuave,
  coral: cores.coralSuave,
};

type Props = {
  children: ReactNode;
  tom?: Tom;
  style?: ViewStyle | ViewStyle[];
  onPress?: () => void;
  acessibilidade?: string;
};

export function Cartao({ children, tom = 'claro', style, onPress, acessibilidade }: Props) {
  const base = [estilos.cartao, tom === 'claro' ? estilos.lista : estilos.bloco, { backgroundColor: FUNDOS[tom] }, style];
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={acessibilidade}
        style={({ pressed }) => [...base, pressed && { opacity: 0.7 }]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={base}>{children}</View>;
}

const estilos = StyleSheet.create({
  cartao: { gap: espaco.sm },
  lista: { paddingVertical: espaco.lg, borderBottomWidth: 1, borderColor: cores.linha },
  bloco: { padding: espaco.xl },
});
