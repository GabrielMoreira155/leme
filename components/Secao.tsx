import { ReactNode } from 'react';
import { View, ViewStyle } from 'react-native';
import { criarEstilos, espaco } from '@/theme';
import { Texto } from './Texto';

// Seção de tela: título pequeno em maiúsculas e o conteúdo logo abaixo. 32 de respiro entre seções.
export function Secao({ titulo, direita, children, style }: { titulo?: string; direita?: string; children: ReactNode; style?: ViewStyle }) {
  return (
    <View style={[estilos.secao, style]}>
      {(titulo || direita) && (
        <View style={estilos.cab}>
          {titulo ? (
            <Texto v="rotulo" accessibilityRole="header">
              {titulo}
            </Texto>
          ) : (
            <View />
          )}
          {direita && <Texto v="rotulo">{direita}</Texto>}
        </View>
      )}
      {children}
    </View>
  );
}

const estilos = criarEstilos(() => ({
  secao: { marginTop: espaco.lg, gap: espaco.sm },
  cab: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: espaco.sm },
}));
