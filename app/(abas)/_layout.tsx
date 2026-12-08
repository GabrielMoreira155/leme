import { Tabs } from 'expo-router';
import { Icone, NomeIcone, Topo } from '@/components';
import { useEstado } from '@/lib/estado';
import { cores, fontes } from '@/theme';

function icone(nome: NomeIcone) {
  return ({ color }: { color: unknown }) => <Icone nome={nome} cor={String(color ?? cores.neblina)} />;
}

export default function AbasLayout() {
  useEstado(); // desenha de novo quando o tema muda
  return (
    <Tabs
      screenOptions={{
        header: () => <Topo />,
        tabBarActiveTintColor: cores.texto,
        tabBarInactiveTintColor: cores.neblina,
        tabBarStyle: { backgroundColor: cores.cartao, borderTopColor: cores.linha, height: 64, paddingTop: 6, paddingBottom: 8, elevation: 0, shadowOpacity: 0 },
        tabBarLabelStyle: { fontFamily: fontes.textoForte, fontSize: 11 },
        sceneStyle: { backgroundColor: cores.areia },
      }}
    >
      <Tabs.Screen name="hoje" options={{ title: 'Hoje', tabBarIcon: icone('leme') }} />
      <Tabs.Screen name="atividades" options={{ title: 'Atividades', tabBarIcon: icone('onda') }} />
      <Tabs.Screen name="artigos" options={{ title: 'Artigos', tabBarIcon: icone('livro') }} />
      <Tabs.Screen name="sessoes" options={{ title: 'Sessões', tabBarIcon: icone('conversa') }} />
    </Tabs>
  );
}
