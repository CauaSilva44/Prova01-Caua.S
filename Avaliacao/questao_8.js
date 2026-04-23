import PromptSync from "prompt-sync";
const prompt = PromptSync()

let palavra = prompt("Digite a palavra: ")
let contador = {}

for(let i = 0; i < palavra.length; i++) {
    let letra = palavra[i]
    
    if(letra >= "a" && letra <= "z") {
        if(contador[letra]) {
            contador[letra]++
        } else {
            contador[letra] = 1
        }
    }
}
console.table(contador)