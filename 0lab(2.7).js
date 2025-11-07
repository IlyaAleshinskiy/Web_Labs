class FormatError extends SyntaxError {
    constructor(message) {
        super(message); // вызываем конструктор родителя (SyntaxError)
        this.name = 'FormatError';
    }
}

try {
    let err = new FormatError("ошибка форматирования");
    throw err;
} catch(err) {
    console.log(err.message); // "ошибка форматирования"
    console.log(err.name);    // "FormatError"
    console.log(err.stack);   // стек вызовов (содержит трассировку)

    console.log(err instanceof FormatError); // true
    console.log(err instanceof SyntaxError); // true
    console.log(err instanceof Error);       // true
}
