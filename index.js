let num1 = 10
let num2 = 5

document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2
let resultEL = document.getElementById("result-el")

function add()
{
    let sum = num1+num2
    resultEL.textContent = "Sum: "+sum
    
    
}

function sub()
{
    let dif = num1-num2
    resultEL.textContent =  "Difference: "+ dif
    
}

function mul()
{
    let pro = num1*num2
    resultEL.textContent =  "Product: "+ pro
    
}

function div()
{
    let quo = num1/num2
    resultEL.textContent =  "Qoutient: "+quo

}

