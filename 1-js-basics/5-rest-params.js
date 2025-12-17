// REST Paramaters  -> variable number of args


function addMany(fName, ...nums) { // caller can pass any number of params
    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i]
    }

    console.log("Hi", fName, "your sum is", sum);

    return sum
}


console.log(addMany("Parth", 1, 2, 3, 4, 5));


// params are used as array