let mydiv = document.querySelector(".mydiv");
console.log(mydiv);

mydiv.onclick = () => {
    console.log("hello clicker 1 ");    
}

mydiv.onclick = () => {
    console.log("hello clicker 2");
}

// over write A event 