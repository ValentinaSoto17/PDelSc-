const contenido = document.getElementById('contenido');

document.getElementById('titulo').addEventListener('click', () => {
  contenido.innerHTML += '<h2>Trabajo NJS3</h2>';
});

document.getElementById('parrafo').addEventListener('click', () => {
  contenido.innerHTML += '<p>Este trabajo es de la materia de PDelSC.</p>';
});

document.getElementById('lista').addEventListener('click', () => {
  contenido.innerHTML += '<ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>';
});

document.getElementById('tabla').addEventListener('click', () => {
  contenido.innerHTML += `
    <table>
      <tr>
        <th>Nombre</th>
        <th>Tipo</th>
      </tr>
      <tr>
        <td>Botón</td>
        <td>Elemento HTML</td>
      </tr>
    </table>
  `;
});

document.getElementById('imagen').addEventListener('click', () => {
  contenido.innerHTML += '<br><img src="https://imgs.search.brave.com/OhREbxAHX3NxCddTe4tYnnlKLw1iu1hs4KJBDFVcF3A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNTgz/Nzk1Mjg0L3Bob3Rv/L2FyZ2VudGluYS1w/aW5uZWQtb24tdGhl/LW1hcC13aXRoLWZs/YWcuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPV9meTVKa3Yx/VFZpR0xfRnNPbko0/WkdzeWtyQ1hFdGdv/WWE5NHB4YWl5aHM9">';
});