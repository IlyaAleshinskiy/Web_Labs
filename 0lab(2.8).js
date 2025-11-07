function invokeAfterDelay(fn, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = fn();
            resolve(result);
        }, delay);
    });
}
const getRandom = () => Math.random();

invokeAfterDelay(getRandom, 1000)
    .then(result => {
        console.log('Случайное число:', result);
    });