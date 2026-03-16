let textarea=document.getElementById("text");
let count = document.getElementById("count");

textarea.addEventListener("input",()=>{
    let lenght= textarea.value.length;
    count.innerText = lenght;
});