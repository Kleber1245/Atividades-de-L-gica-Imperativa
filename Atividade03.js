function aplicarDesconto(valorTotal) {
  /**
   * Aplica desconto ao valor total da compra.
   *
   * @param {number} valorTotal - O valor total da compra.
   * @returns {number} O valor com desconto, se aplicável.
   */
  if (valorTotal > 100.00) {
    return valorTotal * 0.90; // Aplica 10% de desconto
  } else {
    return valorTotal; // Sem desconto
  }
}

// Exemplos de uso:
console.log(`Compra de R$ 120,00 com desconto: R$ ${aplicarDesconto(120.00).toFixed(2)}`);
console.log(`Compra de R$ 80,00 com desconto: R$ ${aplicarDesconto(80.00).toFixed(2)}`);
console.log(`Compra de R$ 100,00 com desconto: R$ ${aplicarDesconto(100.00).toFixed(2)}`);