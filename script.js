document.getElementById('loginBtn')
.addEventListener('click', function(e){
    e.preventDefault();
    const mobileNumber = 123456789;
    const pinNumber = 123456;
    const mobileNumberValue = document.getElementById("mobile-number").value;
    const mobileNumberValueConvert = parseInt(mobileNumberValue);
    const pinNumberValue = document.getElementById("pin-number").value;
    const pinNumberValueConverted = parseInt(pinNumberValue);
    // console.log(mobileNumberValueConvert, pinNumberValueConverted);
    if(mobileNumber === mobileNumberValueConvert && pinNumber === pinNumberValueConverted){
        window.location.href="./home.html"
    }else{
        alert('Invalid Credentials');
    }
})