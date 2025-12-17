// func returns func + CLOSURE


function factory(n, step) {
    function incremetor() {
        n = n + step
        console.log("value = ", n);
        return n

    }
    return incremetor
}

// let x = 2;

// incremetor(x);
// incremetor(x);

let inc = factory(2, 2)
inc()
inc()
inc()
inc()

// // console.log(x);

// let inc1 = factory(100)
// x = inc1()
// console.log("x=", x);

// inc1()
// inc1()
// inc1()

// console.log("x=", x);

