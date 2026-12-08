import React, { useState, useEffect } from 'react';
import { theme } from '../utils/theme';

const FloatingWhatsApp = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Escuta mudanças de seção do FullPageScroll
    const handleSectionChange = (e) => {
      const index = e.detail.index;
      setActiveSection(index);
      // Ocultar no hero (0) e na última seção (4) para não poluir
      if (index > 0 && index !== 4) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('sectionChange', handleSectionChange);
    return () => window.removeEventListener('sectionChange', handleSectionChange);
  }, []);

  const getContextualMessage = () => {
    switch (activeSection) {
      case 1:
        return 'Olá! Estava vendo os serviços no site e gostaria de tirar uma dúvida.';
      case 2:
        return 'Olá! Vi o portfólio de vocês e achei incrível. Gostaria de saber mais!';
      case 3:
        return 'Olá, Lucas! Vi os depoimentos no site e gostaria de agendar um atendimento para o meu piano.';
      default:
        return 'Olá! Gostaria de falar com a Gomes Tuner sobre o meu piano.';
    }
  };

  const message = encodeURIComponent(getContextualMessage());
  const waUrl = `https://wa.me/5521998841406?text=${message}`;

  if (!isVisible) return null;

  return (
    <a 
      href={waUrl} 
      target="_blank" 
      rel="noreferrer"
      style={styles.floatingButton}
      title="Fale com o Técnico no WhatsApp"
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'scale(1.1)';
        e.currentTarget.style.boxShadow = '0 10px 25px rgba(37, 211, 102, 0.5)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
      }}
    >
      {/* SVG de WhatsApp simples e elegante */}
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
      </svg>
    </a>
  );
};

const styles = {
  floatingButton: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    backgroundColor: '#25D366',
    color: '#fff',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
    zIndex: 9999,
    textDecoration: 'none',
    transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  }
};

export default FloatingWhatsApp;
