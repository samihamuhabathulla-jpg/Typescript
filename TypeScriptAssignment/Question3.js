import promptSync from "prompt-sync";
const prompt = promptSync();
const num1 = Number(prompt("Enter first number: "));
const num2 = Number(prompt("Enter second number: "));
console.log("Solution is", num1 + num2);
