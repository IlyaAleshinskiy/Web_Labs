function sum(a){
    return(b) => {
        return(c) => a + b + c;
    }
}

console.log(sum(4)(6)(1));
console.log(sum(9)(9)(1));
console.log(sum(1)(3)(1));