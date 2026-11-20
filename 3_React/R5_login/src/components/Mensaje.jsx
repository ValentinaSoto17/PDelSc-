export default function Mensaje({ tipo = 'info', children }) {
  if (!children) return null;
  const estilos = {
    error: { background: 'var(--error-bg)', color: 'var(--error-text)' },
    ok:    { background: 'var(--ok-bg)',    color: 'var(--ok-text)' },
    info:  { background: 'var(--info-bg)',  color: 'var(--info-text)' }
  };
  return (
    <div style={{
      ...estilos[tipo],
      padding: '8px 12px',
      borderRadius: 6,
      margin: '8px 0',
      border: '1px solid var(--border)'
    }}>
      {children}
    </div>
  );
}