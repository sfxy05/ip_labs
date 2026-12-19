// Лабораторна робота #11, варіант 1
// Робота з функціями та функціональними виразами у JavaScript
// Яцун Софія, ТК-41

// ============ Завдання 1. Сума чисел від 1 до n ============
console.log("Завдання 1: calculateSum");

function calculateSum(n) {
    let total = 0;
    while (n > 0) {
        total += n;
        n--;
    }
    return total;
}

console.log(calculateSum(5));  // 15
console.log(calculateSum(36)); // 666
console.log(calculateSum(1));  // 1

// ============ Завдання 2. Функціональний вираз ============
console.log("Завдання 2: multiply");

const multiply = function (a, b) {
    return a * b;
};

console.log(multiply(12, 11)); // 132
console.log(multiply(-3, 8));  // -24

// ============ Завдання 3. Стрілкова функція ============
console.log("Завдання 3: power");

const power = (a, b) => Math.pow(a, b);

console.log(power(3, 4));  // 81
console.log(power(7, 1));  // 7
console.log(power(2, -3)); // 0.125

// ============ Завдання 4. Рекурсія ============
console.log("Завдання 4: harmonicSeries");

// 1 + 1/2 + 1/3 + ... + 1/n
function harmonicSeries(n) {
    if (n === 1) {
        return 1; // найпростіший випадок, на ньому рекурсія завершується
    }
    return harmonicSeries(n - 1) + 1 / n;
}

console.log(harmonicSeries(1)); // 1
console.log(harmonicSeries(2)); // 1.5
console.log(harmonicSeries(5).toFixed(3)); // 2.283

// ============ Завдання 5. Замикання ============
console.log("Завдання 5: createMultiplier");

function createMultiplier(multiplier) {
    return (number) => multiply(number, multiplier); // multiplier береться із замикання
}

const triple = createMultiplier(3);
const daysToHours = createMultiplier(24);

console.log(triple(14));     // 42
console.log(daysToHours(7)); // 168

// ============ Завдання 6*. Колбек для множини Set ============
console.log("Завдання 6*: processSet");

function processSet(set, callback) {
    const processed = new Set();
    for (const value of set.values()) {
        processed.add(callback(value));
    }
    return processed;
}

const tripDays = new Set([2, 4, 10]); // тривалість подорожей у днях
console.log(processSet(tripDays, daysToHours));     // Set(3) { 48, 96, 240 }
console.log(processSet(tripDays, calculateSum));    // Set(3) { 3, 10, 55 }
console.log(processSet(tripDays, (d) => power(d, 2))); // Set(3) { 4, 16, 100 }

const cities = new Set(["Париж", "Рим", "Токіо"]);
console.log(processSet(cities, (city) => city[0])); // Set(3) { 'П', 'Р', 'Т' }
