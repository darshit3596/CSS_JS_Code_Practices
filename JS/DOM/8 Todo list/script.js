let fname = document.getElementById('fname');
let mydiv = document.querySelector('#mydiv');

function myfun(){
    console.log("click succesfull work", fname.value);
    const newEL= document.createElement("h1");
        newEL.innerText = fname.value;
        mydiv.append(newEL); 
        localStorage.setItem(fname,newEL);
        localStorage.getItem(fname,newEL);
}