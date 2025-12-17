function add(n1 = 10, n2 = -10) { // default params
    return n1 + n2
}

console.log(
    add(100)
);
console.log(
    add(100, 200)
);
console.log(
    add(100, 400, 10000)
);
console.log(
    add(undefined, 10)
);