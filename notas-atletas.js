// Lista de atletas fornecida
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

// Para cada atleta:
for (let i = 0; i < atletas.length; i++) {
  let atleta = atletas[i];
  
  // Ordena as notas do menor para o maior
  let notasOrdenadas = atleta.notas.slice().sort(function(a, b) { return a - b; });
  
  // Elimina a menor e a maior nota
  let notasValidas = notasOrdenadas.slice(1, 4);
  
  // Soma das notas válidas
  let soma = 0;
  notasValidas.forEach(function(nota) {
    soma += nota;
  });
  
  // Calcula a média
  let media = soma / notasValidas.length;
  
  // Exibe o resultado
  console.log("Atleta: " + atleta.nome);
  console.log("Notas Obtidas: " + atleta.notas.join(","));
  console.log("Média Válida: " + media.toFixed(5).replace('.', ','));
  console.log("");
}
