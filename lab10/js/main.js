// Лабораторна робота #10. Цикли та розгалуження в JavaScript
// Яцун Софія, ТК-41

// Відповіді для перевірки через node, де немає вікна prompt
const testAnswers = ["6", "1", "5", "4",
    "+", "15", "4", "-", "15", "4", "*", "15", "4", "/", "15", "4", "%", "15", "4",
    "/", "15", "0", "&", "15", "4", "end"];

function input(question) {
    if (typeof window === "undefined") {
        return testAnswers.shift();
    }
    return window.prompt(question);
}

function output(message) {
    console.log(message);
    if (typeof window !== "undefined") {
        window.alert(message);
    }
}

// ============ Завдання 1. Шахова дошка n x n ============
console.log("Завдання 1");
const n = Number(input("Введіть розмір дошки n:"));

for (let i = 0; i < n; i++) {
    let row = "";
    let isDark = i % 2 === 1; // непарні рядки починаються з темної клітинки
    for (let j = 0; j < n; j++) {
        row += isDark ? "# " : "o ";
        isDark = !isDark; // кольори чергуються
    }
    console.log(row.trim());
}
// n = 6:
// o # o # o #
// # o # o # o
// o # o # o #
// # o # o # o
// o # o # o #
// # o # o # o

// ============ Завдання 2. Сума геометричної прогресії ============
console.log("Завдання 2");
const a = Number(input("Перший член прогресії a:"));
const r = Number(input("Знаменник прогресії r:"));
const count = Number(input("Кількість членів:"));

const terms = [];
for (let i = 0, term = a; i < count; i++, term *= r) {
    terms.push(term);
}

let sum = 0;
for (const term of terms) {
    sum += term;
}
output(`${terms.join(" + ")} = ${sum}`);
// a = 1, r = 5, 4 члени: 1 + 5 + 25 + 125 = 156

// ============ Завдання 3. Калькулятор ============
console.log("Завдання 3");
let isRunning = true;

while (isRunning) {
    const operation = input("Операція +, -, *, /, % (або end, щоб вийти):");

    if (operation === null || operation.trim() === "end") {
        isRunning = false;
        continue;
    }

    const x = Number(input("Перше число:"));
    const y = Number(input("Друге число:"));
    let result;

    switch (operation.trim()) {
        case "+":
            result = x + y;
            break;
        case "-":
            result = x - y;
            break;
        case "*":
            result = x * y;
            break;
        case "/":
            result = x / y;
            break;
        case "%":
            result = x % y;
            break;
    }

    if (result === undefined) {
        output("Невідома операція: " + operation);
    } else if (!Number.isFinite(result)) {
        output("Неможливо обчислити: ділення на нуль або введено не число");
    } else {
        output(`${x} ${operation.trim()} ${y} = ${result}`);
    }
}
// 15 + 4 = 19
// 15 - 4 = 11
// 15 * 4 = 60
// 15 / 4 = 3.75
// 15 % 4 = 3
// Неможливо обчислити: ділення на нуль або введено не число
// Невідома операція: &
