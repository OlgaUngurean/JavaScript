console.log("Afisare");
const button = document.getElementById("button");
const mesaj = document.getElementById("mesaj");
button.addEventListener("click", function(){
    mesaj.textContent = "You presed the button!"
});