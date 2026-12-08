import { PlusJakartaSans_400Regular, PlusJakartaSans_600SemiBold, PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import { router, Stack, usePathname, useRootNavigationState } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Aviso } from '@/components/Aviso';
import { EstadoProvider, useEstado } from '@/lib/estado';
import { aplicarTema, cores, criarEstilos, temaEscuroAtivo } from '@/theme';

// No navegador, todos os números usam algarismos de largura fixa.
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const css = document.createElement('style');
  css.textContent = 'body, #root { font-variant-numeric: tabular-nums; }';
  document.head.appendChild(css);
}

// Aplica o tema escolhido no Perfil. No automático, acompanha o tema do aparelho.
function AplicarTema() {
  const { estado, carregado } = useEstado();
  useEffect(() => {
    // Antes de carregar o estado, vale o tema aplicado pelo módulo do tema (sem piscar).
    if (!carregado) return;
    aplicarTema(estado.tema);
    if (estado.tema !== 'automatico' || typeof window === 'undefined' || !window.matchMedia) return;
    const consulta = window.matchMedia('(prefers-color-scheme: dark)');
    const mudou = () => aplicarTema('automatico');
    consulta.addEventListener?.('change', mudou);
    return () => consulta.removeEventListener?.('change', mudou);
  }, [estado.tema, carregado]);
  return null;
}

// Com PIN ativo, qualquer rota (inclusive um link direto) passa antes pela tela de PIN.
function GuardaPin() {
  const { estado, carregado, desbloqueado } = useEstado();
  const caminho = usePathname();
  const navPronta = !!useRootNavigationState()?.key;
  useEffect(() => {
    if (navPronta && carregado && estado.pin && !desbloqueado && caminho !== '/pin') router.replace('/pin');
  }, [navPronta, carregado, estado.pin, desbloqueado, caminho]);
  return null;
}

// Moldura do app. Usa o estado para desenhar de novo quando o tema muda.
function Moldura() {
  useEstado();
  return (
    <>
      <StatusBar style={temaEscuroAtivo() ? 'light' : 'dark'} />
      {/* No navegador, o app aparece numa coluna de celular centralizada. */}
      <View style={estilos.fora}>
        <View style={estilos.app}>
          <GuardaPin />
          <AplicarTema />
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: cores.areia }, animation: 'slide_from_right' }}>
            <Stack.Screen name="apoio" options={{ animation: 'fade' }} />
            <Stack.Screen name="fissura" options={{ animation: 'fade', gestureEnabled: false }} />
          </Stack>
          <Aviso />
        </View>
      </View>
    </>
  );
}

export default function RootLayout() {
  const [fontesProntas] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_800ExtraBold,
  });

  if (!fontesProntas) return <View style={{ flex: 1, backgroundColor: cores.areia }} />;

  return (
    <SafeAreaProvider>
      <EstadoProvider>
        <Moldura />
      </EstadoProvider>
    </SafeAreaProvider>
  );
}

const estilos = criarEstilos(() => ({
  fora: { flex: 1, backgroundColor: Platform.OS === 'web' ? cores.fundoWeb : cores.areia },
  app: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 440 : undefined,
    alignSelf: 'center',
    backgroundColor: cores.areia,
    overflow: 'hidden',
    ...(Platform.OS === 'web'
      ? { borderLeftWidth: 1, borderRightWidth: 1, borderColor: cores.linha }
      : {}),
  },
}));
