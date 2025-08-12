let mytext = document.getElementById("mytext");
let myul = document.getElementById("myul");
function myfun(){
        const newEL= document.createElement("li");
        newEL.innerText = mytext.value;
        myul.prepend(newEL);
        mytext.value = "";

}
