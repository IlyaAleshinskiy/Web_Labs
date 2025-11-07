function delay(f, ms) {
    return function (...args){
        setTimeout(()=> f.apply(this, args), ms);
    };
}
function f(x){
    console.log(x);
}
let f1000 = delay(f,1000);
let f2000 = delay(f,2000);
f1000("1 секунда");
f2000("2 секунды");