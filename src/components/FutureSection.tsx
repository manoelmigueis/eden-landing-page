import React from 'react';

export const FutureSection: React.FC = () => {
  const futurePoints = [
    { text: 'Dormir sem culpa.', icon: '🌙' },
    { text: 'Orar sem se sentir vazia.', icon: '🙏' },
    { text: 'Tomar um café em silêncio sem sentir que está falhando como mãe.', icon: '☕' },
    { text: 'Dormir sem a mente acelerada.', icon: '✨' },
    { text: 'Parar de explodir emocionalmente no fim do dia.', icon: '🤍' },
    { text: 'Voltar a sentir calma dentro da própria casa.', icon: '🏡' },
    { text: 'Abraçar seus filhos sem estar emocionalmente esgotada.', icon: '👩‍👦' },
    { text: 'Sentir que Deus não espera performance de você…', icon: '🌿' }
  ];

  return (
    <section style={styles.sectionWrapper} className="section-padding">
      <div className="container" style={styles.containerStyle}>
        
        {/* Header Block */}
        <div style={styles.headerBlock}>
          <span style={styles.kicker}>BLOCO 6 — VISUALIZAÇÃO DO FUTURO</span>
          <h2 className="headline-serif" style={styles.headline}>
            Imagine como seria…
          </h2>
          <span style={styles.headerHeart}>🌿</span>
        </div>

        {/* Spacious Future Grid */}
        <div style={styles.gridContainer}>
          {futurePoints.map((item, idx) => (
            <div key={idx} className="premium-card animate-hover" style={styles.futureCard}>
              <span style={styles.cardIcon}>{item.icon}</span>
              <p style={styles.cardText}>{item.text}</p>
            </div>
          ))}
        </div>

        {/* Centered Final Highlight */}
        <div style={styles.footerBlock}>
          <div style={styles.divider}></div>
          <h3 className="headline-serif" style={styles.footerQuote}>
            …apenas presença.
          </h3>
        </div>

      </div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sectionWrapper: {
    backgroundColor: '#FAF6F0', // Warm beige
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    paddingTop: '6.5rem',
    paddingBottom: '7rem',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 10,
  },
  headerBlock: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  kicker: {
    fontSize: '0.72rem',
    fontWeight: 700,
    color: '#C8A95B',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: '0.75rem',
  },
  headline: {
    fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
    color: '#0B1220', // Brand Navy
    lineHeight: 1.2,
    fontWeight: 500,
  },
  headerHeart: {
    display: 'block',
    color: '#C8A95B',
    fontSize: '1rem',
    marginTop: '0.5rem',
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    width: '100%',
    maxWidth: '1000px',
    marginBottom: '4rem',
  },
  futureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    padding: '2rem 1.75rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '1rem',
    textAlign: 'left',
    boxShadow: '0 8px 30px rgba(11, 18, 32, 0.015)',
    border: '1px solid rgba(200, 169, 91, 0.06)',
  },
  cardIcon: {
    fontSize: '1.5rem',
  },
  cardText: {
    fontSize: '0.98rem',
    color: '#4B5563',
    lineHeight: 1.5,
    fontWeight: 450,
  },
  footerBlock: {
    textAlign: 'center',
    width: '100%',
    maxWidth: '500px',
  },
  divider: {
    width: '40px',
    height: '1px',
    backgroundColor: 'rgba(200, 169, 91, 0.25)',
    margin: '0 auto 1.5rem auto',
  },
  footerQuote: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.5rem, 3.5vw, 2.15rem)',
    color: '#C8A95B', // Antique Gold
    fontStyle: 'italic',
    fontWeight: 400,
    lineHeight: 1.3,
  },
};
