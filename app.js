//Page 02
var weather = "Rainy"

function weatherToday(){
    console.log(`Today is ${weather} waether outside`);
}
weatherToday() //Output : Today is Rainy weather outside (var is global scope)


let weathers = "Rainy"

function weatherToday(){
    console.log(`Today is ${weathers} weather outside`);
}
weatherToday()  //output: Reference Error (let is block scope)



const weatherss = "Rainy"

function weatherToday(){
    console.log(`Today is ${weatherss} weather outside`);
}
weatherToday()  //output: Reference Error (const is block scope)




//Page 03
function sum(){
    var num1 = 23
    var num2 = 34
}
console.log(`the sum is ${num1+num2}`);
sum()  //var is function scope


function sum(){
    let num3 = 23
    let num4 = 34
}
console.log(`the sum is ${num3+num4}`);
sum()  //let is function scope


function sum(){
    const num5 = 23
    const num6 = 34
}
console.log(`the sum is ${num5+num6}`);
sum()  //const is function scope


//Page 04
if(true){
    var x = 2
    let y = "laptop"
    const z = 34  
}
console.log(x);// 2 printed
console.log(y); //reference error
console.log(z); //reference error


//page 05
console.log(q);
var q= 34 //Hoisting in var (undefined)

console.log(n);
let n = "new" 
console.log(n); // Reference error in let

console.log(n);
const m = "new" 
console.log(n)  // Reference error in const


//page 07
var x = "reassign"
x = "reassigned"

let z = "reassign"
z = "reassigned"

const t = "reassign"
t = "can't be reassigned" //Type error cannot be reassigned


//page 06
var x = "can be redeclared"
let z = "can't be redeclared"
const t = "can't be redeclared"


//page 08
console.log(o);
let o = "new" //reference error variable is in Temporal Dead Zone

console.log(p);
const p = "new"  //reference error variable is in Temporal Dead Zone



//page 10
function counting() {
    for (var i = 1; i <= 10; i++) {
        console.log(i);
    }
    console.log(i);
}
counting() //Useful if we want a variable accessible anywhere inside a function

for (let j = 1; j <= 10; j++) {
    setTimeout(() => {
        console.log(j);
    }, 1000)
} //it shows block scope of let by creating a new j variable after each iteration and gives result 1-10

const intro = {
    name: "tanzeel",
    age: 23
}
intro.age = 24 //can be modified
console.log(intro); //used where values can't be reassigned


//page 11
let firstName = "Tanzeel"
let lastName = "Qamar"
console.log(`Full Namee: ${firstName} ${lastName}`);


//page 12
let address = `House No. 123
ABC road
Karachi
Pakistan`
console.log(address);



//page 13
let number1 = 345
let number2 = 987
console.log(`The Sum is: ${number1 + number2}`);



//page 14
function product(a, b) {
    return (a * b)
}

let a = 45
let b = 98

let result = `the product of ${a} and ${b} is: ${product(a, b)}`
console.log(result);


//page 15, 16
function myTag(string, ...values) {
    let output = ""
    for (let i = 0; i <= string.length; i++) {
        output += string[i]
        if (i < values.length) {
            output += values[i]
        }
    }
    return output.toUpperCase()
}
let name = "tanzeel"
let uni = "UOK"
let results = myTag`My name is ${name} i have graduated from ${uni}`
console.log(results);



//page 17
let currentHour = new Date().getHours()
let time = `${currentHour < 12 ? "Good Morning" : "GoodAfternoon"}`
console.log(time);


//page 18
let shoppingList = ["clothes", "shoes", "jewelery", "perfume"]
let list = `<ul>
${shoppingList.map(item => `<li>${item}</li>`).join("")}
</ul>
`
document.getElementById("list").innerHTML = list



//page 19
let backTick = `This is Backtic : \` `
console.log(backTick);



//page 20
let cars = [
    {
        name: "Mercedes",
        color: "Black",
        model: 2012
    },
    {
        name: "BMW",
        color: "White",
        model: 2006
    },
    {
        name: "Audi",
        color: "Black",
        model: 2018
    }
]

let table = `<table>
<tr>
<th>Car</th>
<th>Color</th>
<th>Model</th>
</tr>
${cars.map(cars => `<tr>
    <td>${cars.name}</td>
     <td>${cars.color}</td>
      <td>${cars.model}</td></tr>`).join("")}
</table>`
console.log(table);//console 
document.getElementById("table").innerHTML = table  // DOM


//page 21
let age = prompt("Enter your age")
let canVote = `${age > 18 ? "Eligible for vote" : "Not Eligible"}`
console.log(canVote);


//page 22
let number = prompt("enter a number")
let evenOrOdd = `${number % 2 != 0 ? "Odd" : "Even"}`
console.log(evenOrOdd);



//page 23
let score = prompt("Enter your score")
let grade = `${score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "Fail"}`
console.log(grade);



//page  24
let isLoggedIn = true
let statusMessage = `${isLoggedIn ? "Welcome Back!" : "please log in"}`
console.log(statusMessage);


//page 25
let isMember = true
let purchaseAmount = 279
let discount = `${isMember && purchaseAmount > 100 ? purchaseAmount * 0.1 : 0}`
console.log(discount);


//page 26
function maxValue(a, b) {
    return (a > b ? a : b)
}
console.log(maxValue(23, 67));// 67 output
console.log(maxValue(98, 54)); // 98 output

//page 27
function greet(names) {
    let names = prompt("enter your name")
    return names === "" ? "Hello Guest" : `Hello ${names}`
}
console.log(greet());


//page 28
let arrNumber = [1, 2, 3, 4, 5, 6, 7, 8, 9]
let newArr = arrNumber.map(num => num % 2 != 0 ? num * 3 : num * 2)
console.log(newArr);


//page 29
let vegies = ["onion", "potato", "pea", "cucumber"]
let lists = vegies.filter(str => str.length > 3)
console.log(lists);


//page 30
let originalArr = ["name", "class", "roll no", "subject"]
let copiedArr = [...originalArr]
console.log(originalArr);
console.log(copiedArr);
console.log(originalArr === copiedArr); //false


//page 31
let arr1 = [1, 2, 3, 4]
let arr2 = [5, 6, 7, 8]
let mergedArr = [...arr1, ...arr2]
console.log(mergedArr);



//page 32
let numbers = [4, 5, 6]
let addArr = [1, 2, 3, ...numbers, 7, 8, 9]
console.log(addArr);


//page 33
let originalObj = {
    name: "tanzeel",
    class: 7,
    roll: 123
}
let copiedObj = { ...originalObj }
console.log(originalObj);
console.log(copiedObj);
console.log(originalObj === copiedObj);



//page 34
let obj1 = {
    names: "ABC",
    class: 7,
    roll: 678
}
let obj2 = {
    name: "DEF",
    class: 7,
    rollNo: 236
}
let mergedObj = { ...obj1, ...obj2 }
console.log(mergedObj);



//page 35
let user = {
    name: "Fariba",
    age: 19,
    email: "abc@gmail.com"
}
let updatedUser = { ...user, addresss: "ABC road" }
console.log(updatedUser);


//page 36
function sum(a, b, c) {
    return a + b + c
}
let nums = [23, 6, 34]
let ans = sum(...nums)
console.log(ans);


//page 37
function combineArray(...arrays) {
    return [].concat(...arrays)
}
let arr3 = [1, 2, 43, 2, 5, 8]
let arr4 = [23, 67, 32, 12]
let combined = combineArray(arr3, arr4)
console.log(combined);


//page 38
function multiply(factor, ...numberss) {
    return numberss.map(num => num * factor)
}
console.log(multiply(4, 5, 3, 2));


//page 39
let nestedArr = [[1, 2, 3], [4, 5, 6]]
let copied = [...nestedArr]
copied[1][1] = 43
copied[0].push(12)
console.log(nestedArr);
console.log(copied);


//page 40
function sums(...argument) {
    return argument.reduce((total, num) => total + num, 0)
}
console.log(sums(12, 65, 32));



//page 41
function average(...arg) {
    let avg = arg.reduce((total, num) => total + num, 0)
    return arg / avg.length
}
console.log(average(7, 54, 2, 43));



//page 42
let numbr = [1, 2, 3, 4, 5]
let [first, ...rest] = numbr
console.log(first);
console.log(rest);



//page 43
let colors = ["orange", "yellow", "brown", "black", "blue"]
let [, , ...remaining] = colors
console.log(remaining);



//page 44
let person = { name: "tanzeel", email: "abc@gmail.com", age: 10, address: "karachi" }
let { namesss, emails, ...rests } = person
console.log(namesss);
console.log(emails);
console.log(rests);



//page 45
let student = {
    id: 3045,
    name: "areeba",
    grades: "A",
    info: {
        age: 20,
        major: "marketing"
    }
}
let { id, nam, info: { major }, ...restt } = student

console.log(id);
console.log(nam);
console.log(major);
console.log(restt);




//page 46
function filterEven(...args) {
    return args.filter(num => num % 2 == 0)
}
console.log(filterEven(23, 65, 34, 12, 55, 90));



//page 47
function combineAndSort(...argss) {
    return argss.concat().sort((a, b) => a - b)
}
console.log(combineAndSort([1, 2, 3], [4, 5, 6]));



//page 48
let fruits = ["apple", "banana", "cherry"]
let [firstfruit, secondfruit, thirdfruit] = fruits
console.log(firstfruit);
console.log(secondfruit);
console.log(thirdfruit);




//page 49
let color = ["red", "green", "blue", "yelow"]
let [pricolor, , tercolor] = color
console.log(pricolor);
console.log(tercolor);



//page 50
let j = [1, 2, 3, 4, 5]
let [firstnum, ...restnum] = j

console.log(firstnum);
console.log(restnum);




//page 51
let persons = {
    name: "sara",
    age: 20,
    city: "karachi"
}
let { naam, ages, city } = persons
console.log(naam);
console.log(ages);
console.log(city);



//page 53
let settings = {

    theme: "dark",
    language
}

let { theme, language = "english" } = settings

console.log(theme);
console.log(language);




//page 54
let nestArr = [[1, 2], [3, 4], [5, 6]]
let [[c], [d], [e]] = nestArr
console.log(c);
console.log(d);
console.log(e);


//page 55
let profile = {
    username: "tanzeel",
    details: {
        email: "abc@gmail.com",
        address: "karachi"
    }
}
let { username, details: { mail, addresses } } = profile

console.log(username);
console.log(mail);
console.log(addresses);



//page 56
let data = {
    ids: "1209",
    infos: [{ name: "alice" }, { age: 25 }]
}
let { idss, infos: [{ namee }, { agess }] } = data

console.log(idss);
console.log(namee);
console.log(agess);


//page 57
function printCoordinates([x, y]) {
    console.log("x:", x);
    console.log("y:", y);
}

printCoordinates([10, 20]);
printCoordinates([80, 25]);



//page 58
function displayUser({ name, age }) {
    console.log(`name: ${name}`);
    console.log(`age: ${age}`)
}
displayUser({ name: "tanzeel", age: 32 })
displayUser({ name: "areeba", age: 22 })



//page 59
let book = {
    title: "Coraline",
    author: "Neil Gaimann",
    year: 2015
}
let arrlist = Object.keys(book)
console.log(arrlist);




//page 61
let product = {
    name: "laptop",
    price: 89000,
    category: "electronics"
}
let keys = Object.keys(product)
keys.forEach(key => {
    console.log(`${key}: ${product[key]}`);
})



//page 62
let movie = {
    title: "swan lake",
    director: "unknown",
    year: 2001,
    genre: "disney"
}
let movieArr = Object.values(movie)
console.log(movieArr);



//page 63
let scores = {
    math: 90,
    science: 87,
    english: 80
}
let scoreArr = Object.values(scores)
let total = scoreArr.reduce((total, num) => total + num, 0)
console.log(total);



//page 64
let users = {
    username: "tanzeel",
    email: "abc",
    location: "karachi"
}
Object.keys(users).forEach(key => {
    console.log(`${key} : ${users[key]}`);
})



//page 65
let car = {
    make: "Toyota",
    model: "Corolla",
    Year: 2022
}
let enteries = Object.entries(car)
console.log(car);




//page 66
let personn = {
    firstName: "Tanzeel",
    lastName: "Qamar",
    age: 22
}
let entriess = Object.entries(personn)
console.log(entriess);




//page 67
let setting = {
    theme: "dark",
    notifications: "ON",
    privacy: "done"
}
Object.entries(setting).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
})




//page 68
let inventory = {
    apples: 50,
    bananas: 6,
    oranges: 40,
    grapes: 250
}

let inventoryKey = Object.keys(inventory).filter(key => inventory[key] > 10
)
console.log(inventoryKey);




//page 69
let temperatures = {
    morning: 20,
    afternoon: 35,
    evening: 29
}
let temperaturesEnteries = Object.entries(temperatures)
let conversion = temperaturesEnteries.map(([key, value]) => {
    return [key, (value * 9 / 5) + 32]
})

let arrToObj = Object.entries(conversion)
console.log(arrToObj);



//page 70
let roles = {
    admin: "anonymous",
    editor: "anonymous",
    viewer: "us"
}
let rolesEntries = Object.entries(roles)
let swap = rolesEntries.map(([key, value]) => [value, key])
let toObj = Object.entries(swap)
console.log(toObj);




//page 71
let nmbrs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

function filterAndMap(arr, filterFn, mapFn) {
    return arr.filter(filterFn).map(mapFn)
}

let fAndn = filterAndMap(nmbrs, num => num % 2 !== 0, num => num * num)
console.log(fAndn);



//page72
let words = ["apple", "banana", "cherry",
    "date"]

function sortAndReduce(arr, sortFn, reduceFn) {
    return arr.sort(sortFn).reduce(reduceFn)
}
let sAndr = sortAndReduce(words, (a, b) => a.localeCompare(b), (acc, curr) => acc + curr)//acc = accumulator(combination of element), curr = current element

console.log(sAndr);




//page 73
function printGreeting(message) {
    console.log(message);
}

function greet(name, callback) {
    let message = `Hello ${name}!`
    callback(message)
}
greet("tanzeel", printGreeting)




//page 74
function displayData(data) {
    console.log(`Fetched data: ${data}`);
}

function fetchData(callback) {
    console.log("Fetching...");
    setTimeout(() => {
        let data = { id: 1, name: "tanzeel" }; callback(data)
    }, 2000)
}

fetchData(displayData)



//page 75
let add = (a, b) => a + b
console.log(add(3, 5));



//page 76
let square = [1, 2, 3, 4, 5]
let finalAns = square.map(num => num * num)
console.log(finalAns);




//page 77
function outer() {
    let x = 67
    function inner() {
        console.log(x);
    }
    inner()
}
outer()





//page 78
function createCounter() {
    let count = 0
    return function () {
        count++
        console.log(count);

    }
}

let count1 = createCounter()
let count2 = createCounter()

console.log("counter 1:");
count1()
count1()
count1()

console.log("counter 2:");
count2()
count2()
count2()



//page 79
function greet(name, message = "Hello") {
    console.log(`${message}, ${name}`);

}
greet("tanzeel")//hello tanzeel
greet("tanzeel", "welcome")// welcome tanzeel



//page 80
function calculateArea(width = 10, height = 5) {
    return width * height
}
console.log(calculateArea());
console.log(calculateArea(20, 11));




//page 81
let squares = [1, 2, 3, 4, 5]
let finalAnss = squares.map(num => num * num)
console.log(finalAnss);


//psge 82
let word = ["apple", "mango", "banana"]
let uppercase = word.map(str => str.toUpperCase())
console.log(uppercase);




//page 83
let even = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let extractEven = even.filter(num => num % 2 === 0)
console.log(extractEven);



//page 84
// let word = ["apple", "mango", "banana"]
let extract5 = word.filter(str => str > 5)
console.log(extract5);



//page 85
let q = [1, 2, 3, 4]
q.forEach(num => console.log(num)
)



//page 86
// let word = ["apple", "mango", "banana"]
let lengths = word.forEach(str => lengths.push(str.length))
console.log(lengths);




//page 87
//let q = [1,2,3,4]
let sum = q.reduce((total, num) => total + num, 0)
console.log(sum);




//page 88
let concat = ["Hello", "world",
    "this", "is", "JavaScript"]
let concatenated = concat.reduce((acc, curr) => acc + " " + curr)
console.log(concatenated);




//page 89
let nmbr = [1, 3, 5, 7, 8]

let hasEven = nmbr.some(num => num % 2 === 0)
console.log(hasEven);



//page 90
let char = ["Hello", "world",
    "this", "is", "JavaScript"]
let checkChar = char.reduce(word => word.length > 5)
console.log(checkChar);




//page 91
let evenNumber = [2, 4, 6, 8, 10]
let checkEven = evenNumber.every(num => num % 2 === 0)
console.log(checkEven);




//page 92
let animals = ["elephatn", "giraffe", "hippopotamus"]
let checkAnimals = animals.every(word => word.length > 5)
console.log(checkAnimals);



//page 93
let nmbrr = [1, 3, 5, 7, 8]

let hasEvenn = nmbrr.find(num => num % 2 === 0)
console.log(hasEvenn);



//page 94
let checkAnimalss = animals.find(word => word.length > 5)
console.log(checkAnimalss);



//page 95
let findindex = nmbrr.findIndex(num => num % 2 === 0)
console.log(findindex);



//page 96
let findindexx = animals.findIndex(word => word.length > 5)
console.log(findindexx);


//page 97
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}
delay(2000).then(() => {
    console.log("Hello World");

})



//page 98
function fetchData() {
    return new Promise((resolve) => {
        let data = {
            id: 1,
            name: "tanzeel"
        }
        setTimeout(() => resolve(data), 1000);
    })
}
fetchData().then(data => {
    console.log(data);
})


//page 99
function fetchUserData() {
    return new Promise((resolve, reject) => {
        let userData = {
            name: "Tanzeel",
            //age:22
        }
        setTimeout(() => {
            if (userData.age !== undefined) {
                resolve(userData)
            } else {
                reject("Error, Age property is missing")
            }
        }, 1000);
    })
}
fetchUserData().then(data => console.log(data)
).catch(error => console.log(error))



//page 100
function getWeather() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 //means 50% chance
            if (success) {
                let weatherData = {
                    temperature: 28,
                    condition: "Sunny",
                    city: "Karachi"
                }
                resolve(weatherData)
            }
            else {
                reject("Error")
            }
        }, 1000)
    })
}

getWeather().then(data => console.log(data)).catch(error => console.log(error))




//page 101
async function greet() {
    await delay(2000)
    console.log("hello world");
}
greet()


//page 102
async function getUserData() {
    try {
        let data = await fetchUserData()
        console.log(data);
    }
    catch (error) {
        console.log(error);
    }
}
getUserData()



//page 103
function fetchUser() {
    return new Promise((resolve, reject) => {
        let userData = {
            name: "sara",
            age: 22
        }
        setTimeout(() => resolve(userData), 1000);
    });
}

function fetchPost() {
    return new Promise((resolve, reject) => {
        let posts = ["officer", "Sr. officer", "executive"]
        setTimeout(() => resolve(posts), 1000);
    });
}

async function getUserAndPosts() {
    try {
        let fetchuser = await fetchUser()
        let fetchpost = await fetchPost()
        console.log(`${fetchuser}, ${fetchpost}`);
    } catch (error) {
        console.log(error);
    }
}
getUserAndPosts()


//page 104
function fetchUser() {
    return new Promise((resolve, reject) => {
        let userData = {
            // name:"sara",
            // age:22
        }
        setTimeout(() => {
            if (userData !== undefined) {
                resolve(userData)
            }
            else {
                reject("error!")
            }
        }, 1000);
    });
}

async function getUserInfo() {
    try {
        let userInfo = await fetchUser()
        console.log(userInfo);
    }
    catch (error) {
        console.log(error);

    }
}



//page 105
function apiCall() {
    return new Promise((resolve, reject) => {
        let random = Math.random() * 2000 + 500
        let success = Math.random() * 0.3
        setTimeout(() => {
            if (success) {
                resolve("Resolved API Call")
            } else {
                reject("Error resolving API Call")
            }
        }, random);
    });
}

async function getData() {
    try {
        let data = await apiCall()
        console.log("Success", data);
    } catch (error) {
        console.log("Error!", error);
    }
}
getData()


//------------------------------------------------------THE END---------------------------------------------------------
