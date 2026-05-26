import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footerWrapper}>
      <div className="container" style={styles.containerStyle}>
        
        {/* Crisp Transparent Logo */}
        <div style={styles.logoBox}>
          <img 
            src="https://trilha.futureadsdigital.com.br/wp-content/uploads/logo-horizontal.png" 
            alt="Graça Para Mães Cansadas" 
            style={styles.logoStyle}
            className="img-contain-premium"
            loading="lazy"
          />
        </div>

        {/* Minimal Nav / Links */}
        <div style={styles.linksRow}>
          <a href="#offer-section" style={styles.link}>A Restauração</a>
          <span style={styles.bullet}>•</span>
          <a href="#" style={styles.link}>Termos de Uso</a>
          <span style={styles.bullet}>•</span>
          <a href="#" style={styles.link}>Políticas de Privacidade</a>
          <span style={styles.bullet}>•</span>
          <a href="#" style={styles.link}>Suporte</a>
        </div>

        <div style={styles.divider}></div>

        {/* Copyright and Declarations */}
        <div style={styles.copyrightBlock}>
          <p style={styles.copyrightText}>
            &copy; {currentYear} Graça Para Mães Cansadas™ e Método ÉDEN™. Todos os direitos reservados.
          </p>
          <p style={styles.disclaimerText}>
            Este produto digital destina-se a fins de apoio emocional, espiritual e reflexão pessoal cristã. Não substitui terapia, aconselhamento profissional de saúde ou diagnóstico clínico de transtornos emocionais ou físicos.
          </p>
        </div>
      </div>
    </footer>
  );
};

const styles: Record<string, React.CSSProperties> = {
  footerWrapper: {
    backgroundColor: '#0B1220', // Brand Navy consistency
    width: '100%',
    padding: '5rem 0 7rem 0', // Extra bottom padding to clear the mobile sticky bar perfectly!
    borderTop: '1px solid rgba(200, 169, 91, 0.12)',
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  logoBox: {
    marginBottom: '2rem',
    opacity: 0.45,
    transition: 'opacity 0.3s ease',
  },
  logoStyle: {
    maxHeight: '36px',
    width: 'auto',
  },
  linksRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '0.75rem 1.25rem',
    marginBottom: '2rem',
  },
  link: {
    fontSize: '0.8rem',
    color: '#CBD5E1',
    textDecoration: 'none',
    opacity: 0.65,
    fontWeight: 300,
    transition: 'opacity 0.3s ease, color 0.3s ease',
  },
  bullet: {
    fontSize: '0.8rem',
    color: '#C8A95B',
    opacity: 0.3,
  },
  divider: {
    width: '120px',
    height: '1px',
    background: 'rgba(200, 169, 91, 0.1)',
    marginBottom: '2rem',
  },
  copyrightBlock: {
    maxWidth: '750px',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
    opacity: 0.45,
  },
  copyrightText: {
    fontSize: '0.75rem',
    color: '#CBD5E1',
    fontWeight: 300,
  },
  disclaimerText: {
    fontSize: '0.68rem',
    color: '#94A3B8',
    lineHeight: 1.6,
    fontWeight: 300,
  },
};
