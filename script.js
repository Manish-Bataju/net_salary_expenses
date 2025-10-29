const salaryInput= document.getElementById('salaryInput'); 
const expensesInput = document.getElementById('expensesInput'); 
const calculate = document.getElementById('calculate_btn'); 
const messageDisplay = document.getElementById('message'); /*alt+shift+A for multi line comment */

calculate.addEventListener("click", ()=> {
    const salary = parseFloat(salaryInput.value) || 0;
    const expenses = parseFloat(expensesInput.value) || 0;

if ( salary > expenses ){
    messageDisplay.textContent = `You have saved $${salary - expenses} this month.`;
}else if( salary < expenses){
    messageDisplay.textContent = `You have lost $${expenses - salary} this month.`;
}else{
    messageDisplay.textContent = `Your balance hasn\'t changed.`;
}
});