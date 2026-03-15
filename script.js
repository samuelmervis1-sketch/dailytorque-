let cars = [

{
brand:"ford",
model:"ford mustang",
clues:["American muscle car","V8 engine","Very popular sports coupe"],
hint:"Brand starts with F"
},

{
brand:"chevrolet",
model:"chevrolet corvette",
clues:["American sports car","Mid engine","Competes with supercars"],
hint:"Brand starts with C"
},

{
brand:"lamborghini",
model:"lamborghini aventador",
clues:["Italian supercar","V12 engine"],
hint:"Brand starts with L"
},

{
brand:"ferrari",
model:"ferrari 488",
clues:["Italian","Twin turbo V8"],
hint:"Brand starts with F"
},

{
brand:"mclaren",
model:"mclaren 720s",
clues:["British supercar","720 horsepower"],
hint:"Brand starts with M"
}

]

let mode=""
let currentCar

function startGame(selected){

mode = selected

document.getElementById("menu").style.display="none"
document.getElementById("game").style.display="block"

currentCar = cars[Math.floor(Math.random()*cars.length)]

let clues = currentCar.clues

let list = document.getElementById("clues")

list.innerHTML=""

clues.forEach(c=>{
let li=document.createElement("li")
li.innerText=c
list.appendChild(li)
})

}

function checkAnswer(){

let answer=document.getElementById("answer").value.toLowerCase()

let correct

if(mode==="easy") correct=currentCar.brand
if(mode==="medium") correct=currentCar.model
if(mode==="hard") correct=currentCar.model

if(answer.includes(correct)){
document.getElementById("result").innerText="✅ Correct!"
}
else{
document.getElementById("result").innerText="❌ Try again"
}

}

function getHint(){
alert(currentCar.hint)
}