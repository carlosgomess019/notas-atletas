// Entrada de dados fornecida pelo projeto
let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas:  [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

// Função que processa e exibe as notas e médias dos atletas
function calcularMedias(listaAtletas) {
  // Laço for tradicional para percorrer a matriz de objetos, conforme Dica 1
  for (let i = 0; i < listaAtletas.length; i++) {
    let atleta = listaAtletas[i];
    
    // 1. Ordena as notas em ordem crescente (Dica 2)
    // Passamos a função de comparação (a, b) => a - b para o .sort() ordenar números corretamente
    let notasOrdenadas = atleta.notas.sort((a, b) => a - b);
    
    // 2. Elimina a maior e a menor nota pegando do índice 1 até o 3 (Dica 4)
    let notasComputadas = notasOrdenadas.slice(1, 4);
    
    // 3. Soma as notas computadas utilizando o .forEach() (Dica 5)
    let soma = 0;
    notasComputadas.forEach(nota => {
      soma += nota;
    });
    
    // 4. Calcula a média usando o .length da matriz de notas computadas (Dica 6)
    let media = soma / notasComputadas.length;
    
    // 5. Mostra o resultado formatado no console (Dica 7)
    console.log(`Atleta: ${atleta.nome}`);
    console.log(`Notas Obtidas: ${atleta.notas.join(',')}`);
    console.log(`Média Válida: ${media}`);
    console.log(""); // Linha em branco para separar os atletas na saída
  }
}

// Executa a função passando a nossa lista de atletas
calcularMedias(atletas);