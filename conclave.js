const entrada = require('prompt-sync')({ sigint: false});

const nomesCardeais = [];
const votos  = new Array(5).fill(0);

console.log("Conclave Vitural - cadastro");

for (let i = 0; i <5; i++) {
    let nome = '';
    while (nome === '') {
        nome = entrada("Digite o nome do Cardeal " + (i + 1) + ": ");
        if (nome === '') {
            console.log("O nome não pode ser vazio. Tente novamente");
        }
    }
    nomesCardeais.push(nome); 
}

console.log("\nCardeais Cadastratados com sucesso!");

let papaEleito = false;

while (papaEleito === false) {
    console.log("\n--- Início da rodada de votação ---");

    votos.fill(0);

    for (let i = 0; i <5; i++) {
        console.log(`\n--- Voto do Eleitor ${i + 1} de 5 ---`);
        
        for (let j = 0; j< nomesCardeais.length; j++) {
            console.log(`${j + 1} - ${nomesCardeais[j]}`);
        }

        let votoValido = false;
        while (!votoValido) {
            const voto = parseInt(entrada('Digite o número do seu candidato: '));

            if (voto >= 1 && voto <= 5) {
                votos[voto - 1]++;
                votoValido = true;
                console.log("Voto computado.");
            } else {
                console.log("Voto inválido! Por favor, digite um número entre 1 e 5.");
            }

        }
    } console.log("\n--- Resultado da Rodada---");
    const votosNescessarios = 4;
    let nomeVencedor = '';
    
    for (let i = 0; i < votos.length; i++) {
        console.log (`Cardeal ${nomesCardeais[i]}: ${votos[i]} voto(s)`);

        if (votos[i] >= votosNescessarios){
            nomeVencedor = nomesCardeais [i];
            papaEleito = true;
        }
    }
    
    if (papaEleito) {
        console.log(`\n-------------------------------------------------`);
        console.log(`HABEMUS PAPAM! O novo Papa é ${nomeVencedor}!`);
        console.log(`-------------------------------------------------`);
    } else {
        console.log("\nNenhum cardeal atingiu os 2/3 dos votos nesta rodada.");
        
        const continuar = entrada('Deseja iniciar uma nova rodada de votação? (s/n): ');

        if (continuar.toLowerCase() !== 's') {
            console.log("Encerrando o Conclave sem um Papa eleito.");
            break; 
        }
    }
}

console.log("\nFim do programa."); 