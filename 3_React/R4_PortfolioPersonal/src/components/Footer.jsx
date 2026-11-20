// src/components/Footer.jsx
export default function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__texto">
          © {anio} Valentina Soto · Hecho con 💜, React y mucho mate
        </p>
      </div>

      <style>{`
        .footer {
          background: var(--bg-alt);
          border-top: 1px solid var(--border);
          padding: 28px 24px;
          text-align: center;
        }
        .footer__texto {
          font-size: 0.88rem;
          color: var(--text-muted);
        }
      `}</style>
    </footer>
  );
}