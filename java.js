let boton = document.getElementById("miBoton");
let contador = document.getElementById("contador");

var likes = 0

miBoton.addEventListener("click", function() {
likes++;
contador.textContent = likes + " likes";
});

let boton2 = document.getElementById("miBoton2")
let contador2 = document.getElementById("contador2")

var likes1 = 0

miBoton2.addEventListener("click", function() {
likes1++;
contador2.textContent = likes1 + "likes";
})