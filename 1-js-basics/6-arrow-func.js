// arrow function = lambda functions


// Named Function

function f1() {
    console.log("hi");
    return 10

}


// arrow function 

let f = () => { console.log("Hello"); }

f1()
f()

let z = f1() // return value of f1

let y = f1 // assigning function itself to a variable

console.log("Typeof f ->", typeof (f),
    "\nTypeof y ->", typeof (y),
    "\nTypeof z ->", typeof (z)
);

y()
console.log(y());

// z() -> incorrect 