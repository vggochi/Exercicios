// ex.1
let valorNulo = null;
let valorIndefinido = undefined;

console.log("valorNulo:", valorNulo, "| Tipo:", typeof valorNulo); // object
console.log("valorIndefinido:", valorIndefinido, "| Tipo:", typeof valorIndefinido); // undefined

//ex.2
let objeto = { nome: "Ana", idade: 30 };
let array = [1, 2, 3, 4];

console.log("objeto:", objeto, "| Tipo:", typeof objeto); // object
console.log("array:", array, "| Tipo:", typeof array);   // object

//ex.3
let BigInt = 12345678901234567890n;

console.log("numeroGrande:", BigInt, "| Tipo:", typeof BigInt); 