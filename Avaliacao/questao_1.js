import PromptSync from "prompt-sync";
const prompt = PromptSync()

let numeros = []
let total = 0
let media = 0

while (numeros.length < 5) {
    let num = Number(prompt("Número: "))
    numeros.push(num)
    console.log(numeros.length)
}

for(let i = 0; i < numeros.length; i++) {
    total += numeros[i]
} 

for (let j = 0; j < numeros.length; j++) {
    media = total / 5
}

console.log(`Total: ${total} \n Média: ${media}`)