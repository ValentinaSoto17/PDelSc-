const formulario = document.getElementById('formulario');
const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value;
  const correo = document.getElementById('correo').value;
  const edad = document.getElementById('edad').value;
  const ciudad = document.getElementById('ciudad').value;
  const genero = document.querySelector('input[name="genero"]:checked')?.value || 'No seleccionado';

  const intereses = Array.from(document.querySelectorAll('input[name="intereses"]:checked'))
    .map(check => check.value)
    .join(', ') || 'Ninguno';

  resultado.style.display = 'block';

  resultado.innerHTML = `
    <h2>Datos registrados</h2>
    <p><strong>Nombre:</strong> ${nombre}</p>
    <p><strong>Correo:</strong> ${correo}</p>
    <p><strong>Edad:</strong> ${edad}</p>
    <p><strong>Género:</strong> ${genero}</p>
    <p><strong>Ciudad:</strong> ${ciudad}</p>
    <p><strong>Intereses:</strong> ${intereses}</p>
  `;

  formulario.reset();
});