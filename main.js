// 15.1.2026 

let student = {
    Name: "abc",
    age: 34 ,
    designation: "Manager",
    isAlive: true
}

console.log(student)

let obj =[
    {
        Name: "abc",
        age: 34 ,
        designation: "Manager",
        isAlive: true
    },
    {
        Name: "cde",
        age: 76 ,
        designation: "Manager",
        isAlive: true
    },
    {
        Name: "gfg",
        age: 67 ,
        designation: "Manager",
        isAlive: true
    }
]

console.table(obj)

// 17.1.2026 (how to call all index at the same time using map)


let a = [1, 2, 3, 4, 5, 6, 7, 8, 9]

a.map((element)=>{
    console.log(element)
})

