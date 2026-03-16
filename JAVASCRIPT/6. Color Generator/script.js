let btn = document.getElementById("btn");
let colorCode=document.getElementById("colorCode");

btn.addEventListener("click",()=>{
    let randomColor="#"+Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor=randomColor;
    colorCode.innerText="Color : "+randomColor;
});