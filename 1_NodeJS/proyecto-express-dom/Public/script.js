// Hace que el codigo del html se vuleva mas dinamico
const titulo = document.getElementById("titulo");

document.getElementById("btnAgregarH1").addEventListener("click", () => {
    titulo.textContent = "Hola DOM";
});

document.getElementById("btnCambiarTexto").addEventListener("click", () => {
    titulo.textContent = "Chau DOM";
});

document.getElementById("btnColor").addEventListener("click", () => {
    titulo.style.color = "blue";
});

const imagen = document.getElementById("imagen");

document.getElementById("btnAgregarImg").addEventListener("click", () => {
    imagen.src = "https://picsum.photos/200";
});

document.getElementById("btnCambiarImg").addEventListener("click", () => {
    imagen.src = "https://picsum.photos/300";
});

document.getElementById("btnTamano").addEventListener("click", () => {
    imagen.style.width = "400px";
});
