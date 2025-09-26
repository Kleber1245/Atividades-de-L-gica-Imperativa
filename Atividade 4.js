// 1. Crie um array com 5 nomes
const nomes = ["Alice", "Bruno", "Carlos", "Diana", "Eduardo"];

console.log("--- Manipulação de Nomes ---");
console.log(`Array Inicial: [${nomes.join(', ')}]`);

// 2. Exiba o terceiro nome no console (índice 2)
console.log(`\nTarefa 1: Terceiro nome é: ${nomes[2]}`);

// 3. Adicione um nome ao final e um no início do array
const novoNomeInicio = "Fábio";
const novoNomeFinal = "Gabriela";

nomes.unshift(novoNomeInicio); // Adiciona 'Fábio' ao início
nomes.push(novoNomeFinal);     // Adiciona 'Gabriela' ao final

console.log(`\nTarefa 2: Após adicionar início/fim: [${nomes.join(', ')}]`);

// 4. Remova o último nome e exiba o array atualizado
nomes.pop(); // Remove o último nome

console.log(`\nTarefa 3: Após remover o último nome:`);
console.log(nomes); // Exibe o array atualizado