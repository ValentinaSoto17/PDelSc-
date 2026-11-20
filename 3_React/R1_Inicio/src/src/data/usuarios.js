// Los tres tipos de usuario de la biblioteca.
// Se usan para las tarjetas de presentación (ejercicio 2).
import avatarAdmin from '../assets/avatar-admin.svg'
import avatarBibliotecario from '../assets/avatar-bibliotecario.svg'
import avatarUsuario from '../assets/avatar-usuario.svg'

export const usuarios = [
  {
    id: 1,
    nombre: 'Laura',
    apellido: 'Gómez',
    profesion: 'Administradora',
    imagen: avatarAdmin,
  },
  {
    id: 2,
    nombre: 'Martín',
    apellido: 'Pérez',
    profesion: 'Bibliotecario',
    imagen: avatarBibliotecario,
  },
  {
    id: 3,
    nombre: 'Sofía',
    apellido: 'Ruiz',
    profesion: 'Usuaria / Socia',
    imagen: avatarUsuario,
  },
]
