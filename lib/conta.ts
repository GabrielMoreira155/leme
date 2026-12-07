// Validações da tela de conta. Funções puras, testadas em tests/conta.test.ts.

export const IDADE_MINIMA = 18;
export const SENHA_MINIMA = 8;

export function emailValido(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function soDigitos(texto: string): string {
  return texto.replace(/\D/g, '');
}

// 000.000.000-00
export function mascararCpf(texto: string): string {
  const d = soDigitos(texto).slice(0, 11);
  return d
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d{1,2})$/, '.$1-$2');
}

// Confere os dois dígitos verificadores do CPF.
export function cpfValido(texto: string): boolean {
  const d = soDigitos(texto);
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const digito = (base: string, pesoInicial: number) => {
    const soma = base.split('').reduce((s, n, i) => s + Number(n) * (pesoInicial - i), 0);
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };
  return digito(d.slice(0, 9), 10) === Number(d[9]) && digito(d.slice(0, 10), 11) === Number(d[10]);
}

// Mostra só o fim do CPF: ***.***.***-12
export function cpfOculto(cpf: string): string {
  const d = soDigitos(cpf);
  return d.length === 11 ? `***.***.***-${d.slice(9)}` : '***';
}

// DD/MM/AAAA
export function mascararData(texto: string): string {
  const d = soDigitos(texto).slice(0, 8);
  return d.replace(/^(\d{2})(\d)/, '$1/$2').replace(/^(\d{2})\/(\d{2})(\d)/, '$1/$2/$3');
}

// Converte DD/MM/AAAA em data, ou null se não existir (ex.: 31/02).
export function lerData(texto: string): Date | null {
  const m = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return null;
  const [dia, mes, ano] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const data = new Date(ano, mes - 1, dia);
  if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) return null;
  return data;
}

export function idadeEm(nascimento: Date, hoje = new Date()): number {
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const aindaNaoFez =
    hoje.getMonth() < nascimento.getMonth() || (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate());
  if (aindaNaoFez) idade--;
  return idade;
}

export type ProblemaData = 'incompleta' | 'invalida' | 'futuro' | 'menor' | null;

export function problemaNascimento(texto: string, hoje = new Date()): ProblemaData {
  if (soDigitos(texto).length < 8) return 'incompleta';
  const data = lerData(texto);
  if (!data || data.getFullYear() < 1900) return 'invalida';
  if (data > hoje) return 'futuro';
  if (idadeEm(data, hoje) < IDADE_MINIMA) return 'menor';
  return null;
}
