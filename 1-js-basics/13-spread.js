// similar to rest param

let arr = ["BLR", "KLK", "MUM", "HYD", "DEL"]

// spread op also for copying objects

console.log(...arr);

let arr2 = [...arr]

arr[1] = "KOL"

console.log(arr2);
console.log(arr);
