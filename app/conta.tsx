import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Botao, Cabecalho, Cartao, Icone, Tela, Texto } from '@/components';
import { cpfValido, emailValido, IDADE_MINIMA, lerData, mascararCpf, mascararData, problemaNascimento, SENHA_MINIMA } from '@/lib/conta';
import { useEstado } from '@/lib/estado';
import { voltar } from '@/lib/navegar';
import { cores, espaco, fontes, raio } from '@/theme';

// Criação de conta, logo depois da ficha (o funil). Pede e-mail, CPF, senha e data de nascimento,
// e só deixa seguir quem tem 18 anos ou mais.
// PROTÓTIPO: nada sai do aparelho e a senha não é guardada. Na versão real, a conta vai para um
// servidor, com a senha guardada só como hash e o CPF protegido.

function Campo({
  rotulo,
  erro,
  ajuda,
  children,
}: {
  rotulo: string;
  erro?: string | null;
  ajuda?: string;
  children: React.ReactNode;
}) {
  return (
    <View style={{ gap: 6 }}>
      <Texto v="h3" style={{ fontSize: 15 }}>
        {rotulo}
      </Texto>
      {children}
      {erro ? (
        <Texto v="apoio" style={{ color: cores.oceano, fontFamily: fontes.textoForte }} accessibilityLiveRegion="polite">
          {erro}
        </Texto>
      ) : ajuda ? (
        <Texto v="apoio" style={{ fontSize: 13 }}>
          {ajuda}
        </Texto>
      ) : null}
    </View>
  );
}

export default function CriarConta() {
  const { estado, carregado, atualizar } = useEstado();
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [senha, setSenha] = useState('');
  const [verSenha, setVerSenha] = useState(false);
  const [nascimento, setNascimento] = useState('');
  const [tentou, setTentou] = useState(false);

  if (!carregado) return null;
  if (!estado.ficha) return <Redirect href="/" />;

  const problemaData = problemaNascimento(nascimento);
  const erros = {
    email: !emailValido(email) ? 'Confira o e-mail, parece que falta alguma parte.' : null,
    cpf: !cpfValido(cpf) ? 'Esse CPF não parece válido. Confira os números.' : null,
    senha: senha.length < SENHA_MINIMA ? `A senha precisa de pelo menos ${SENHA_MINIMA} caracteres.` : null,
    nascimento:
      problemaData === 'incompleta'
        ? 'Escreva a data completa, como 25/03/1998.'
        : problemaData === 'invalida'
          ? 'Essa data não existe. Confira o dia e o mês.'
          : problemaData === 'futuro'
            ? 'Essa data ainda não chegou. Confira o ano.'
            : null,
  };
  const menor = problemaData === 'menor';
  const tudoCerto = !erros.email && !erros.cpf && !erros.senha && !erros.nascimento && !menor;

  function criar() {
    setTentou(true);
    if (!tudoCerto) return;
    const data = lerData(nascimento)!;
    atualizar((e) => ({
      ...e,
      conta: {
        email: email.trim().toLowerCase(),
        cpf: mascararCpf(cpf),
        nascimento: data.toISOString().slice(0, 10),
        criadaEm: new Date().toISOString(),
      },
    }));
    router.replace('/plano');
  }

  // Menor de idade: não cria conta e não guarda nada. Oferece apoio sem julgamento.
  if (menor) {
    return (
      <Tela topo={<Cabecalho titulo="Criar conta" aoVoltar={() => setNascimento('')} />}>
        <Texto v="h1">O Leme é para maiores de {IDADE_MINIMA} anos</Texto>
        <Texto v="corpo">
          Por enquanto o app só pode acompanhar pessoas adultas. Os dados que você escreveu aqui não foram guardados.
        </Texto>
        <Cartao tom="turquesa" style={{ gap: espaco.sm }}>
          <Texto v="h3">Você não precisa passar por isso só</Texto>
          <Texto v="corpo" style={{ fontSize: 15 }}>
            Conversar com alguém de confiança ajuda: uma pessoa da família, um professor ou a equipe de saúde da escola ou do posto. O CVV atende qualquer idade, de graça, pelo 188.
          </Texto>
          <Botao titulo="Ver contatos de apoio" variante="oceano" icone="boia" onPress={() => router.push('/apoio')} />
        </Cartao>
        <Botao titulo="Corrigir a data de nascimento" variante="fantasma" onPress={() => setNascimento('')} />
      </Tela>
    );
  }

  const mostrar = (erro: string | null, preenchido: boolean) => (tentou || preenchido ? erro : null);

  return (
    <Tela
      topo={<Cabecalho titulo="Criar conta" aoVoltar={() => voltar('/ficha')} />}
      rodape={<Botao titulo="Criar conta e ver meu plano" onPress={criar} desabilitado={tentou && !tudoCerto} />}
    >
      <Texto v="h1">Falta pouco, {estado.ficha.apelido}</Texto>
      <Texto v="apoio" style={{ fontSize: 15 }}>
        Sua conta guarda o seu plano e confirma que você é maior de idade. No app, você continua aparecendo só pelo apelido.
      </Texto>

      <Campo rotulo="E-mail" erro={mostrar(erros.email, email.includes('@') && email.includes('.'))}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          inputMode="email"
          autoCapitalize="none"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          placeholderTextColor={cores.neblina}
          accessibilityLabel="E-mail"
          style={estilos.campo}
        />
      </Campo>

      <Campo
        rotulo="CPF"
        erro={mostrar(erros.cpf, cpf.length >= 14)}
        ajuda="Serve para confirmar que cada conta é de uma pessoa real. Não aparece para ninguém, nem para o psicólogo."
      >
        <TextInput
          value={cpf}
          onChangeText={(t) => setCpf(mascararCpf(t))}
          keyboardType="number-pad"
          inputMode="numeric"
          placeholder="000.000.000-00"
          placeholderTextColor={cores.neblina}
          accessibilityLabel="CPF"
          style={estilos.campo}
        />
      </Campo>

      <Campo
        rotulo="Data de nascimento"
        erro={mostrar(erros.nascimento, nascimento.length >= 10)}
        ajuda={`Para confirmar que você tem ${IDADE_MINIMA} anos ou mais.`}
      >
        <TextInput
          value={nascimento}
          onChangeText={(t) => setNascimento(mascararData(t))}
          keyboardType="number-pad"
          inputMode="numeric"
          placeholder="DD/MM/AAAA"
          placeholderTextColor={cores.neblina}
          accessibilityLabel="Data de nascimento, no formato dia, mês e ano"
          style={estilos.campo}
        />
      </Campo>

      <Campo rotulo="Senha" erro={mostrar(erros.senha, false)} ajuda={`Pelo menos ${SENHA_MINIMA} caracteres.`}>
        <View style={estilos.linhaSenha}>
          <TextInput
            value={senha}
            onChangeText={setSenha}
            secureTextEntry={!verSenha}
            autoCapitalize="none"
            autoComplete="new-password"
            placeholder="Crie uma senha"
            placeholderTextColor={cores.neblina}
            accessibilityLabel="Senha"
            style={[estilos.campo, { flex: 1 }]}
          />
          <Pressable
            onPress={() => setVerSenha(!verSenha)}
            accessibilityRole="button"
            accessibilityLabel={verSenha ? 'Esconder senha' : 'Mostrar senha'}
            style={estilos.olho}
          >
            <Icone nome="olho" cor={verSenha ? cores.mare : cores.neblina} />
          </Pressable>
        </View>
      </Campo>

      <View style={estilos.nota}>
        <Icone nome="cadeado" size={18} cor={cores.mare} />
        <Texto v="apoio" style={{ flex: 1, color: cores.texto }}>
          Protótipo: estes dados ficam só neste aparelho e a senha não é guardada. Na versão real, tudo vai protegido e criptografado.
        </Texto>
      </View>
    </Tela>
  );
}

const estilos = StyleSheet.create({
  campo: {
    minHeight: 52,
    borderRadius: raio.md,
    borderWidth: 1.5,
    borderColor: cores.linha,
    backgroundColor: cores.cartao,
    paddingHorizontal: 16,
    fontFamily: fontes.textoMedio,
    fontSize: 16,
    color: cores.texto,
  },
  linhaSenha: { flexDirection: 'row', alignItems: 'center', gap: espaco.sm },
  olho: { width: 52, height: 52, borderRadius: raio.md, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: cores.linha },
  nota: { flexDirection: 'row', gap: espaco.sm, alignItems: 'center', padding: espaco.md, borderRadius: raio.md, backgroundColor: cores.turquesaSuave },
});
