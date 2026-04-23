import PromptSync from "prompt-sync";
const prompt = PromptSync()

let palavra = prompt("Digite a palavra: ")
let inverso = palavra.split("").reverse().join("")

console.log(inverso)
