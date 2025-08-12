 // otp generation function 
 function myotp(limit){
    var digits="1234567890";
    let otp='';
    for(let i=0; i<limit; i++){
        otp += digits[Math.floor(Math.random()*10)];
    }
return otp; 
}
var otp= myotp(6)
console.log("my otp is", otp);


// Displauy otp 
var otpshow = document.getElementById('otpshow');
otpshow.innerText= otp;



//submit butoon 
function funsubmit(){
let data= document.getElementById('data');
if (data.value == otp ){
    alert("Login Succesfull ");
    window.location.replace("login.html");
}
else{
    alert('some thingg is worong.........');
}
}



