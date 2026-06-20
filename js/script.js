let InputNumber = document.getElementById("InputNumber");
let InputPIN = document.getElementById("InputPIN");
let LoginBTN = document.getElementById("LoginBTN");
let loginpart = document.getElementById("loginpart");
let error = document.getElementById("error");
let dashboardpart = document.getElementById("dashboardpart");
// Dashboardpart
let currentamount = document.getElementById("currentamount");
let addmoneyinput = document.getElementById("addmoneyinput");
let addmoneybtn = document.getElementById("addmoneybtn");
let CashoutInput = document.getElementById("CashoutInput");
let CashoutBtn = document.getElementById("CashoutBtn");


// LOGIN PART START

LoginBTN.addEventListener("click", () => {
    if (InputNumber.value == "01760038127" && InputPIN.value == "1234") {

        InputNumber.value = "";
        InputPIN.value = "";
        dashboardpart.removeAttribute("hidden");
        loginpart.style.display = "none";


    }
    else {
        error.removeAttribute("hidden");

    }

})

// LOGIN PART END


// CASH IN PART START

addmoneybtn.addEventListener("click", () => {


    let newaddamount = parseInt(addmoneyinput.value);
    let currentamountB = parseInt(currentamount.innerText);
    let result = newaddamount + currentamountB;
    currentamount.innerText = result;
    addmoneyinput.value = ""



})
// CASH IN PART END


// CASH OUT PART START

CashoutBtn.addEventListener("click", () => {
    let Withdraw = parseInt(CashoutInput.value);
    let currentamountB = parseInt(currentamount.innerText);

    let update = currentamountB - Withdraw

    currentamount.innerText = update;
    CashoutInput.value = ""



})



// CASH OUT PART END