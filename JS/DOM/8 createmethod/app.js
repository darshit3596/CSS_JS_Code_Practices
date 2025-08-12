let newEl = document.createElement("button");
newEl.innerText = "click me ";
console.log(newEl);

let mydiv = document.querySelector(".mydiv");
mydiv.before(newEl);