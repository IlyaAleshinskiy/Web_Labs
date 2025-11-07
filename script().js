function printNumbers(from, to) {
    let rand = Math.random();
    console.log(Math.floor(rand * (to - from + 1)) + from);
}
// Передаём функцию-обёртку, а не результат вызова
setInterval(() => printNumbers(1, 10), 2000);