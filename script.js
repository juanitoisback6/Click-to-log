const addText = document.getElementById("addText");

const texto= document.getElementById("texto");


addText.addEventListener("click", ()=>{

          texto.textContent="Clicked!";
})

addText.addEventListener("touchstart", ()=>{

          texto.textContent="Touched!";
})