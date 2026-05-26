import React, { useState } from 'react';

interface OfferSectionProps {
  onCtaClick: () => void;
}

export const OfferSection: React.FC<OfferSectionProps> = ({ onCtaClick }) => {
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  const handleImageError = (idx: number) => {
    setBrokenImages(prev => ({ ...prev, [idx]: true }));
  };

  const offerChecklist = [
    '🤍 Devocionais restauradores',
    '🌙 Leituras silenciosas para dias difíceis',
    '✨ Reflexões profundas sobre maternidade, fé e sobrecarga',
    '📖 Experiências de reconexão com Deus',
    '☕ Um espaço seguro de acolhimento e descanso',
    '🌿 Materiais criados para trazer leveza e clareza nos dias mais pesados'
  ];

  const sacrificeBullets = [
    'parar de ser forte o tempo inteiro',
    'respirar sem culpa',
    'desacelerar sem medo',
    'sentir acolhimento sem julgamento',
    'descansar sem precisar provar nada'
  ];

  const bookCovers = [
    { title: 'Gratidão Que Restaura', url: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/Gratidao-Que-Restaura.png' },
    { title: 'Quando Acho Que Não Sou Uma Boa Mãe', url: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/Quando-Acho-Que-Nao-Sou-Uma-Boa-Mae.png' },
    { title: 'Quando a Maternidade Afasta o Casal', url: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/Quando-a-Maternidade-Afasta-o-Casal.png' },
    { title: 'Momentos Com Deus Antes de Dormir', url: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/Declaracoes-Biblicas-Para-Dormir.png' },
    { title: 'O Dia Que Deus Me Chamou Pra Ser Mãe', url: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/O-Dia-Que-Deus-Me-Chamou-Pra-Ser-Mae.png' },
    { title: 'Orações Para Mães Cansadas', url: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/Oracoes-Para-Maes-Cansadas.png' },
    { title: '21 Historinhas Bíblicas Para Ler Antes de Dormir', url: 'https://trilha.futureadsdigital.com.br/wp-content/uploads/21-Historinhas-Biblicas-Para-Ler-Antes-de-Dormir.png' },
  ];

  return (
    <section style={styles.sectionWrapper} id="offer-section" className="section-padding">
      
      {/* 1. Visual Bookshelf / Stacking Stack */}
      <div className="container offer-shelf-container">
        <div style={styles.bookshelfLight}></div>
        
        <h4 style={styles.shelfTitle}>O ECOSSISTEMA COMPLETO DE RESTAURAÇÃO:</h4>
        
        <div className="offer-mockup-composite">
          {bookCovers.map((cover, idx) => (
            <div 
              key={`offer-cover-${idx}`}
              className={`float-slow offer-book-item offer-book-${idx}`}
            >
              {brokenImages[idx] ? (
                <div style={styles.customGoldCoverBookFallback}>
                  <div style={styles.customGoldBookSpine}></div>
                  <img 
                    src="https://trilha.futureadsdigital.com.br/wp-content/uploads/logo-simbolo-apenas.png" 
                    alt="Símbolo Éden" 
                    style={styles.customCoverLogo}
                    className="img-contain-premium"
                  />
                  <span style={styles.customCoverTitle}>ÉDEN</span>
                  <span style={styles.customCoverSubtitle}>{cover.title}</span>
                </div>
              ) : (
                <img 
                  src={cover.url} 
                  alt={cover.title} 
                  style={styles.shelfBookImg} 
                  onError={() => handleImageError(idx)}
                  loading="lazy" 
                />
              )}
              <div style={styles.shelfBookShadow}></div>
            </div>
          ))}
          
          {/* Plus the 8th material */}
          <div className="float-slow offer-book-item offer-book-custom">
            <div style={styles.customCoverBook}>
              <div style={styles.customGoldBookSpine}></div>
              <img 
                src="https://trilha.futureadsdigital.com.br/wp-content/uploads/logo-simbolo-apenas.png" 
                alt="Símbolo Éden" 
                style={styles.customCoverLogo}
                className="img-contain-premium"
              />
              <span style={styles.customCoverTitle}>ÉDEN</span>
              <span style={styles.customCoverSubtitle}>Agenda de Pausa Emocional</span>
            </div>
            <div style={styles.shelfBookShadow}></div>
          </div>
        </div>
      </div>

      {/* 2. Commercial Checkout Card */}
      <div className="container offer-checkout-container">
        <div className="premium-card offer-checkout-card">
          <span style={styles.checkoutBadge}>OFERTA EXCLUSIVA</span>
          <h3 className="headline-serif" style={styles.checkoutTitle}>
            Dentro do ÉDEN™, você recebe:
          </h3>
          <p style={styles.checkoutSub}>
            Tudo pensado para ajudar você a desacelerar…<br />
            e voltar a respirar por dentro.
          </p>
          
          <div className="offer-checkout-split">
            {/* Checklist Column */}
            <div style={styles.checkoutListCol}>
              {offerChecklist.map((item, idx) => (
                <div key={idx} style={styles.checkoutListItem}>
                  <span style={styles.checkoutCheckText}>{item}</span>
                </div>
              ))}
            </div>

            {/* Price & CTA Column */}
            <div style={styles.checkoutPriceCol}>
              <span style={styles.checkoutOriginal}>De R$ 97,00</span>
              <span style={styles.checkoutPrefix}>por apenas</span>
              <span style={styles.checkoutCurrent}>R$ 29,90</span>
              <span style={styles.checkoutTax}>Acesso vitalício imediato</span>

              <button onClick={onCtaClick} className="btn-primary" style={styles.checkoutBtn}>
                <span className="btn-leaf">🌿</span>
                <span>QUERO ENTRAR NO ÉDEN™</span>
                <span className="btn-leaf">🌿</span>
              </button>

              <div style={styles.checkoutSecurity}>
                <svg style={styles.checkoutSecIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span style={styles.checkoutSecText}>Ambiente de pagamento 100% seguro</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Side-by-Side Qualification and Guarantee Cards */}
      <div className="container offer-cards-grid">
        
        {/* Left Card: "O DIFERENCIAL" */}
        <div className="premium-card" style={styles.leftCard}>
          <div style={styles.cardContent}>
            <h4 style={styles.leftTitle}>O DIFERENCIAL</h4>
            <h5 className="headline-serif" style={styles.leftHeadline}>
              Isso não é apenas conteúdo.
            </h5>
            <p style={styles.leftSub}>É um lugar onde você pode:</p>
            
            <ul style={styles.bulletsList}>
              {sacrificeBullets.map((bullet, idx) => (
                <li key={idx} style={styles.bulletItem}>
                  <div style={styles.checkCircle}>
                    <span style={styles.checkDot}>▪</span>
                  </div>
                  <span style={styles.bulletText}>{bullet}</span>
                </li>
              ))}
            </ul>

            <div style={styles.leftFooter}>
              <p style={styles.leftFooterText}>
                Porque a verdade é:<br /><br />
                <span style={styles.leftFooterHighlight}>
                  Você cuidou de todos por tanto tempo… mas Deus nunca quis que você desaparecesse no processo.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Card: Deep Navy Blue Guarantee */}
        <div style={styles.rightCard}>
          {/* 7 Days Circle Seal */}
          <div style={styles.sealContainer}>
            <svg style={styles.sealBorder} viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3 3" />
            </svg>
            <span style={styles.sealLabelTop}>GARANTIA</span>
            <span style={styles.sealNumber}>7</span>
            <span style={styles.sealLabelBottom}>DIAS</span>
          </div>

          {/* Guarantee copy and texts */}
          <div style={styles.guaranteeContent}>
            <h4 style={styles.guaranteeTitle}>Garantia de 7 Dias</h4>
            <p style={styles.guaranteeText}>
              Entre no ÉDEN™. Conheça o ambiente. Viva a experiência.
            </p>
            <p style={styles.guaranteeTextHighlight}>
              E se não sentir paz, acolhimento e leveza… devolvemos seu investimento.
            </p>
            <p style={styles.guaranteeFooter}>
              Sem burocracia. Sem culpa.
            </p>
            <span style={styles.heartIcon}>🌿</span>
          </div>
        </div>
      </div>

    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sectionWrapper: {
    backgroundColor: '#FAF6F0',
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  leftCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left',
  },
  cardContent: {
    padding: '2.5rem 2.25rem',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  leftTitle: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.78rem',
    fontWeight: 700,
    color: '#C8A95B',
    letterSpacing: '0.12em',
    marginBottom: '1rem',
    textTransform: 'uppercase',
  },
  leftHeadline: {
    fontSize: 'clamp(1.25rem, 2.5vw, 1.65rem)',
    color: '#0B1220',
    lineHeight: 1.3,
    marginBottom: '0.5rem',
  },
  leftSub: {
    fontSize: '0.92rem',
    color: '#4B5563',
    lineHeight: 1.4,
    fontWeight: 300,
    marginBottom: '1.5rem',
  },
  leftBulletsIntro: {
    fontSize: '0.88rem',
    fontWeight: 600,
    color: '#0B1220',
    marginBottom: '0.75rem',
  },
  bulletsList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.65rem',
    marginBottom: '2rem',
  },
  bulletItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  checkCircle: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    backgroundColor: '#FAF6F0',
    border: '1px solid rgba(200, 169, 91, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#C8A95B',
    flexShrink: 0,
  },
  checkDot: {
    fontSize: '0.7rem',
    lineHeight: 1,
    marginTop: '-1px',
  },
  bulletText: {
    fontSize: '0.88rem',
    color: '#4B5563',
    lineHeight: 1.4,
    fontWeight: 300,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  leftFooter: {
    marginTop: 'auto',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
    paddingTop: '1.25rem',
  },
  leftFooterText: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1rem',
    color: '#4B5563',
    fontStyle: 'italic',
    lineHeight: 1.4,
  },
  leftFooterHighlight: {
    color: '#0B1220',
    fontWeight: 600,
  },
  rightCard: {
    backgroundColor: '#0B1220', // Brand Navy
    borderRadius: '20px',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    padding: '3rem 2.25rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2rem',
    boxShadow: '0 12px 30px rgba(11, 18, 32, 0.2)',
    position: 'relative',
    textAlign: 'center',
  },
  sealContainer: {
    position: 'relative',
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    backgroundColor: '#07111F',
    border: '1px solid #D4AF37',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.4), 0 0 15px rgba(212, 175, 55, 0.1)',
  },
  sealBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  sealLabelTop: {
    fontSize: '0.45rem',
    fontWeight: 700,
    color: '#D4AF37',
    letterSpacing: '0.1em',
    lineHeight: 1,
    marginBottom: '2px',
  },
  sealNumber: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2rem',
    fontWeight: 700,
    color: '#D4AF37',
    lineHeight: 0.95,
  },
  sealLabelBottom: {
    fontSize: '0.55rem',
    fontWeight: 700,
    color: '#FFF9F3',
    letterSpacing: '0.12em',
    lineHeight: 1,
    marginTop: '2px',
  },
  guaranteeContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    maxWidth: '360px',
  },
  guaranteeTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.25rem',
    color: '#D4AF37',
    fontWeight: 600,
    marginBottom: '0.25rem',
  },
  guaranteeText: {
    fontSize: '0.86rem',
    color: '#CBD5E1',
    lineHeight: 1.6,
    fontWeight: 300,
  },
  guaranteeTextHighlight: {
    fontSize: '0.88rem',
    color: '#FFFFFF',
    lineHeight: 1.6,
    fontWeight: 400,
  },
  guaranteeFooter: {
    fontSize: '0.85rem',
    color: '#C8A95B',
    fontWeight: 600,
    letterSpacing: '0.04em',
    marginTop: '0.5rem',
  },
  heartIcon: {
    color: '#C8A95B',
    fontSize: '0.78rem',
    marginTop: '0.25rem',
    display: 'block',
  },
  bookshelfLight: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    background: 'radial-gradient(circle, rgba(200, 169, 91, 0.05) 0%, rgba(250, 246, 240, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  shelfTitle: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.78rem',
    fontWeight: 700,
    color: '#9CA3AF',
    letterSpacing: '0.12em',
    marginBottom: '3rem',
    zIndex: 2,
  },
  shelfBookImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '4px',
    boxShadow: '0 8px 18px rgba(11, 18, 32, 0.15)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
  },
  shelfBookShadow: {
    position: 'absolute',
    bottom: '-6px',
    left: '10%',
    right: '10%',
    height: '6px',
    background: 'radial-gradient(ellipse, rgba(11, 18, 32, 0.15) 0%, rgba(11, 18, 32, 0) 85%)',
    zIndex: -1,
  },
  customCoverBook: {
    width: '100%',
    height: '100%',
    backgroundColor: '#0B1220', // Brand Navy
    border: '1px solid rgba(200, 169, 91, 0.3)',
    borderRadius: '3px 5px 5px 3px',
    boxShadow: '0 8px 18px rgba(11, 18, 32, 0.2), inset -2px 0 8px rgba(0, 0, 0, 0.4)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.75rem 0.25rem',
    position: 'relative',
  },
  customGoldBookSpine: {
    position: 'absolute',
    left: '0',
    top: '0',
    bottom: '0',
    width: '4px',
    background: 'linear-gradient(90deg, rgba(200, 169, 91, 0.4), rgba(11, 18, 32, 0.3))',
  },
  customCoverLogo: {
    width: '18px',
    height: '18px',
    filter: 'drop-shadow(0 0 3px rgba(200, 169, 91, 0.3))',
    marginBottom: '0.5rem',
  },
  customCoverTitle: {
    fontSize: '0.55rem',
    fontWeight: 700,
    color: '#D4AF37',
    letterSpacing: '0.15em',
    marginBottom: '0.2rem',
  },
  customCoverSubtitle: {
    fontSize: '0.42rem',
    color: '#CBD5E1',
    textAlign: 'center',
    lineHeight: 1.2,
    maxWidth: '85px',
  },
  customGoldCoverBookFallback: {
    width: '100%',
    height: '100%',
    backgroundColor: '#0B1220', // Brand Navy Cover!
    border: '1px solid rgba(200, 169, 91, 0.3)',
    borderRadius: '3px 5px 5px 3px',
    boxShadow: '0 8px 18px rgba(11, 18, 32, 0.2), inset -2px 0 8px rgba(0, 0, 0, 0.4)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.75rem 0.25rem',
    position: 'relative',
  },
  checkoutBadge: {
    background: 'rgba(200, 169, 91, 0.08)',
    border: '1px solid rgba(200, 169, 91, 0.25)',
    padding: '0.35rem 1rem',
    borderRadius: '30px',
    fontSize: '0.68rem',
    fontWeight: 600,
    color: '#C8A95B',
    letterSpacing: '0.12em',
    display: 'inline-block',
    marginBottom: '1.25rem',
  },
  checkoutTitle: {
    fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)',
    color: '#0B1220',
    marginBottom: '0.5rem',
  },
  checkoutSub: {
    fontSize: '0.96rem',
    color: '#4B5563',
    fontWeight: 300,
    marginBottom: '2.5rem',
  },
  checkoutListCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  checkoutListItem: {
    fontSize: '0.96rem',
    color: '#4B5563',
    fontWeight: 400,
    lineHeight: 1.4,
  },
  checkoutCheckText: {
    color: '#1F2937',
  },
  checkoutCallout: {
    borderLeft: '2px solid rgba(200, 169, 91, 0.4)',
    paddingLeft: '1rem',
    marginTop: '1.5rem',
  },
  checkoutCalloutText: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.02rem',
    color: '#C8A95B',
    fontStyle: 'italic',
    lineHeight: 1.4,
  },
  checkoutPriceCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#FAF6F0', // Light ivory backing
    border: '1px solid rgba(200, 169, 91, 0.15)',
    borderRadius: '16px',
    padding: '2.25rem 2rem',
    textAlign: 'center',
  },
  checkoutOriginal: {
    fontSize: '0.9rem',
    textDecoration: 'line-through',
    color: '#9CA3AF',
    marginBottom: '0.2rem',
  },
  checkoutPrefix: {
    fontSize: '0.7rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: '#C8A95B',
    marginBottom: '0.1rem',
    fontWeight: 600,
  },
  checkoutCurrent: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2.35rem',
    fontWeight: 700,
    color: '#0B1220',
    lineHeight: 1.1,
  },
  checkoutTax: {
    fontSize: '0.72rem',
    color: '#9CA3AF',
    marginTop: '0.35rem',
    marginBottom: '1.5rem',
  },
  checkoutBtn: {
    width: '100%',
    boxShadow: '0 8px 20px rgba(11, 18, 32, 0.15)',
  },
  checkoutSecurity: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.4rem',
    marginTop: '1.125rem',
  },
  checkoutSecIcon: {
    width: '14px',
    height: '14px',
    color: '#C8A95B',
  },
  checkoutSecText: {
    fontSize: '0.72rem',
    color: '#9CA3AF',
    fontWeight: 300,
  },
};
