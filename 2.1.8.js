// Exercício: Converter valores para booleanos
let valores = [0, 1, "", "Hello", null, undefined, {}, []];

console.log("=== Conversão para Boolean ===");
valores.forEach(valor => {
    console.log(`Valor:`, valor, "| Boolean:", Boolean(valor));
});