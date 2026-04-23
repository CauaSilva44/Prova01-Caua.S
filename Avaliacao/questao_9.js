import PromptSync from "prompt-sync";
const prompt = PromptSync()

let palavra = prompt("Digite a palavra: ")
let inverso = palavra.split("").reverse().join("")

if(palavra === inverso) {
    console.log("Pode ser lida de trás para frente.")
} else {
    console.log("Não pode ser lida de trás para frente.")
}