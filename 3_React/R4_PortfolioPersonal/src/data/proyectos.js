// src/data/proyectos.js
//  EDITABLE: cambiá, agregá o borrá proyectos libremente

export const proyectos = [
  {
    id: 1,
    emoji: '💃',
    titulo: 'Danza',
    categoria: 'Danza',
    descripcion:
      'Bailo hace 2 años y medio. La danza es mi forma favorita de expresarme y desconectar.',
    tecnologias: ['Ritmo', 'Expresión', 'Disciplina'],
    estado: 'En curso',
    color: 'lila',
  },
  {
    id: 2,
    emoji: '🎨',
    titulo: 'Diseño gráfico',
    categoria: 'Diseño',
    descripcion:
      'Diseño flyers, collages y edito fotos. Me encanta combinar colores y darle personalidad a cada pieza.',
    tecnologias: ['Flyers', 'Collages', 'Edición de fotos'],
    estado: 'Hobby',
    color: 'rosa',
  },
  {
    id: 3,
    emoji: '🏊‍♀️',
    titulo: 'Natación',
    categoria: 'Deporte',
    descripcion:
      'Nadé durante 11 años. Me enseñó constancia, disciplina y a superarme cada día.',
    tecnologias: ['Constancia', 'Esfuerzo', 'Trabajo en equipo'],
    estado: 'Completado',
    color: 'menta',
  },
  {
    id: 4,
    emoji: '📚',
    titulo: 'Inglés + Teacher Training',
    categoria: 'Educación',
    descripcion:
      'Me falta un año para terminar inglés y realicé una capacitación como teacher (profesora de inglés).',
    tecnologias: ['Inglés', 'Enseñanza', 'Comunicación'],
    estado: 'En curso',
    color: 'durazno',
  },
];

// Categorías para los filtros (se generan solas desde los proyectos)
export const categorias = ['Todos', ...new Set(proyectos.map((p) => p.categoria))];