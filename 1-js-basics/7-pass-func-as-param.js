// pass function as param in another function
// synchronous callback pattern


function calculate(fname, eval_func) {
    console.log("\nhi", fname);
    eval_func(12)
}

function square(num) {
    let numsq = Math.pow(num, 2)
    console.log(`${num}^2 = ${numsq}`);
    // return numsq
}

calculate("Parth", square)


calculate("P", (num) => {
    console.log(`${num}^3 = ${Math.pow(num, 3)}`);
})