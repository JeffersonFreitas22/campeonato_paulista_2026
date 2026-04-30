export function calcularDesempenho(time) {
  const max = time.j * 3
  return ((calcularPontos(time) / max) * 100).toFixed(2)
}