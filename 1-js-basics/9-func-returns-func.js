// functions returns a func


function greeting(choice) {
    let indianGreeting = (name) => { return `Namaste ${name}` }
    let japaneseGreeting = (name) => { return `Konnichiwa ${name}` }
    let americanGreeting = (name) => { return `Wassup ${name}` }

    switch (choice) {
        case 1: return indianGreeting;
        case 2: return japaneseGreeting;
        case 3: return americanGreeting;
        default: return (n) => { return "Hello " + n };
    }

}

let gr = greeting(3)
console.log(gr('Parth'));



