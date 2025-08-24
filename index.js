// login btn
document.getElementById("login").addEventListener("click", function(e) {
  e.preventDefault();
  const mobileNumber = 1604410114;
  const pinNumber = 2664;
  const mobileNumbervalue = document.getElementById("mobile").value;
  const mobileNumbervalueConverted = parseInt(mobileNumbervalue);
  const pinNumbervalue = document.getElementById("pin").value;
  const pinNumbervalueConverted = parseInt(pinNumbervalue);


  if(mobileNumbervalueConverted === mobileNumber && pinNumbervalueConverted === pinNumber){
    window.location.href ="./home.html"
  }
    else{
      alert("invalid value")
    }
  }
);
