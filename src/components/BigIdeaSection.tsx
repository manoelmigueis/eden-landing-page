import React from 'react';

interface BigIdeaSectionProps {
  onCtaClick?: () => void;
}

export const BigIdeaSection: React.FC<BigIdeaSectionProps> = ({ onCtaClick }) => {
  const automaticEffects = [
    'perde a leveza',
    'perde a presença',
    'perde a paz',
    'perde a conexão consigo mesma',
    'perde a capacidade de descansar sem culpa'
  ];

  const edenPurposes = [
    'descansar sem culpa',
    'desacelerar por dentro',
    'voltar a sentir Deus com leveza',
    'recuperar sua paz',
    'restaurar sua força interior',
    'voltar a existir além da sobrecarga',
    'cuidar de si sem sentir que está abandonando sua família'
  ];

  return (
    <section style={styles.sectionWrapper} className="section-padding">
      <div style={styles.centerSpot}></div>
      
      <div className="container" style={styles.containerStyle}>
        
        {/* BLOCO 3: A Verdade que Quase Nipping Diz */}
        <div style={styles.blockThree}>
          <span style={styles.kicker}>BLOCO 3 — A VERDADE QUE QUASE NINGUÉM DIZ</span>
          <h2 className="headline-serif" style={styles.headline}>
            Uma mãe cansada não deixa de amar.
          </h2>
          <h3 style={styles.subHeadline}>
            Ela apenas começa a existir no automático.
          </h3>
          
          <div style={styles.contentRow}>
            <div className="premium-card" style={styles.cardLeft}>
              <span style={styles.cardTitle}>E aos poucos:</span>
              <ul style={styles.cleanList}>
                {automaticEffects.map((item, idx) => (
                  <li key={idx} style={styles.listItem}>
                    <span style={styles.goldDot}>▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={styles.textRight}>
              <p style={styles.longText}>
                Não porque seja fraca.<br /><br />
                Mas porque passou tempo demais sustentando todos… sem nunca ser sustentada.<br /><br />
                Talvez você só esteja cansada há tempo demais.<br /><br />
                E talvez…
              </p>
              <div style={styles.divider}></div>
              <h4 className="headline-serif" style={styles.highlightText}>
                Deus nunca tenha esperado que você carregasse tudo sozinha.
              </h4>
            </div>
          </div>
        </div>

        {/* BLOCO 4: O Nascimento do ÉDEN™ */}
        <div style={styles.blockFour}>
          <span style={styles.kicker}>BLOCO 4 — O NASCIMENTO DO ÉDEN™</span>
          <h2 className="headline-serif" style={styles.headlineCenter}>
            Foi por isso que nasceu o ÉDEN™
          </h2>
          <h3 style={styles.subHeadlineCenter}>
            Um refúgio de restauração para mães cristãs que precisam voltar a respirar por dentro.
          </h3>

          <div className="premium-card" style={styles.edenCard}>
            <p style={styles.edenIntro}>
              O ÉDEN™ não foi criado para transformar você em uma “mãe perfeita”.<br />
              <strong>Foi criado para ajudar você a:</strong>
            </p>

            <div style={styles.edenGrid}>
              {edenPurposes.map((item, idx) => (
                <div key={idx} style={styles.edenBullet}>
                  <span style={styles.edenLeaf}>🌿</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div style={styles.edenFooter}>
              <span style={styles.footerHeart}>♥</span>
              <p style={styles.edenFooterText}>
                Porque você não precisa se destruir para provar amor.
              </p>
            </div>
          </div>

          {onCtaClick && (
            <button onClick={onCtaClick} className="btn-primary" style={styles.ctaBtn}>
              <span className="btn-leaf">🌿</span>
              <span>QUERO ENTRAR NO ÉDEN™</span>
              <span className="btn-leaf">🌿</span>
            </button>
          )}
        </div>

      </div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sectionWrapper: {
    position: 'relative',
    backgroundColor: '#FAF6F0', // Warm Ivory
    width: '100%',
    overflow: 'hidden',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
    paddingTop: '6.5rem',
    paddingBottom: '6.5rem',
  },
  centerSpot: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(200, 169, 91, 0.03) 0%, rgba(250, 246, 240, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6rem',
    zIndex: 2,
    width: '100%',
  },
  blockThree: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  kicker: {
    fontSize: '0.72rem',
    fontWeight: 700,
    color: '#C8A95B',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    marginBottom: '0.75rem',
    display: 'block',
  },
  headline: {
    fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
    color: '#0B1220', // Brand Navy
    lineHeight: 1.2,
    fontWeight: 500,
    marginBottom: '0.5rem',
  },
  subHeadline: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.28rem',
    color: '#C8A95B', // Antique Gold
    fontStyle: 'italic',
    fontWeight: 400,
    lineHeight: 1.4,
    marginBottom: '2.5rem',
  },
  contentRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '3rem',
    width: '100%',
    alignItems: 'center',
  },
  cardLeft: {
    flex: '1 1 320px',
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    padding: '2.5rem 2.25rem',
    boxShadow: '0 8px 30px rgba(11, 18, 32, 0.02)',
  },
  cardTitle: {
    fontSize: '0.85rem',
    fontWeight: 700,
    color: '#0B1220',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    display: 'block',
    marginBottom: '1.25rem',
  },
  cleanList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    paddingLeft: 0,
  },
  listItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    fontSize: '0.96rem',
    color: '#4B5563',
    fontWeight: 300,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  goldDot: {
    color: '#C8A95B',
    fontSize: '0.6rem',
  },
  textRight: {
    flex: '1.2 1 400px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  longText: {
    fontSize: '1.02rem',
    color: '#4B5563',
    lineHeight: 1.6,
    fontWeight: 300,
  },
  divider: {
    width: '40px',
    height: '1px',
    backgroundColor: 'rgba(200, 169, 91, 0.25)',
    margin: '1.5rem 0',
  },
  highlightText: {
    fontSize: 'clamp(1.25rem, 2.5vw, 1.65rem)',
    color: '#0B1220',
    lineHeight: 1.35,
    fontWeight: 500,
  },
  blockFour: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  headlineCenter: {
    fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
    color: '#0B1220',
    lineHeight: 1.2,
    fontWeight: 500,
    marginBottom: '0.5rem',
  },
  subHeadlineCenter: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.28rem',
    color: '#C8A95B',
    fontStyle: 'italic',
    fontWeight: 400,
    lineHeight: 1.4,
    maxWidth: '650px',
    marginBottom: '2.5rem',
  },
  edenCard: {
    width: '100%',
    maxWidth: '750px',
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    padding: '3rem 2.5rem',
    boxShadow: '0 8px 30px rgba(11, 18, 32, 0.02)',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    marginBottom: '2.5rem',
  },
  edenIntro: {
    fontSize: '1.05rem',
    color: '#4B5563',
    lineHeight: 1.5,
    fontWeight: 300,
  },
  edenGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '0.85rem 2rem',
    width: '100%',
    margin: '0.5rem 0',
    paddingLeft: 0,
  },
  edenBullet: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    fontSize: '0.98rem',
    color: '#0B1220',
    fontWeight: 450,
  },
  edenLeaf: {
    color: '#C8A95B',
    fontSize: '1rem',
  },
  edenFooter: {
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
    paddingTop: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.35rem',
    textAlign: 'center',
    marginTop: '0.5rem',
  },
  footerHeart: {
    color: '#C8A95B',
    fontSize: '0.85rem',
  },
  edenFooterText: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.25rem',
    color: '#0B1220',
    fontWeight: 500,
    lineHeight: 1.4,
    fontStyle: 'italic',
  },
  ctaBtn: {
    width: '100%',
    maxWidth: '380px',
    boxShadow: '0 8px 24px rgba(11, 18, 32, 0.15)',
  },
};
