import { voltar as voltarTela } from '@/lib/navegar';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { TextInput, View } from 'react-native';
import { Botao, Cabecalho, Chip, Icone, Tela, Texto } from '@/components';
import { CampoOutro, DecisaoOutro, MINIMO_OUTRO } from '@/components/CampoOutro';
import { CUIDADOS, IdCuidado, LIMITE_CUIDADO_LIVRE } from '@/data/cuidados';
import { Direcao, DIRECOES, Momento, MOMENTOS, Pesa, PESOS } from '@/data/personalizado';
import { ORDEM_FREQUENCIA, perguntaFrequencia } from '@/data/frequencias';
import { IdTema, temaPorId, TEMAS_PRINCIPAIS } from '@/data/temas';
import { useEstado } from '@/lib/estado';
import { Interpretacao, interpretarOutro, temRisco } from '@/lib/interpretarOutro';
import type { Frequencia, Impacto } from '@/lib/nivel';
import type { FaixaIdade, Seguranca } from '@/lib/plano';
import { cores, criarEstilos, espaco, fontes, raio } from '@/theme';

const FAIXAS: { id: FaixaIdade; nome: string }[] = [
  { id: '18-24', nome: '18 a 24' },
  { id: '25-39', nome: '25 a 39' },
  { id: '40+', nome: '40+' },
];

const IMPACTOS: { id: Impacto; nome: string; detalhe: string }[] = [
  { id: 'nao', nome: 'Ainda não', detalhe: 'Consigo levar a vida normalmente' },
  { id: 'pouco', nome: 'Um pouco', detalhe: 'Já me custou tempo, dinheiro ou uma briga' },
  { id: 'bastante', nome: 'Bastante', detalhe: 'Tem trazido problemas de verdade' },
];

// Passos de uma escolha só: tocar na opção já leva para o próximo.
const AUTO_AVANCO: PassoId[] = ['frequencia', 'impacto'];

const SEGURANCA: { id: Seguranca; nome: string }[] = [
  { id: 'nao', nome: 'Não' },
  { id: 'as-vezes', nome: 'Às vezes' },
  { id: 'sim-agora', nome: 'Sim, agora' },
  { id: 'prefiro-nao', nome: 'Prefiro não responder' },
];

type PassoId = 'apelido' | 'tema' | 'personalizado' | 'frequencia' | 'impacto' | 'cuidar' | 'seguranca';

export default function FichaTela() {
  const { estado, atualizar } = useEstado();
  const [passo, setPasso] = useState(0);
  const [apelido, setApelido] = useState('');
  const [faixa, setFaixa] = useState<FaixaIdade | null>(null);
  const [tema, setTema] = useState<IdTema | null>(null);
  const [frequencia, setFrequencia] = useState<Frequencia | null>(null);
  const [impacto, setImpacto] = useState<Impacto | null>(null);
  const [cuidar, setCuidar] = useState<IdCuidado[]>([]);
  const [cuidarTexto, setCuidarTexto] = useState('');
  const [seguranca, setSeguranca] = useState<Seguranca | null>(null);

  // "Outro" com texto livre
  const [textoOutro, setTextoOutro] = useState('');
  const [interpretacao, setInterpretacao] = useState<Interpretacao | null>(null);
  const [decisao, setDecisao] = useState<DecisaoOutro>(null);
  // Tema personalizado (3 perguntas)
  const [direcao, setDirecao] = useState<Direcao | null>(null);
  const [momentos, setMomentos] = useState<Momento[]>([]);
  const [pesa, setPesa] = useState<Pesa | null>(null);

  const ehOutro = tema === 'outro';
  const textoValido = textoOutro.trim().length >= MINIMO_OUTRO;

  // Reconhece o texto enquanto a pessoa escreve (com uma pequena espera entre as teclas).
  useEffect(() => {
    setDecisao(null);
    if (!ehOutro || !textoValido) {
      setInterpretacao(null);
      return;
    }
    let ativo = true;
    const t = setTimeout(() => {
      interpretarOutro(textoOutro).then((r) => ativo && setInterpretacao(r));
    }, 350);
    return () => {
      ativo = false;
      clearTimeout(t);
    };
  }, [textoOutro, ehOutro, textoValido]);

  const vaiPersonalizar =
    ehOutro && !!interpretacao && interpretacao.tipo !== 'risco' && (!interpretacao.temaId || decisao === 'personalizado');

  const passos: PassoId[] = [
    'apelido',
    'tema',
    ...(vaiPersonalizar ? (['personalizado'] as PassoId[]) : []),
    'frequencia',
    'impacto',
    'cuidar',
    'seguranca',
  ];
  const total = passos.length;
  const atual = passos[passo];

  // Tema que o plano vai usar, já sabendo o que foi decidido no "Outro".
  const temaEfetivo: IdTema | null = !ehOutro
    ? tema
    : decisao === 'confirmado' && interpretacao?.temaId
      ? interpretacao.temaId
      : interpretacao
        ? 'personalizado'
        : null;
  // Nome curto que aparece em cima das perguntas, para a pessoa saber do que a gente está falando.
  const assunto = ehOutro
    ? interpretacao?.vicio ?? textoOutro.trim()
    : temaEfetivo
      ? temaPorId(temaEfetivo).nome
      : '';
  const perguntaFreq = perguntaFrequencia(temaEfetivo, direcao);
  const autoAvanca = AUTO_AVANCO.includes(atual);

  function escolherEAvancar(aplicar: () => void) {
    aplicar();
    // Uma pausa curta para a marcação aparecer antes de trocar de tela.
    // Só avança se a pessoa ainda estiver neste passo (dois toques rápidos não pulam dois passos).
    const daqui = passo;
    setTimeout(() => setPasso((p) => (p === daqui ? Math.min(p + 1, total - 1) : p)), 260);
  }

  const temaPronto = ehOutro
    ? textoValido && !!interpretacao && (interpretacao.tipo === 'risco' || !interpretacao.temaId || decisao !== null)
    : !!tema;

  const pode: Record<PassoId, boolean> = {
    apelido: apelido.trim().length > 0 && !!faixa,
    tema: temaPronto,
    personalizado: !!direcao && momentos.length > 0 && !!pesa,
    frequencia: !!frequencia,
    impacto: !!impacto,
    cuidar: cuidar.length > 0 && (!cuidar.includes('livre') || cuidarTexto.trim().length >= MINIMO_OUTRO),
    seguranca: !!seguranca,
  };

  function alternarMomento(m: Momento) {
    if (momentos.includes(m)) return setMomentos(momentos.filter((x) => x !== m));
    // até 2: o mais antigo sai quando entra um terceiro
    setMomentos([...momentos, m].slice(-2));
  }

  function avancar() {
    // Segurança antes de tudo: texto de risco não vira hábito, vai para o Apoio.
    if (atual === 'tema' && ehOutro && interpretacao?.tipo === 'risco') {
      setTema(null);
      setTextoOutro('');
      setInterpretacao(null);
      router.push({ pathname: '/apoio', params: { origem: 'outro' } });
      return;
    }
    // O texto livre do "o que quer cuidar" também passa pela checagem de risco.
    if (atual === 'cuidar' && cuidar.includes('livre') && temRisco(cuidarTexto)) {
      setCuidar(cuidar.filter((c) => c !== 'livre'));
      setCuidarTexto('');
      router.push({ pathname: '/apoio', params: { origem: 'outro' } });
      return;
    }
    if (passo < total - 1) return setPasso(passo + 1);

    const temaFinal: IdTema = temaEfetivo ?? 'personalizado';
    const ficha = {
      apelido: apelido.trim(),
      faixaIdade: faixa!,
      tema: temaFinal,
      textoOutro: ehOutro ? textoOutro.trim() : undefined,
      personalizado: temaFinal === 'personalizado' ? { direcao: direcao!, momentos, pesa: pesa! } : undefined,
      frequencia: frequencia!,
      impacto: impacto!,
      cuidar,
      cuidarTexto: cuidar.includes('livre') ? cuidarTexto.trim() : undefined,
      seguranca: seguranca!,
    };
    // Textos não reconhecidos ajudam a equipe a ver temas novos. Só no aparelho e só com o aceite opcional.
    const guardarTexto = temaFinal === 'personalizado' && !!estado.consentimento?.melhorias;
    atualizar((e) => ({
      ...e,
      ficha,
      plano: null,
      textosNaoReconhecidos: guardarTexto
        ? [...e.textosNaoReconhecidos, { texto: textoOutro.trim(), em: new Date().toISOString() }]
        : e.textosNaoReconhecidos,
    }));
    if (seguranca === 'as-vezes' || seguranca === 'sim-agora') {
      router.replace({ pathname: '/apoio', params: { origem: 'ficha' } });
    } else {
      // Depois do funil vem a criação da conta (só na primeira vez).
      router.replace(estado.conta ? '/plano' : '/conta');
    }
  }

  function voltar() {
    if (passo === 0) return voltarTela('/consentimento');
    setPasso(passo - 1);
  }

  return (
    <Tela
      topo={
        <View>
          <Cabecalho
            aoVoltar={voltar}
            direita={
              <Texto v="rotulo" style={{ paddingRight: espaco.md }}>
                {passo + 1}/{total}
              </Texto>
            }
          />
          <View
            style={estilos.segmentos}
            accessibilityRole="progressbar"
            accessibilityLabel={`Ficha, passo ${passo + 1} de ${total}`}
          >
            {passos.map((p, i) => (
              <View key={p} style={[estilos.segmento, i <= passo && estilos.segmentoFeito]} />
            ))}
          </View>
        </View>
      }
      rodape={
        autoAvanca && !pode[atual] ? undefined : (
          <Botao titulo={passo === total - 1 ? 'Ver meu plano' : 'Continuar'} desabilitado={!pode[atual]} onPress={avancar} />
        )
      }
    >
      {atual === 'apelido' && (
        <>
          <Texto v="h1">Como a gente te chama?</Texto>
          <Texto v="apoio">Pode ser um apelido. Não precisa ser seu nome.</Texto>
          <TextInput
            value={apelido}
            onChangeText={setApelido}
            placeholder="Seu apelido"
            placeholderTextColor={cores.neblina}
            maxLength={24}
            autoCapitalize="words"
            accessibilityLabel="Apelido"
            style={estilos.campo}
          />
          <Texto v="h3" style={{ marginTop: espaco.sm }}>
            Sua faixa de idade
          </Texto>
          <Texto v="apoio">O Leme é para maiores de 18 anos. A gente confirma a data de nascimento na criação da conta.</Texto>
          <View style={estilos.lista} accessibilityRole="radiogroup">
            {FAIXAS.map((f) => (
              <Chip key={f.id} largo rotulo={f.nome} selecionado={faixa === f.id} onPress={() => setFaixa(f.id)} />
            ))}
          </View>
        </>
      )}

      {atual === 'tema' && (
        <>
          <Texto v="h1">O que mais pesa hoje?</Texto>
          <Texto v="apoio">Escolha um. Dá para ajustar depois.</Texto>
          <View style={estilos.lista} accessibilityRole="radiogroup">
            {TEMAS_PRINCIPAIS.map((t) => (
              <View key={t.id}>
                <Chip largo rotulo={t.nome} selecionado={tema === t.id} onPress={() => setTema(t.id)} />
                {t.id === 'outro' && ehOutro && (
                  <View style={{ paddingVertical: espaco.lg }}>
                  <CampoOutro
                    texto={textoOutro}
                    aoMudarTexto={setTextoOutro}
                    interpretacao={interpretacao}
                    decisao={decisao}
                    aoDecidir={setDecisao}
                  />
                  </View>
                )}
              </View>
            ))}
          </View>
        </>
      )}

      {atual === 'personalizado' && (
        <>
          <Texto v="h1">Sobre esse hábito</Texto>
          <Texto v="apoio">3 perguntas rápidas, de um toque. Com elas a gente monta o seu plano.</Texto>
          <Texto v="h3">Você quer diminuir isso ou fazer mais disso?</Texto>
          <View style={estilos.lista} accessibilityRole="radiogroup">
            {DIRECOES.map((d) => (
              <Chip key={d.id} largo rotulo={d.nome} selecionado={direcao === d.id} onPress={() => setDirecao(d.id)} />
            ))}
          </View>
          <Texto v="h3" style={{ marginTop: espaco.sm }}>
            Quando isso costuma acontecer?
          </Texto>
          <Texto v="apoio">Até 2.</Texto>
          <View style={estilos.lista}>
            {MOMENTOS.map((m) => (
              <Chip key={m.id} largo multiplo rotulo={m.nome} selecionado={momentos.includes(m.id)} onPress={() => alternarMomento(m.id)} />
            ))}
          </View>
          <Texto v="h3" style={{ marginTop: espaco.sm }}>
            Isso pesa mais no quê?
          </Texto>
          <View style={estilos.lista} accessibilityRole="radiogroup">
            {PESOS.map((p) => (
              <Chip key={p.id} largo rotulo={p.nome} selecionado={pesa === p.id} onPress={() => setPesa(p.id)} />
            ))}
          </View>
        </>
      )}

      {atual === 'frequencia' && (
        <>
          {!!assunto && <Texto v="rotulo" style={estilos.assunto}>{assunto}</Texto>}
          <Texto v="h1">{perguntaFreq.titulo}</Texto>
          {!!perguntaFreq.sub && <Texto v="apoio">{perguntaFreq.sub}</Texto>}
          <View style={estilos.lista} accessibilityRole="radiogroup">
            {ORDEM_FREQUENCIA.map((id) => (
              <Chip
                key={id}
                largo
                rotulo={perguntaFreq.opcoes[id].nome}
                detalhe={perguntaFreq.opcoes[id].detalhe}
                selecionado={frequencia === id}
                onPress={() => escolherEAvancar(() => setFrequencia(id))}
              />
            ))}
          </View>
        </>
      )}

      {atual === 'impacto' && (
        <>
          {!!assunto && <Texto v="rotulo" style={estilos.assunto}>{assunto}</Texto>}
          <Texto v="h1">Isso já atrapalhou seu trabalho, estudo, dinheiro ou relações?</Texto>
          <Texto v="apoio">Sem certo ou errado. É só para a rota ficar do seu tamanho.</Texto>
          <View style={estilos.lista} accessibilityRole="radiogroup">
            {IMPACTOS.map((i) => (
              <Chip
                key={i.id}
                largo
                rotulo={i.nome}
                detalhe={i.detalhe}
                selecionado={impacto === i.id}
                onPress={() => escolherEAvancar(() => setImpacto(i.id))}
              />
            ))}
          </View>
        </>
      )}

      {atual === 'cuidar' && (
        <>
          <Texto v="h1">O que você quer cuidar?</Texto>
          <Texto v="apoio">Pode marcar mais de um. Isso vira missão de hábito bom no seu plano e aparece como o seu porquê nas horas difíceis.</Texto>
          <View style={estilos.lista}>
            {CUIDADOS.map((c) => {
              const sel = cuidar.includes(c.id);
              return (
                <Chip
                  key={c.id}
                  largo
                  multiplo
                  rotulo={c.nome}
                  selecionado={sel}
                  onPress={() => setCuidar(sel ? cuidar.filter((x) => x !== c.id) : [...cuidar, c.id])}
                />
              );
            })}
            <Chip
              largo
              multiplo
              rotulo="Escrever com minhas palavras"
              selecionado={cuidar.includes('livre')}
              onPress={() => setCuidar(cuidar.includes('livre') ? cuidar.filter((x) => x !== 'livre') : [...cuidar, 'livre'])}
            />
          </View>
          {cuidar.includes('livre') && (
            <View style={estilos.livre}>
              <Texto v="h3">O que você quer melhorar?</Texto>
              <TextInput
                value={cuidarTexto}
                onChangeText={setCuidarTexto}
                placeholder="Ex.: voltar a tocar violão"
                placeholderTextColor={cores.neblina}
                maxLength={LIMITE_CUIDADO_LIVRE}
                accessibilityLabel="O que você quer melhorar, com suas palavras"
                style={estilos.campo}
                autoFocus
              />
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: espaco.sm }}>
                <Texto v="apoio" style={{ flex: 1, fontSize: 13 }}>
                  Fica só no seu aparelho. Vira uma missão de passo pequeno no seu plano.
                </Texto>
                <Texto v="rotulo">
                  {cuidarTexto.length}/{LIMITE_CUIDADO_LIVRE}
                </Texto>
              </View>
            </View>
          )}
        </>
      )}

      {atual === 'seguranca' && (
        <>
          <Texto v="h1">Uma pergunta de cuidado</Texto>
          <View style={{ flexDirection: 'row', gap: espaco.md, alignItems: 'flex-start' }}>
            <Icone nome="cadeado" cor={cores.neblina} />
            <Texto v="apoio" style={{ flex: 1, fontSize: 14, lineHeight: 20 }}>
              Essa resposta é só para a gente cuidar melhor de você. Ela nunca entra em jogo, pontos ou ranking.
            </Texto>
          </View>
          <Texto v="h2">Nas últimas semanas, você pensou em se machucar ou em não estar mais aqui?</Texto>
          <View style={estilos.lista} accessibilityRole="radiogroup">
            {SEGURANCA.map((s) => (
              <Chip key={s.id} largo rotulo={s.nome} selecionado={seguranca === s.id} onPress={() => setSeguranca(s.id)} />
            ))}
          </View>
        </>
      )}
    </Tela>
  );
}

const estilos = criarEstilos(() => ({
  campo: {
    minHeight: 52,
    borderRadius: raio.sm,
    borderWidth: 1,
    borderColor: cores.borda,
    paddingHorizontal: 16,
    fontFamily: fontes.texto,
    fontSize: 16,
    color: cores.texto,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.sm },
  livre: { gap: espaco.sm, paddingTop: espaco.sm },
  lista: { borderTopWidth: 1, borderTopColor: cores.linha, marginTop: espaco.sm },
  assunto: { color: cores.mare, marginBottom: -espaco.xs },
  segmentos: { flexDirection: 'row', gap: 4, paddingHorizontal: espaco.xl, paddingBottom: espaco.sm },
  segmento: { flex: 1, height: 3, borderRadius: 2, backgroundColor: cores.linha },
  segmentoFeito: { backgroundColor: cores.oceano },
}));
