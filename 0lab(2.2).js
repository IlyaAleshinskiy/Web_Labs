let messages = [
    {text: "Hello", from: "John"},
    {text: "How goes?", from: "John"},
    {text: "See you soon", from: "Alice"}
];

// Структура для отслеживания прочитанных сообщений
const readMessages = new WeakSet();

// Функция "прочитать" сообщение
function markAsRead(message) {
    readMessages.add(message);
}

// Функция проверки
function isRead(message) {
    return readMessages.has(message);
}

// Пример использования
markAsRead(messages[0]);
console.log(isRead(messages[0])); // true
console.log(isRead(messages[1])); // false