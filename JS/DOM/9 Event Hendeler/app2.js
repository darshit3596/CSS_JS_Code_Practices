let mydiv = document.querySelector(".mydiv");
console.log(mydiv);
mydiv.addEventListener("dblclick",()=>{
    console.log("this is a app2 js file for event listener 11 ");
    
});

mydiv.addEventListener("dblclick",()=>{
    console.log("this is a app2 js file for event listener 22 ");
    
});

mydiv.addEventListener("dblclick",()=>{
    console.log("this is a app2 js file for event listener 33");
    
});
let myfun = () => {
    console.log("this is a app2 js file for event listener 44");
    
}
mydiv.addEventListener("dblclick",myfun);
mydiv.removeEventListener("dblclick",myfun);
