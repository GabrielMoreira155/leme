// Testes das validações da tela de conta. Rodar com: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cpfOculto, cpfValido, emailValido, idadeEm, mascararCpf, mascararData, problemaNascimento } from '../lib/conta.ts';

test('CPF: confere dígitos verificadores', () => {
  assert.equal(cpfValido('529.982.247-25'), true); // CPF de exemplo usado em documentação
  assert.equal(cpfValido('529.982.247-24'), false);
  assert.equal(cpfValido('111.111.111-11'), false);
  assert.equal(cpfValido('123'), false);
});

test('CPF: máscara e versão oculta', () => {
  assert.equal(mascararCpf('52998224725'), '529.982.247-25');
  assert.equal(mascararCpf('5299'), '529.9');
  assert.equal(cpfOculto('529.982.247-25'), '***.***.***-25');
});

test('e-mail', () => {
  assert.equal(emailValido('pessoa@exemplo.com'), true);
  assert.equal(emailValido('pessoa@exemplo'), false);
  assert.equal(emailValido('pessoa exemplo.com'), false);
});

test('data de nascimento: maioridade', () => {
  const hoje = new Date(2026, 11, 7); // 07/12/2026
  assert.equal(mascararData('01022000'), '01/02/2000');
  assert.equal(problemaNascimento('07/12/2008', hoje), null); // fez 18 hoje
  assert.equal(problemaNascimento('08/12/2008', hoje), 'menor'); // faz 18 amanhã
  assert.equal(problemaNascimento('31/02/2000', hoje), 'invalida');
  assert.equal(problemaNascimento('01/01/2030', hoje), 'futuro');
  assert.equal(problemaNascimento('01/01', hoje), 'incompleta');
  assert.equal(idadeEm(new Date(2000, 0, 1), hoje), 26);
});
