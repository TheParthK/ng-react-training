let obj = { fn: "Parth", age: 21, city: "BLR" }


let c = obj.city

console.log(c);


let prop = "age"

let c1 = obj[prop]

console.log(c1);

// desctructuring

let { city } = obj

console.log(city);


let { city: c2 } = obj

console.log(c2);

