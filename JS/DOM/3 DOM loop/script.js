let a = document.querySelectorAll("div");
let idx=1;
for (div of a){
    div.innerText = `box Number ${idx}`;
    idx++;
}
console.dir(div);
alert('hello ');