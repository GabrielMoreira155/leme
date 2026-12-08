import { ReactNode } from 'react';
import { ScrollView, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cores, criarEstilos, espaco } from '@/theme';

type Props = {
  children: ReactNode;
  /** Ação ao fim do conteúdo (ex.: botão principal). Fica na rolagem, não presa no rodapé. */
  rodape?: ReactNode;
  /** Conteúdo fixo no topo (ex.: cabeçalho com voltar). */
  topo?: ReactNode;
  fundo?: string;
  rolagem?: boolean;
  semTopoSeguro?: boolean;
  conteudo?: ViewStyle;
};

export function Tela({ children, rodape, topo, fundo = cores.areia, rolagem = true, semTopoSeguro, conteudo }: Props) {
  return (
    <SafeAreaView style={[estilos.raiz, { backgroundColor: fundo }]} edges={semTopoSeguro ? ['bottom'] : ['top', 'bottom']}>
      {topo}
      {rolagem ? (
        <ScrollView contentContainerStyle={[estilos.conteudo, conteudo]} keyboardShouldPersistTaps="handled">
          {children}
          {rodape && <View style={estilos.acoes}>{rodape}</View>}
        </ScrollView>
      ) : (
        <>
          <View style={[estilos.conteudo, { flex: 1 }, conteudo]}>{children}</View>
          {rodape && <View style={[estilos.rodape, { backgroundColor: fundo }]}>{rodape}</View>}
        </>
      )}
    </SafeAreaView>
  );
}

const estilos = criarEstilos(() => ({
  raiz: { flex: 1 },
  conteudo: { padding: espaco.xl, paddingBottom: espaco.xxl, gap: espaco.lg },
  rodape: { paddingHorizontal: espaco.xl, paddingTop: espaco.md, paddingBottom: espaco.lg, gap: espaco.sm },
  acoes: { marginTop: espaco.lg, gap: espaco.sm },
}));
