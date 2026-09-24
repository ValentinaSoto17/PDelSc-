const contenedor = document.getElementById('contenedor');
const resultado = document.getElementById('resultado');

document.getElementById('agregar').addEventListener('click', () => {
  const hijo = document.createElement('p');
  hijo.textContent = 'Nuevo hijo';
  contenedor.appendChild(hijo);
});

document.getElementById('contar').addEventListener('click', () => {
  resultado.textContent = `Se contaron ${contenedor.children.length} hijos`;
});