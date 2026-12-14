// Testes do reconhecimento do texto do "Outro" (catálogo de vícios + sinônimos). Rodar com: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SINONIMOS } from '../data/sinonimos.ts';
import { VICIOS } from '../data/vicios.ts';
import { melhorEntrada } from '../lib/reconhecer.ts';

const entradas = [
  ...VICIOS.map((v) => ({ termos: v.termos, dado: { tema: v.tema as string | undefined, vicio: v.nome as string | undefined } })),
  ...Object.entries(SINONIMOS).map(([tema, termos]) => ({ termos: termos as string[], dado: { tema, vicio: undefined } })),
];
const achar = (t: string) => melhorEntrada(t, entradas)?.dado ?? null;

test('reconhece vícios conhecidos pelo nome e pelo tema', () => {
  assert.deepEqual(achar('jogar no tigrinho'), { tema: 'apostas', vicio: 'cassino online e tigrinho' });
  assert.deepEqual(achar('Cocaína'), { tema: 'substancias', vicio: 'cocaína' });
  assert.deepEqual(achar('usar vape o dia todo'), { tema: 'cigarro', vicio: 'vape e pod' });
  assert.deepEqual(achar('arrancar o cabelo quando fico nervoso'), { tema: 'unha', vicio: 'arrancar cabelo' });
});

test('frases específicas vencem termos soltos', () => {
  assert.equal(achar('cheirar loló')?.vicio, 'inalantes');
  assert.equal(achar('fumar maconha')?.vicio, 'maconha');
  assert.equal(achar('beber energético')?.tema, 'cafe');
  assert.equal(achar('tomar coca cola')?.vicio, 'refrigerante');
  assert.equal(achar('day trade de mini índice')?.tema, 'apostas');
});

test('vícios sem tema próprio são reconhecidos pelo nome', () => {
  assert.deepEqual(achar('trabalhar demais'), { tema: undefined, vicio: 'excesso de trabalho' });
  assert.equal(achar('vigorexia')?.vicio, 'exercício em excesso');
});

test('emoções continuam caindo nos temas de cuidado', () => {
  assert.equal(achar('baixa autoestima')?.tema, 'autoestima');
  assert.equal(achar('me sinto sozinha')?.tema, 'solidao');
});

test('texto sem nada conhecido não é reconhecido', () => {
  assert.equal(achar('tocar violão'), null);
});
