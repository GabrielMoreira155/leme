import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEstado } from '@/lib/estado';
import { cores, criarEstilos, espaco, fontes, raio, TOQUE_MIN } from '@/theme';
import { BotaoIcone } from './Botao';
import { Icone } from './Icone';
import { Simbolo } from './Simbolo';

// Topo fixo do app principal: marca, mudo, perfil e o botão "Ajuda agora".
export function Topo() {
  const { estado, atualizar } = useEstado();
  const insets = useSafeAreaInsets();
  const discreto = estado.modoDiscreto;
  return (
    <View style={[estilos.topo, { paddingTop: insets.top + espaco.sm }]}>
      <View style={estilos.marca}>
        <Simbolo size={24} neutro={discreto} />
        <Text style={estilos.nome}>{discreto ? 'Hábitos' : 'Leme'}</Text>
      </View>
      <View style={estilos.acoes}>
        <BotaoIcone
          icone={estado.somLigado ? 'somLigado' : 'somDesligado'}
          rotulo={estado.somLigado ? 'Desligar sons do app' : 'Ligar sons do app'}
          cor={cores.branco}
          onPress={() => atualizar((e) => ({ ...e, somLigado: !e.somLigado }))}
        />
        <BotaoIcone icone="pessoa" rotulo="Perfil e privacidade" cor={cores.branco} onPress={() => router.push('/perfil')} />
        <Pressable
          onPress={() => router.push('/apoio')}
          accessibilityRole="button"
          accessibilityLabel="Ajuda agora"
          accessibilityHint="Abre contatos de apoio imediato"
          style={({ pressed }) => [estilos.ajuda, pressed && { opacity: 0.85 }]}
        >
          <Text style={estilos.ajudaTexto}>Ajuda agora</Text>
        </Pressable>
      </View>
    </View>
  );
}

const estilos = criarEstilos(() => ({
  topo: {
    backgroundColor: cores.oceano,
    paddingLeft: espaco.xl,
    paddingRight: espaco.md,
    paddingBottom: espaco.xs,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  marca: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  nome: { fontFamily: fontes.titulo, fontSize: 18, color: cores.branco },
  acoes: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  ajuda: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: TOQUE_MIN,
    paddingHorizontal: 12,
    borderRadius: raio.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    marginLeft: 6,
  },
  ajudaTexto: { fontFamily: fontes.textoForte, fontSize: 13, color: cores.branco },
}));
