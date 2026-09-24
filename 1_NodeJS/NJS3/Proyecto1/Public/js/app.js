const resultado = document.getElementById('resultado');

document.getElementById('btnCrearH1').addEventListener('click', () => {
  resultado.innerHTML = '<h1 id="tituloDom">Hola DOM</h1>';
});

document.getElementById('btnCambiarTexto').addEventListener('click', () => {
  document.getElementById('tituloDom').textContent = 'Chau DOM';
});

document.getElementById('btnCambiarColor').addEventListener('click', () => {
  document.getElementById('tituloDom').style.color = 'red';
});

document.getElementById('btnAgregarImagen').addEventListener('click', () => {
  resultado.innerHTML += '<img id="imagen" src="https://picsum.photos/300/200">';
});

document.getElementById('btnCambiarImagen').addEventListener('click', () => {
  document.getElementById('imagen').src = 'https://picsum.photos/301/200';
});

document.getElementById('btnCambiarTamano').addEventListener('click', () => {
  document.getElementById('imagen').style.width = '400px';
});