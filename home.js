
// fucnction value

function getValue (id){
  const infutField = document.getElementById(id)
  const infutFieldValue = infutField.value
  const infutFieldValueNumber = parseInt(infutFieldValue)

  return infutFieldValueNumber
}

function getInputValue (id){
  const infutField = document.getElementById(id)
  const infutFieldValue = infutField.value
  return infutFieldValue
}

// function to get innertext

function getInnerText(id){
  const element = document.getElementById(id)
  const elementValue = element.innerText
  const elementValueNumer = parseInt(elementValue)
  return elementValueNumer
}

// function to set innerText 

function setInnerText(value){
  const balanceElement = document.getElementById("balance")
  balanceElement.innerText = value
} 

// Function to toggle 
function handletogole(id) {
  const forms = document.getElementsByClassName("form")

  for(const form of forms){
    form.style.display = "none"
  }
  document.getElementById(id).style.display ="block"
}

// function to toggle btn
function handlebtntoggle(id){
    const formbtns = document.getElementsByClassName("form-btn")

  for(const btn of formbtns){
    btn.classList.remove("border-[#0874f2]","bg-[#0874f20d]")
    btn.classList.add("border-gray-300")

  }
  document.getElementById(id).classList.remove("border-gray-300")

  document.getElementById(id).classList.add("border-[#0874f2]","bg-[#0874f20d]")
}


// Add money future
const vaildPin = 2664

document.getElementById("add-money-btn").addEventListener("click", function(e){
  e.preventDefault()
  
  
  const bank = getInputValue ("bank");
  
  const accoundNumber = document.getElementById("accound-number").value

  const amoundNumber = getValue("add-amount")

  const pin = getValue ("add-pin")

  const availableBalace = getInnerText("balance")

  if(accoundNumber.length <11){
    alert("Please provide valid accound number")
    return;
  }

  if(pin !== vaildPin){
    alert("Please provide valid pin number")
    return;
  }

  const TaotalBalance = amoundNumber+availableBalace

  setInnerText(TaotalBalance)
})

// Cash out future
document.getElementById("withdraw-btn").addEventListener("click", function(e){
  e.preventDefault()

  const amount = getValue ("withdraw-amount")

  const availableBalance = getInnerText("balance")

  const totalNewAbilableBalance = availableBalance - amount

  setInnerText(totalNewAbilableBalance)
})



// toggling future


document.getElementById("add-btn").addEventListener("click", function(e){
  handletogole("add-money-parent")

 handlebtntoggle("add-btn")

})

document.getElementById("csh-out-btn").addEventListener("click", function(){
  handletogole("cash-out-parent")
 handlebtntoggle("csh-out-btn")
})

document.getElementById("transfor-btn").addEventListener("click", function(){
  handletogole("transfor-money-parent")

   handlebtntoggle("transfor-btn")
})

document.getElementById("bonus-btn").addEventListener("click", function(){
   handletogole("get-bonus-parent")
   handlebtntoggle("bonus-btn")
})