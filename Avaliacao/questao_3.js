import PromptSync from "prompt-sync";
const prompt = PromptSync()

let numeros = []

while (numeros.length < 5) {
    let num = Number(prompt("Número: "))
    numeros.push(num)
    console.log(numeros.length)
}

let maior = Math.max(...numeros)


console.log(`O maior valor é ${maior}`)