let div = document.getElementById("mydiv");

let newEL=document.createElement("p");
newEL.innerHTML="I am prepend";

let newEL1=document.createElement("p");
newEL1.innerHTML="I am append";

let newEL2=document.createElement("p");
newEL2.innerHTML="I am Before";

let newEL3=document.createElement("p");
newEL3.innerHTML="I am after";

div.append(newEL1);
div.prepend(newEL);
div.before(newEL2);
div.after(newEL3);
// div.remove();