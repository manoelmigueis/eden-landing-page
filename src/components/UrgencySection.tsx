import React, { useState, useEffect } from 'react';

export const UrgencySection: React.FC = () => {
  // Evergreen elegant countdown (e.g. 2 hours 14 mins 37 secs)
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 14,
    seconds: 37,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset to simulate evergreen flow elegantly
          return { hours: 2, minutes: 14, seconds: 37 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => {
    return num < 10 ? `0${num}` : num.toString();
  };

  return (
    <section style={styles.sectionWrapper}>
      <div className="container" style={styles.containerStyle}>
        {/* Soft Badge */}
        <div style={styles.launchBadge} className="premium-card">
          <span style={styles.badgeText}>Condição Especial Ativa</span>
        </div>

        {/* Urgency Headline */}
        <h3 className="headline-serif" style={styles.headline}>
          Esse valor não ficará disponível por muito tempo.
        </h3>

        {/* Countdown Layout (Elegant minimal block) */}
        <div style={styles.countdownGrid}>
          <div style={styles.timeBlock}>
            <span style={styles.timeNumber}>{formatNumber(timeLeft.hours)}</span>
            <span style={styles.timeLabel}>Horas</span>
          </div>
          <span style={styles.colon}>:</span>
          <div style={styles.timeBlock}>
            <span style={styles.timeNumber}>{formatNumber(timeLeft.minutes)}</span>
            <span style={styles.timeLabel}>Minutos</span>
          </div>
          <span style={styles.colon}>:</span>
          <div style={styles.timeBlock}>
            <span style={styles.timeNumber}>{formatNumber(timeLeft.seconds)}</span>
            <span style={styles.timeLabel}>Segundos</span>
          </div>
        </div>

        {/* Informational bullet reminders in soft typography */}
        <div style={styles.infoRow}>
          <div style={styles.infoItem}>
            <div style={styles.dot}></div>
            <span>Preço promocional de lançamento.</span>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.dot}></div>
            <span>Os bônus do ÉDEN™ podem sair da oferta sem aviso.</span>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.dot}></div>
            <span>Acesso vitalício garantido com valor congelado.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sectionWrapper: {
    backgroundColor: '#FAF6F0', // Warm marfim
    width: '100%',
    padding: '4.5rem 0',
    borderTop: '1px solid rgba(200, 169, 91, 0.08)',
    borderBottom: '1px solid rgba(200, 169, 91, 0.08)',
  },
  containerStyle: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  launchBadge: {
    background: '#FFFFFF', // Clean white
    border: '1px solid rgba(200, 169, 91, 0.25)',
    padding: '0.35rem 0.9rem',
    borderRadius: '30px',
    marginBottom: '1.25rem',
    boxShadow: '0 4px 10px rgba(11, 18, 32, 0.01)',
  },
  badgeText: {
    fontSize: '0.68rem',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: '#C8A95B', // Gold
    fontWeight: 600,
  },
  headline: {
    fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
    color: '#0B1220', // Brand Navy
    marginBottom: '2rem',
    fontWeight: 400,
  },
  countdownGrid: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    marginBottom: '2rem',
  },
  timeBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '65px',
  },
  timeNumber: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2rem',
    color: '#0B1220', // Brand Navy
    fontWeight: 600,
    lineHeight: 1.1,
  },
  timeLabel: {
    fontSize: '0.65rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: '#4B5563', // Charcoal
    marginTop: '0.25rem',
  },
  colon: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.75rem',
    color: '#C8A95B', // Gold
    lineHeight: 1,
    paddingBottom: '1rem',
  },
  infoRow: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '1.5rem 2.5rem',
    maxWidth: '900px',
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.8rem',
    color: '#4B5563', // Charcoal
    fontWeight: 300,
  },
  dot: {
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    backgroundColor: '#C8A95B',
  },
};
