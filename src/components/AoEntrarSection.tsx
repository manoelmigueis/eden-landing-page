import React from 'react';

export const AoEntrarSection: React.FC = () => {
  const benefits = [
    {
      title: 'DEVOCIONAIS DIÁRIOS',
      subtitle: 'LEITURA RÁPIDA DE 3 MINUTOS',
      icon: (
        <svg style={styles.badgeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.518.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      title: 'AUDIO-ACOLHIMENTOS',
      subtitle: 'SUSSURROS DE PAZ DE 2 MINUTOS',
      icon: (
        <svg style={styles.badgeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
      )
    },
    {
      title: 'EXERCÍCIOS EMOCIONAIS',
      subtitle: 'ALÍVIO DE CULPA & LEVEZA',
      icon: (
        <svg style={styles.badgeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: 'ORAÇÕES GUIADAS',
      subtitle: 'MOMENTOS ANTES DE ADORMECER',
      icon: (
        <svg style={styles.badgeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )
    },
    {
      title: 'ÉDEN AGENTE IA',
      subtitle: 'PULSÃO E SUPORTE EMOCIONAL',
      icon: (
        <svg style={styles.badgeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: 'AMBIENTE SEGURO,',
      subtitle: 'LEVE E SEM JULGAMENTOS',
      icon: (
        <svg style={styles.badgeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    }
  ];

  return (
    <section style={styles.sectionWrapper}>
      <div className="container" style={styles.containerStyle}>
        
        {/* Title */}
        <h3 style={styles.sectionTitle}>
          AO ENTRAR NO ÉDEN™, VOCÊ RECEBE:
        </h3>

        {/* Benefits Grid */}
        <div style={styles.gridStyle}>
          {benefits.map((benefit, idx) => (
            <div key={idx} style={styles.badgeCard} className="ao-entrar-card">
              <div style={styles.iconCircle} className="ao-entrar-icon-circle">
                {benefit.icon}
              </div>
              <div style={styles.textGroup}>
                <span style={styles.badgeTitle}>{benefit.title}</span>
                <span style={styles.badgeSubtitle}>{benefit.subtitle}</span>
              </div>
            </div>
          ))}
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
    padding: '4rem 0',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 10,
  },
  sectionTitle: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.78rem',
    fontWeight: 700,
    color: '#9CA3AF',
    letterSpacing: '0.12em',
    marginBottom: '3rem',
    textAlign: 'center',
  },
  gridStyle: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem 1.5rem',
    width: '100%',
    maxWidth: '920px',
  },
  badgeCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.25rem',
    backgroundColor: '#FFFFFF',
    border: '1px solid rgba(200, 169, 91, 0.15)',
    borderRadius: '16px',
    padding: '1.5rem 1.75rem',
    boxShadow: '0 8px 24px rgba(11, 18, 32, 0.02)',
    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    cursor: 'pointer',
    textAlign: 'left',
  },
  iconCircle: {
    width: '46px',
    height: '46px',
    borderRadius: '50%',
    backgroundColor: '#FFF9F3',
    border: '1px solid rgba(200, 169, 91, 0.18)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#C8A95B',
    flexShrink: 0,
    transition: 'all 0.3s ease',
  },
  badgeIcon: {
    width: '26px',
    height: '26px',
  },
  textGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  badgeTitle: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.78rem',
    fontWeight: 700,
    color: '#0B1220',
    letterSpacing: '0.04em',
    lineHeight: 1.2,
  },
  badgeSubtitle: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.68rem',
    fontWeight: 500,
    color: '#C8A95B',
    letterSpacing: '0.03em',
    lineHeight: 1.3,
    marginTop: '0.15rem',
  },
};
