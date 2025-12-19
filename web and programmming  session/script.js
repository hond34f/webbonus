document.writeln("this is  an external  javascript file")
console.log("hello")

var grade = 75;
if (grade>=90){

    document.writeln("A")
}

else if (grade >=80){
    document.writeln("b")


}else if (grade>=70){

    document.writeln("c")
}
function hello(){
console.log("hello")


}
console.log (hello())

function add(n1 , n2){
    var c = 3
    var val = n1 +n2
    console.log(val)
}


add()

console.log(add())

function multiply (num1,num2){
    let s=7

    var val = num1*num2
    return val
}

multiply(3,4)
console.log(multiply(3,4))

var y = function(){
console.log("this is y")
}
y()

function callAnotherFn(Fn){

    console.log("call another function")
    Fn()
}
callAnotherFn(()=>{
console.log("this is a parameter")
})

for (let i = 0 ; i < 5; i++){
    var d =2
    let f= 2
    console.log(i)
}
console.log(d)
// console.log(f)
var arr=[1,2,3,"name","string"]
console.log(arr[2])
arr.pop()
console.log(arr)
arr.push(90,70)
console.log(arr)
arr.splice(3,1,132)
console.log(arr)
arr.shift()
console.log(arr)
arr.unshift("first val")
console.log(arr)


var person ={
    name:"mohannad",
    age:20,
    hello:function(){
        console.log("hello "+this.name)
    }


}
person.hello



var person = {}
Object.assign(person,{id:1234})
console.log(person)

for(var k in person)
    console.log(k+" "+person[k])
function Person(name,age,major){
    this.name= name
    this.age= age
    this.major=major
}
var p2 =new Person("max",35,"IT")
console.log(p2.major)

function Animal(name){
    this.name=name
    
}

Animal.prototype.sound =function(){
    console.log(this.name+" msakes a sound ")
}

let a =new Animal("cat")
a.sound()

function  Dog(name){
    this.name=name
}
Dog.prototype= Object.create(Animal.prototype)
var d =new Dog("dog")
d.sound
class Animal2{
    constructor(name){
        this.name=name
    }

sound()
    {console.log(this.name+" msakes a sound ")}
}
class Dog2 extends Animal2{

    constructor(name){
        super(name)
    }
    
}
var d4 = new Dog2 ("puppy")
var a4 = new Animal2("elephant")
a4.sound()
d4.sound()

let  str = JSON.stringify(person)
console.log(str)