const validPin = 1234;
const transactionData = [];
// function to get into value number
function getInputNumberValue(id){
     const inputField = parseInt(document.getElementById(id).value);
     return inputField;
}
// function to get value
function getInputValue(id){
    const inputField = document.getElementById(id).value;
    return inputField;
}
// function to get inner text
function getInputInnerValue(id){
    const inputField = parseInt(document.getElementById(id).innerText);
    return inputField;
}
// function to set innertext
function setInnerText(value){
    const availableBalanceElement = document.getElementById("available-balance");
    availableBalanceElement.innerText = value;
}
// handle toggle
function handleToggle(id){
     const forms = document.getElementsByClassName('form');
    for(const form of forms){
        form.style.display = 'none';
    }
    document.getElementById(id).style.display = 'block'
}
// function to toggle btn
function handleToggleBtn(id){
    const formBtns = document.getElementsByClassName("form-btn");
    for(const btn of formBtns){
        btn.classList.remove("border-[#0874f2]","bg-[#0874f20d]");
           btn.classList.add("border-gray-300");
    }
   
     document.getElementById(id).classList.remove("border-gray-300");
     document.getElementById(id).classList.add("border-[#0874f2]","bg-[#0874f20d]");
}
// add money feature
document.getElementById('add-money-btn').addEventListener('click', function(e){
    e.preventDefault();
    const bank = getInputValue("bank");
    const bankNumber = getInputValue("bank-number");
    const amount = getInputNumberValue('add-account');
    if(amount <= 0){
        alert("Invalid Amount");
        return;
    }
    const addPin = getInputNumberValue('add-pin');
    const availableBalance = getInputInnerValue("available-balance");
    if(bankNumber.length < 11){
        alert('Invalid account number it must be 11 digit');
        return;
    }
    if(validPin !== addPin){
        alert('Invalid Pin Number');
        return;
    }
   const totalAvailableBalance = availableBalance + amount;
//    document.getElementById('available-balance').innerText = totalAvailableBalance;
   setInnerText(totalAvailableBalance);
   const data = {
    name: "Add Money",
    date:new Date().toLocaleTimeString()
   }
   transactionData.push(data);
   console.log(transactionData);
})

// cashout feature
document.getElementById('widthdrow-btn').addEventListener('click', function(e){
    e.preventDefault();
    const agentNumber = getInputValue("agent-number");
    const amount = getInputNumberValue('widthdrow-amount');
    const cashoutPin = getInputNumberValue('cashout-pin');
    const availableBalance = getInputInnerValue("available-balance");
    if(amount <= 0 || amount > availableBalance){
        alert('Invalid Amount');
        return;
    }
    if(agentNumber.length < 11){
        alert('Invalid agent number it must be 11 digit');
        return;
    }
    if(validPin !== cashoutPin){
        alert('Invalid Pin Number');
        return;
    }
   const totalAvailableBalance = availableBalance - amount;
   setInnerText(totalAvailableBalance);
    const data = {
    name: "Cashout Money",
    date:new Date().toLocaleTimeString()
   }
   transactionData.push(data);
   console.log(transactionData);
});
document.getElementById("transaction-btn").addEventListener("click", function(){
    const transactionContainer = document.getElementById("transaction-container");
    transactionContainer.innerHTML = "";
    for(const data of transactionData){
        const div = document.createElement("div");
        div.innerHTML = ` 
         <div class="bg-white rounded-xl p-3 flex justify-between items-center mt-3">
            <div class="flex items-center">
              <div class="p-3 rounded-full bg-[#f4f5f7]">
                <img src="./assets/wallet1.png" alt="" class="mx-auto" />
              </div>
              <div class="ml-2">
                <h1>${data.name}</h1>
                <p>${data.date}</p>
              </div>
            </div>
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </div>
        `
        transactionContainer.appendChild(div);
    }
})
// transaction feature

// toggling feature
document.getElementById('add-btn').addEventListener('click', function(){
    handleToggle("add-money-parent");
    handleToggleBtn("add-btn");
});


document.getElementById('cashout-btn').addEventListener('click', function(){
    handleToggle("cash-out-parent");
    handleToggleBtn("cashout-btn");
});

// transaction feature
document.getElementById('transaction-btn').addEventListener('click', function(){
    handleToggle("transaction-parent");
    handleToggleBtn("transaction-btn");
});