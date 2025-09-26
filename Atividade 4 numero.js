// 1. Array de números para a função map()
const numerosParaMap = [2, 4, 6, 8];

// 2. Array de números para a função filter()
const numerosParaFilter = [1, 3, 5, 7, 9];

console.log("\n--- Manipulação de Números ---");

// 3. Use map() para criar um novo array dobrando os valores
// A função 'map' itera sobre cada item e retorna um novo array com os resultados.
const numerosDobrados = numerosParaMap.map(numero => numero * 2);

console.log(`\nTarefa 4: map() - Dobrando Valores`);
console.log(`Original: [${numerosParaMap.join(', ')}]`);
console.log(`Resultado Dobrado: [${numerosDobrados.join(', ')}]`);


// 4. Use filter() para criar um novo array apenas com números maiores que 5
// A função 'filter' itera sobre cada item e retorna um novo array apenas com os itens que passam no teste (true).
const numerosMaioresQueCinco = numerosParaFilter.filter(numero => numero > 5);

console.log(`\nTarefa 5: filter() - Maiores que 5`);
console.log(`Original: [${numerosParaFilter.join(', ')}]`);
console.log(`Resultado Filtrado: [${numerosMaioresQueCinco.join(', ')}]`);