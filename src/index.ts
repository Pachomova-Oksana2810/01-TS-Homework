import readlineSync from "readline-sync";

function add(a: number, b: number): number{
    return a + b;
}
function subtract(a: number, b: number): number{
    return a - b;
}
function multiply(a: number, b: number): number{
    return  a * b;
}
function divide(a: number, b: number): number{
    if (b === 0){
        console.error("Cannot divide by zero!");
        return NaN;
    }
    return  a / b;
}

interface Operation{
    name: string;
    symbol: string;
    operate: (a: number, b: number) => number;
}
const operations: Operation[] = [
    {name: "Addition", symbol: "+", operate: add},
    {name: "Subtraction", symbol: "-", operate: subtract},
    {name: "Multiplication", symbol: "*", operate: multiply},
    {name: "Division", symbol: "/", operate: divide}
];

// --- Функция получения операции по символу ---
function getOperation(symbol: string, a: number, b: number): number{
    const operation = operations.find(op => op.symbol === symbol);
    if (!operation){
        console.error("Unknown operation");
        return NaN;
    }
    return operation.operate(a, b);
}

// --- Основная логика калькулятора ---
const input = readlineSync.question("Enter expression (e.g. 5 * 10): ");
const cleaned = input.trim();

// Разделяем числа и оператор, убираем пробелы
const parts = cleaned.split(/([+\-*/])/).map(p => p.trim());

if (parts.length !== 3){
    console.log("Invalid expression. Example: 5 * 10 or 5+10");
    process.exit(1);
}

const [aStr, symbol, bStr] = parts;
const a = Number(aStr);
const b = Number(bStr);

if (isNaN(a) || isNaN(b)) {
    console.log("Invalid numbers");
    process.exit(1);
}

const result = getOperation(symbol, a, b);
console.log(`Result: ${result}`);


