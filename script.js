// function changename() {
//     document.getElementById("sr").innerHTML = "Sri Rajesh University";
// }
// function changename(){
//     document.getElementById("name").innerHTML = "Bullshit University"
    
// }
// function changenameback(){
//     document.getElementById("name").innerHTML = "SR University"
    
// }
function add(){
    let num1=document.getElementById("num1").value
    let num2=document.getElementById("num2").value
    let k=parseFloat(num1)+parseFloat(num2)
    document.getElementById("result").innerHTML=k
}

function sub(){
    let num1=document.getElementById("num1").value
    let num2=document.getElementById("num2").value
    let k=parseFloat(num1)-parseFloat(num2)
    document.getElementById("result").innerHTML=k
}

function mul(){
    let num1=document.getElementById("num1").value
    let num2=document.getElementById("num2").value
    let k=parseFloat(num1)*parseFloat(num2)
    document.getElementById("result").innerHTML=k
}

function div(){
    let num1=document.getElementById("num1").value
    let num2=document.getElementById("num2").value
    let k=parseFloat(num1)/parseFloat(num2)
    document.getElementById("result").innerHTML=k
}
