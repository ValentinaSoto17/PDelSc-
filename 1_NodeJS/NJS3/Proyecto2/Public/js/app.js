function mostrarInicio() {
  contenido.innerHTML = '<h2>Inicio</h2><p>Bienvenido.</p>';
}

function mostrarContador() {
  contenido.innerHTML = '<h2>Contador</h2><p id="numero">0</p><button onclick="sumar()">Sumar</button>';
}

function sumar() {
  const numero = document.getElementById('numero');
  numero.textContent = Number(numero.textContent) + 1;
}

function mostrarColor() {
  contenido.innerHTML = '<h2>Cambiar color</h2><p id="textoColor">Todo Bien</p><button onclick="cambiarColor()">Cambiar</button>';
}

function cambiarColor() {
  document.getElementById('textoColor').style.color = 'red';
}

function mostrarTexto() {
  contenido.innerHTML = '<h2>Texto</h2><p id="parrafo">Texto original</p><button onclick="cambiarTexto()">Cambiar texto</button>';
}

function cambiarTexto() {
  document.getElementById('parrafo').textContent = 'Hola que tal';
}

function mostrarLista() {
  contenido.innerHTML = '<h2>Lista</h2><ul id="lista"></ul><button onclick="agregarItem()">Agregar item</button>';
}

function agregarItem() {
  document.getElementById('lista').innerHTML += '<li>Hola</li>';
}