const enlaces = document.getElementById('enlaces');
const resultado = document.getElementById('resultado');

const enlacesOriginales = [
  'Enlace 1 a Google',
  'Enlace 2 a Google',
  'Enlace 3 a Google',
  'Enlace 4 a Google',
  'Enlace 5 a Google'
];

const enlacesNuevos = [
  {
    texto: 'Enlace 1 a YouTube',
    href: 'https://www.youtube.com'
  },
  {
    texto: 'Enlace 2 a Wikipedia',
    href: 'https://www.wikipedia.org'
  },
  {
    texto: 'Enlace 3 a GitHub',
    href: 'https://www.github.com'
  },
  {
    texto: 'Enlace 4 a NPM',
    href: 'https://www.npmjs.com'
  },
  {
    texto: 'Enlace 5 a MDN Web Docs',
    href: 'https://developer.mozilla.org'
  }
];

document.getElementById('crear').addEventListener('click', () => {
  enlaces.innerHTML = '';
  resultado.innerHTML = '';

  enlacesOriginales.forEach((texto, index) => {
    const link = document.createElement('a');

    link.id = `enlace${index + 1}`;
    link.href = 'https://www.google.com';
    link.textContent = texto;
    link.target = '_blank';

    enlaces.appendChild(link);
  });
});

document.getElementById('modificar').addEventListener('click', () => {
  resultado.innerHTML = '<h2>Cambios realizados</h2>';

  enlacesNuevos.forEach((nuevo, index) => {
    const link = document.getElementById(`enlace${index + 1}`);

    if (link) {
      const hrefAnterior = link.getAttribute('href');

      link.setAttribute('href', nuevo.href);
      link.textContent = nuevo.texto;

      resultado.innerHTML += `
  <p>
    Enlace ${index + 1}: href anterior: ${hrefAnterior} | href nuevo: ${nuevo.href}
  </p>
`;
    }
  });
});