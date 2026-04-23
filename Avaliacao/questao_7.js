import PromptSync from "prompt-sync";
const prompt = PromptSync();

let numeros = []
let contagem = {}

while (numeros.length < 5) {
    let num = Number(prompt("Número: "))
    numeros.push(num)
    console.log(numeros.length)
}

for(let i = 0; i < numeros.length; i++) {
    let numero = numeros[i]
    if(contagem[numero]) {
        contagem[numero]++
    } else {
        contagem[numero] = 1 
    }
}
console.log(contagem)