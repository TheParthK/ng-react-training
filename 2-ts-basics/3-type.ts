type User = {
    id: number;
    name: string;
    email?: string;
}

let u: User = { id: 12, name: "qqq", email: "abc@123" }

type myData = string | number | boolean

let value: myData

value = "www"
value = 90
value = true
// value = []

