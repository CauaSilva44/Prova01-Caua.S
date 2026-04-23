import PromptSync from "prompt-sync";
const prompt = PromptSync()

let numeros = []

while(numeros.length < 5) {
    let num = Number(prompt("Valor: "))
    numeros.push(num)
    console.log(numeros.length)
}

let maior = Math.max(...numeros)
let menor = numeros[0]

for(let i = 1; i < numeros.length; i++) {
     if(numeros[i] < menor) {
        menor = numeros[i] 
     }
}

if(maior !== menor) {
    console.log(`---Os valores são diferentes---\nMaior: ${maior}\nMenor: ${menor}`)
} else {
    console.log(`--- Os valores são iguais!---\n Maior: ${maior}\n Menor: ${menor} `)
}