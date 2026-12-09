export function taxaLimpeza(noites) {
  if (noites <= 0) throw new Error('noites inválidas')
  return noites < 3 ? 80 : 0
}

export function faixaEtaria(idade) {
  if (idade < 0) throw new Error('idade inválida')
  if (idade <= 11) return 'criança'
  if (idade <= 17) return 'adolescente'
  return 'adulto'
}

export function valorEstacionamento(hospede, coberta) {
  if (hospede) return coberta ? 30 : 0
  return coberta ? 60 : 40
}

export function calcularTotal(diaria, noites, fidelidade = false) {
  if (noites <= 0) throw new Error('noites deve ser positivo')
  const total = diaria * noites
  let desconto = 0
  if (fidelidade && noites > 7) desconto = 0.15
  else if (fidelidade || noites > 7) desconto = 0.10
  return Math.round(total * (1 - desconto) * 100) / 100
}

export function podeFazerCheckin(hora) {
  return hora >= 14 && hora < 22
}

