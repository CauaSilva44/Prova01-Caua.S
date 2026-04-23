import PromptSync from "prompt-sync";
const prompt = PromptSync();

let numeros = []
let par = 0

while(numeros.length < 5) {
    let num = Number(prompt('Número: '))
    numeros.push(num)
    console.log(numeros.length)
}

for(let i = 0; i < numeros.length; i++) {
    if(numeros[i] % 2 == 0 ) {
        par ++
    }
}
console.log(`Soma dos números pares é ${par}`)