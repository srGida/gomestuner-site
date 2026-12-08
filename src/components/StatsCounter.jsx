import React, { useState, useEffect } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const StatsCounter = () => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isIntersecting && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isIntersecting, hasAnimated]);

  const stats = [
    { target: 7, prefix: '+', suffix: '', label: 'Anos de Experiência' },
    { target: 900, prefix: '+', suffix: '', label: 'Pianos Atendidos' },
    { target: 100, prefix: '', suffix: '%', label: 'Estado do RJ' },
    { target: 2, prefix: '', suffix: 'ª', label: 'Geração de Afinadores' }
  ];

  return (
    <div ref={ref} style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
      gap: '24px',
      marginTop: '45px',
      borderTop: '1px solid rgba(197, 160, 89, 0.2)',
      paddingTop: '35px',
      textAlign: 'center',
      opacity: isIntersecting ? 1 : 0,
      transform: isIntersecting ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s ease-out'
    }}>
      {stats.map((stat, i) => (
        <StatItem key={i} stat={stat} startAnimation={hasAnimated} />
      ))}
    </div>
  );
};

const StatItem = ({ stat, startAnimation }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    let startTime = null;
    const duration = 2000; // 2 segundos de animação

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing out function para desacelerar no final
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * stat.target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [startAnimation, stat.target]);

  return (
    <div>
      <div style={{ 
        color: 'var(--color-bronze)', 
        fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', 
        fontFamily: 'var(--font-sans)', 
        fontWeight: '700',
        lineHeight: 1,
        letterSpacing: '-1px',
        textShadow: '0 4px 15px rgba(197, 160, 89, 0.3)'
      }}>
        {stat.prefix}{count}{stat.suffix}
      </div>
      <div style={{ 
        color: 'var(--color-ivory)', 
        fontSize: '0.85rem', 
        opacity: 0.8, 
        marginTop: '12px',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        lineHeight: '1.4',
        fontWeight: '500'
      }}>
        {stat.label}
      </div>
    </div>
  );
};

export default StatsCounter;
