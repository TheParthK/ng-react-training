let arr = []

arr.push(10, 20, 30, 40, 33)

arr.forEach((n) => {
    console.log("element = ", n);
})






let mulof3 = arr.filter((element) => { return element % 3 == 0 })

console.log(mulof3);

let index = arr.findIndex((element) => { return element == 33 })

console.log(index > -1 ? `Found at index -> ${index}` : "Not Found");

let sqArr = arr.map((element) => { return Math.pow(element, 2) })

console.log(sqArr);
