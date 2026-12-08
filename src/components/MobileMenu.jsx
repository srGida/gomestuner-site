import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { theme } from '../utils/theme';

const MobileMenu = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('menuStateChange', { detail: { isOpen } }));
  }, [isOpen]);

  const handleNavClick = (sectionKey) => {
    setIsOpen(false);
    onNavigate(null, sectionKey);
  };

  const handleDiagnosticoClick = () => {
    setIsOpen(false);
    navigate('/diagnostico');
  };

  return (
    <div className="mobile-only" style={{ display: 'none' }}>
      {/* Hamburger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: 'none',
          border: 'none',
          color: theme.colors.ivory,
          fontSize: '1.8rem',
          cursor: 'pointer',
          padding: '5px',
          zIndex: 2000,
          position: 'relative'
        }}
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {/* Backdrop (Fundo escuro clicável) */}
      <div 
        onClick={() => setIsOpen(false)}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          background: 'rgba(0,0,0,0.6)',
          zIndex: 1998,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'opacity 0.3s ease'
        }}
      />

      {/* Drawer Lateral */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: '60%', // Um pouco mais de espaço para não quebrar palavras grandes
        minWidth: '220px',
        maxWidth: '280px',
        height: '100dvh', // Usa dynamic viewport height
        background: 'rgba(18, 18, 18, 0.98)',
        backdropFilter: 'blur(15px)',
        zIndex: 1999,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        padding: '80px 20px 30px',
        gap: '20px',
        pointerEvents: isOpen ? 'auto' : 'none',
        transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        boxShadow: isOpen ? '-10px 0 30px rgba(0,0,0,0.5)' : 'none',
        overflowY: 'auto',
        overflowX: 'hidden' // Corta o scroll lateral
      }}>
        
        <button onClick={() => handleNavClick('servicos')} style={styles.link}>
          Serviços
        </button>
        <button onClick={() => handleNavClick('galeria')} style={styles.link}>
          Portfólio
        </button>
        <button onClick={() => handleNavClick('faq')} style={styles.link}>
          Dúvidas
        </button>
        
        <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', margin: '10px 0' }}></div>

        <div style={{ fontSize: '0.75rem', color: theme.colors.ivory, opacity: 0.6, fontStyle: 'italic', marginTop: '5px' }}>
          Não sabe por onde começar? Comece por aqui:
        </div>
        <button onClick={handleDiagnosticoClick} style={{...styles.link, color: theme.colors.bronze, display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 0'}}>
          <span style={{ fontSize: '1.2rem' }}>🩺</span> Diagnóstico
        </button>
        
        <a 
          href="https://wa.me/5521998841406?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20a%20Gomes%20Tuner%20sobre%20o%20meu%20piano." 
          target="_blank" 
          rel="noreferrer"
          style={{ textDecoration: 'none', marginTop: 'auto', width: '100%' }}
        >
          <div className="btn-primary" style={{ padding: '12px', fontSize: '0.9rem', width: '100%', textAlign: 'center' }}>
            📱 WhatsApp
          </div>
        </a>

      </div>
    </div>
  );
};

const styles = {
  link: {
    color: theme.colors.ivory,
    fontSize: '1.15rem', // Reduzido de 1.4rem para caber melhor no mobile
    fontWeight: '500',
    fontFamily: theme.fonts.sans,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  }
};

export default MobileMenu;
