function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function printNumbers(from, to) {
    let current = from;
    const intervalId = setInterval(() => {
        // Пропускаем непростые числа
        while (current <= to && !isPrime(current)) {
            current++;
        }

        if (current > to) {
            clearInterval(intervalId); // завершаем
            return;
        }

        console.log(current);
        current++; // переходим к следующему числу
    }, 2000);
}
/*
function printNumbers(from, to) {
    let current = from;

    function next() {
        // Пропускаем непростые числа
        while (current <= to && !isPrime(current)) {
            current++;
        }

        if (current > to) return; // завершаем

        console.log(current);
        current++;

        // Запускаем следующий вывод через 2 секунды
        setTimeout(next, 2000);
    }

    next(); // запуск первого вывода сразу
}*/
printNumbers(10,30)