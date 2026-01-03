/*
var x=20
function foo(){
    console.log(x)
    var x =10
}


console.log('5'+3)
console.log('5'-3)



console.log(5 == '5')
console.log(5 ==='5')




console.log(1<2<3)
console.log(3>2>1)


const arr=["Rahul","Ranjeet","Nana","Nani"]


const changeValue = document.getElementById("hello");
let index =0
changeValue.onclick = () => {
  changeValue.innerText = arr[index]; // ✅ text बदलतो
  index ++
};

//console.log (name)
//let name

console.log(0.1+0.2 ===0.3)

function blockFor5Seconds(){
  const start =Date.now()
  while (Date.now() - start <2000){}
}

console.log("Blocking started...")
blockFor5Seconds()
console.log ("Blocking ended!")

const arr=[1,2,3]
  arr[4]=5
  console.log(arr.length)
console.log(arr)

const {0:a}=[10,20,30,40]
console.log(a)*/


function rahulMark(m,s,e){
  return m+s+e
}


function rahulPercentage(total){
  return (total/300)*100
}


function rahulGrade(percentage){
  if (percentage >=90)return "A+"
  if(percentage>=80)return "A"
  if (percentage>=60)return "B"
  if (percentage>=40)return "C"
  return "Fail"
}

function rahulResult(){
  let m = Number (document.getElementById("maths").value)
  let s = Number(document.getElementById("science").value)
  let e =Number(document.getElementById("english").value)

let  total = rahulMark(m,s,e)
let percentage=rahulPercentage(total)
let grade= rahulGrade(percentage)

document.getElementById("total").innerHTML ="total Marks"+total
document.getElementById("percentage").innerHTML = "percentage"+percentage
document.getElementById ("grade").innerHTML= "grade" +grade

}