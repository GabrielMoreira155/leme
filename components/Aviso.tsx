import { useEffect, useRef } from 'react';
import { Animated, Platform, Text } from 'react-native';
import { useEstado } from '@/lib/estado';
import { cores, criarEstilos, fontes, raio } from '@/theme';
import { Icone } from './Icone';

// Aviso flutuante de conquista (+XP). Turquesa para celebrar.
export function Aviso() {
  const { aviso } = useEstado();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: aviso ? 1 : 0, duration: 220, useNativeDriver: Platform.OS !== 'web' }).start();
  }, [aviso, anim]);

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[
        estilos.aviso,
        { opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [-20, 0] }) }] },
      ]}
    >
      <Icone nome="estrela" size={18} cor={cores.branco} />
      <Text style={estilos.texto}>{aviso ?? ''}</Text>
    </Animated.View>
  );
}

const estilos = criarEstilos(() => ({
  aviso: {
    position: 'absolute',
    top: 64,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: cores.oceano,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: raio.sm,
  },
  texto: { fontFamily: fontes.textoNegrito, fontSize: 15, color: cores.branco },
}));
