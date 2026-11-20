// Hook personalizado para el modo claro / oscuro.
// Guarda la elección en localStorage para que se recuerde al recargar.
import { useState, useEffect } from 'react'

export function useTema() {
  const [tema, setTema] = useState(() => {
    return localStorage.getItem('tema') || 'claro'
  })

  // Cada vez que cambia el tema, lo aplicamos al <html> y lo guardamos
  useEffect(() => {
    document.documentElement.setAttribute('data-tema', tema)
    localStorage.setItem('tema', tema)
  }, [tema])

  const alternarTema = () => {
    setTema(tema === 'claro' ? 'oscuro' : 'claro')
  }

  return { tema, alternarTema }
}
