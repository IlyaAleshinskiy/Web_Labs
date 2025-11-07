// Базовый класс: Сказочный персонаж
class Character {
    constructor(name, realm) {
        this._name = name;
        this._realm = realm; // Мир, откуда персонаж
    }
    get name() {
        return this._name;
    }
    set name(value) {
        if (typeof value === 'string' && value.length > 0) {
            this._name = value;
        } else {
            throw new Error('Имя должно быть непустой строкой');
        }
    }
    get realm() {
        return this._realm;
    }
    set realm(value) {
        if (typeof value === 'string' && value.length > 0) {
            this._realm = value;
        } else {
            throw new Error('Мир должен быть непустой строкой');
        }
    }
    introduce() {
        console.log(`Я — ${this._name} из ${this._realm}.`);
    }
    performAction() {
        console.log(`${this._name} совершает волшебное действие.`);
    }
    tellStory() {
        console.log(`${this._name} рассказывает сказку о своём мире.`);
    }
}

class Dragon extends Character {
    constructor(name, realm, color, treasure) {
        super(name, realm); // вызов конструктора родителя
        this._color = color;        // цвет чешуи
        this._treasure = treasure;  // количество золотых монет
    }
    get color() {
        return ("Color = " + this._color);
    }
    set color(value) {
        if (typeof value === 'string' && value.length > 0) {
            this._color = value;
        } else {
            throw new Error('Цвет должен быть непустой строкой');
        }
    }
    get treasure() {
        return this._treasure;
    }
    set treasure(value) {
        if (typeof value === 'number' && value >= 0) {
            this._treasure = value;
        } else {
            throw new Error('Количество сокровищ должно быть неотрицательным числом');
        }
    }
    roar() {
        console.log(`${this._name} издаёт громкий рёв!`);
    }
    guardTreasure() {
        console.log(`${this._name} охраняет ${this._treasure} золотых монет.`);
    }
    //Переопределение
    performAction() {
        console.log(`${this._name} извергает огонь и защищает свою пещеру!`);
    }
    sleepOnTreasure() {
        console.log(`${this._name} сладко спит, уткнувшись в золото.`);
    }
}

const dragon = new Dragon("Смауг", "Горы Эребор", "Тёмно-красный", 10000);

console.log("Имя:", dragon.name);
console.log("Мир:", dragon.realm);
console.log("Цвет:", dragon.color);
console.log("Сокровищ:", dragon.treasure);

dragon.introduce();           // унаследованный метод
dragon.tellStory();           // унаследованный метод
dragon.roar();                // собственный метод
dragon.guardTreasure();       // собственный метод
dragon.sleepOnTreasure();     // собственный метод

dragon.treasure = 15000;
dragon.color = "Огненно-оранжевый";
console.log("\nПосле обновления:");
dragon.guardTreasure();