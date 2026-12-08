import { View } from 'react-native';
import { cores, criarEstilos, espaco } from '@/theme';
import { Icone } from './Icone';
import { Texto } from './Texto';

// "Foco: comprar coisas por impulso". Mostra o texto que a pessoa escreveu no "Outro".
export function Foco({ texto, centro }: { texto: string; centro?: boolean }) {
  return (
    <View style={[estilos.foco, centro && { alignSelf: 'center' }]} accessible accessibilityLabel={`Foco: ${texto}`}>
      <Icone nome="bussola" size={16} cor={cores.sutil} />
      <Texto v="apoio" style={{ color: cores.texto, flexShrink: 1 }}>
        <Texto v="apoio" style={{ color: cores.mare, fontFamily: 'PlusJakartaSans_800ExtraBold' }}>
          Foco:{' '}
        </Texto>
        {texto}
      </Texto>
    </View>
  );
}

const estilos = criarEstilos(() => ({
  foco: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.sm,
    alignSelf: 'flex-start',
    paddingVertical: 2,
  },
}));
