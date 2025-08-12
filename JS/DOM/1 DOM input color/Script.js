let input_name = document.getElementById('input_name');
let li = document.querySelectorAll('li');
let text_h1 = document.getElementById('text_h1');


function funfocus(){
    input_name.style.background="yellow";
}

function funblur(){
    input_name.style.background="green";
}

function funselect(){
    input_name.style.backgroundColor="black";
    input_name.style.Color="Red";

}

function funclick(){
    text_h1.innerText = `${input_name.value}`;
}