import React, { useState } from 'react';

export const BooksGrid: React.FC = () => {
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  const handleImageError = (idx: number) => {
    setBrokenImages(prev => ({ ...prev, [idx]: true }));
  };

  const stage2Books = [
    {
      title: 'Quando Acho Que Não Sou Uma Boa Mãe',
      desc: 'Um guia acolhedor para desarmar a autocobrança e acolher a graça diária.',
      img: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/Quando-Acho-Que-Nao-Sou-Uma-Boa-Mae.png',
      isCustom: false,
    },
    {
      title: 'Quando a Maternidade Afasta o Casal',
      desc: 'Como manter a cumplicidade, o amor e a união nos anos mais exaustivos.',
      img: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/Quando-a-Maternidade-Afasta-o-Casal.png',
      isCustom: false,
    },
    {
      title: 'Gratidão Que Restaura',
      desc: 'Exercícios práticos de atenção plena sob a perspectiva da fé cristã.',
      img: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/Gratidao-Que-Restaura.png',
      isCustom: false,
    },
    {
      title: 'ÉDEN — Agenda de Pausa Emocional',
      desc: 'Sua aliada diária para registrar pensamentos, orações e pausas respiráveis.',
      img: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/logo-simbolo-apenas.png',
      isCustom: true, // Styled like an ultra premium golden minimal notebook
    }
  ];

  return (
    <section style={styles.sectionWrapper} className="section-padding">
      {/* Background ambient lighting */}
      <div style={styles.bgLightSpot}></div>

      <div className="container" style={styles.containerStyle}>
        {/* Visual Stack Side / Column 1 */}
        <div style={styles.visualCol}>
          <div className="books-grid-container">
            {stage2Books.map((book, idx) => (
              <div 
                key={`s2-book-${idx}`} 
                style={styles.bookCard}
                className="premium-card"
              >
                {/* Book Cover Container */}
                <div style={styles.bookCoverWrapper}>
                  {book.isCustom || brokenImages[idx] ? (
                    // Deluxe custom designed gold book
                    <div style={styles.customGoldBook}>
                      <div style={styles.customGoldBookSpine}></div>
                      <img 
                        src="https://trilha.futureadsdigital.com.br/wp-content/uploads/logo-simbolo-apenas.png" 
                        alt="Éden Simbolo" 
                        style={styles.customGoldBookLogo}
                        className="img-contain-premium"
                      />
                      <span style={styles.customGoldBookTitle}>ÉDEN</span>
                      <span style={styles.customGoldBookSubtitle}>{book.title}</span>
                    </div>
                  ) : (
                    // Regular official cover with error handler
                    <img 
                      src={book.img} 
                      alt={book.title} 
                      style={styles.bookCoverImage}
                      onError={() => handleImageError(idx)}
                      loading="lazy"
                    />
                  )}
                  <div style={styles.bookShadow}></div>
                </div>

                {/* Book Text */}
                <h4 style={styles.bookTitle}>{book.title}</h4>
                <p style={styles.bookDesc}>{book.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Content Side / Column 2 */}
        <div style={styles.contentCol}>
          <div style={styles.badge}>
            <span style={styles.badgeText}>Fase de Aprofundamento — Restaurar &amp; Florescer</span>
          </div>
          
          <h2 className="headline-serif" style={styles.headline}>
            Próxima etapa da sua jornada
          </h2>
          
          <p style={styles.paragraph}>
            Após os primeiros dias de acolhimento imediato, você desbloqueia naturalmente a continuação da sua restauração emocional e espiritual. 
          </p>
          
          <p style={styles.paragraphHighlight}>
            Desenvolvido sob o conceito de <strong>continuidade emocional</strong> e não de acúmulo de conteúdo, cada material atua como um degrau suave para solidificar sua paz.
          </p>

          <div className="premium-card" style={styles.unlockedBox}>
            <div style={styles.lockIconWrapper}>
              <svg style={styles.lockIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <h5 style={styles.unlockedTitle}>Liberação Gradativa Inteligente</h5>
              <p style={styles.unlockedDesc}>Sem correria. O ecossistema se revela no seu ritmo para preservar seu silêncio mental.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sectionWrapper: {
    position: 'relative',
    backgroundColor: '#FAF6F0', // Warm marfim
    width: '100%',
    overflow: 'hidden',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
  },
  bgLightSpot: {
    position: 'absolute',
    bottom: '20%',
    right: '-10%',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(200, 169, 91, 0.04) 0%, rgba(250, 246, 240, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '4rem',
    zIndex: 2,
  },
  contentCol: {
    flex: '1.2 1 450px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  badge: {
    background: 'rgba(200, 169, 91, 0.05)',
    border: '1px solid rgba(200, 169, 91, 0.2)',
    padding: '0.4rem 1rem',
    borderRadius: '30px',
    marginBottom: '1.5rem',
  },
  badgeText: {
    fontSize: '0.7rem',
    letterSpacing: '0.15em',
    color: '#C8A95B',
    fontWeight: 600,
    textTransform: 'uppercase',
  },
  headline: {
    fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
    color: '#0B1220', // Brand Navy
    marginBottom: '1.5rem',
  },
  paragraph: {
    fontSize: '1rem',
    color: '#4B5563', // Charcoal
    lineHeight: 1.7,
    fontWeight: 300,
    marginBottom: '1.5rem',
  },
  paragraphHighlight: {
    fontSize: '1rem',
    color: '#0B1220',
    lineHeight: 1.7,
    fontWeight: 300,
    borderLeft: '2px solid rgba(200, 169, 91, 0.3)',
    paddingLeft: '1rem',
    marginBottom: '2rem',
  },
  unlockedBox: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    backgroundColor: '#FFFFFF', // Pure white card
    border: '1px solid rgba(200, 169, 91, 0.15)',
    borderRadius: '12px',
    padding: '1.25rem 1.5rem',
    width: '100%',
    boxShadow: '0 8px 24px rgba(11, 18, 32, 0.02)',
  },
  lockIconWrapper: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#FAF6F0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    color: '#C8A95B',
    border: '1px solid rgba(200, 169, 91, 0.15)',
  },
  lockIcon: {
    width: '20px',
    height: '20px',
  },
  unlockedTitle: {
    fontSize: '0.95rem',
    color: '#0B1220', // Brand Navy
    fontWeight: 600,
    marginBottom: '0.2rem',
  },
  unlockedDesc: {
    fontSize: '0.85rem',
    color: '#4B5563', // Charcoal
    lineHeight: 1.4,
  },
  visualCol: {
    flex: '1.2 1 450px',
    display: 'flex',
    justifyContent: 'center',
  },
  bookCard: {
    padding: '1.5rem 1.25rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    borderRadius: '16px',
    backgroundColor: '#FFFFFF', // Clean white
    border: '1px solid rgba(200, 169, 91, 0.12)',
    boxShadow: '0 8px 24px rgba(11, 18, 32, 0.02)',
  },
  bookCoverWrapper: {
    position: 'relative',
    width: '120px',
    height: '170px',
    marginBottom: '1.25rem',
    transition: 'transform 0.4s ease',
  },
  bookCoverImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '4px',
    boxShadow: '0 10px 25px rgba(11, 18, 32, 0.12)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  customGoldBook: {
    width: '100%',
    height: '100%',
    backgroundColor: '#0B1220', // Brand Navy Cover!
    border: '1px solid rgba(200, 169, 91, 0.3)',
    borderRadius: '4px 6px 6px 4px',
    boxShadow: '0 10px 25px rgba(11, 18, 32, 0.18), inset -3px 0 10px rgba(0, 0, 0, 0.4)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem 0.5rem',
    position: 'relative',
  },
  customGoldBookSpine: {
    position: 'absolute',
    left: '0',
    top: '0',
    bottom: '0',
    width: '6px',
    background: 'linear-gradient(90deg, rgba(200, 169, 91, 0.4), rgba(11, 18, 32, 0.3))',
    borderRight: '1px solid rgba(0, 0, 0, 0.2)',
  },
  customGoldBookLogo: {
    width: '28px',
    height: '28px',
    filter: 'drop-shadow(0 0 4px rgba(200, 169, 91, 0.4))',
    marginBottom: '0.75rem',
  },
  customGoldBookTitle: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: '#D4AF37',
    letterSpacing: '0.25em',
    marginBottom: '0.25rem',
  },
  customGoldBookSubtitle: {
    fontSize: '0.52rem',
    color: '#CBD5E1',
    textAlign: 'center',
    lineHeight: 1.3,
    maxWidth: '105px',
  },
  bookShadow: {
    position: 'absolute',
    bottom: '-8px',
    left: '10%',
    right: '10%',
    height: '8px',
    background: 'radial-gradient(ellipse, rgba(11, 18, 32, 0.12) 0%, rgba(11, 18, 32, 0) 80%)',
    zIndex: -1,
  },
  bookTitle: {
    fontSize: '0.92rem',
    color: '#0B1220', // Brand Navy
    fontWeight: 500,
    marginBottom: '0.5rem',
    lineHeight: 1.4,
    minHeight: '2.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookDesc: {
    fontSize: '0.78rem',
    color: '#4B5563', // Charcoal
    lineHeight: 1.5,
    fontWeight: 300,
  },
};
