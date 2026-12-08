import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTransparentLogo } from '../hooks/useTransparentLogo';
import { theme } from '../utils/theme';
import MobileMenu from './MobileMenu';

const SECTION_MAP = {
  servicos: 1,
  galeria: 2,
  faq: 4,
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const menuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const transparentLogo = useTransparentLogo('/logo2.jpeg');

  useEffect(() => {
    const handleSectionChange = (e) => {
      // No celular o cabeçalho usa a lógica própria (mobileScroll) abaixo
      if (window.innerWidth <= 768) return;
      const { index } = e.detail;
      setScrolled(index > 0);
      setActiveSection(index);
    };
    window.addEventListener('sectionChange', handleSectionChange);
    return () => window.removeEventListener('sectionChange', handleSectionChange);
  }, []);

  useEffect(() => {
    const handleScroll = (e) => {
      // Se for disparado pelo evento customizado do mobile, usa o detail, se não usa window
      const currentScrollY = e && e.type === 'mobileScroll' ? e.detail.scrollY : window.scrollY;
      
      if (window.innerWidth <= 768) {
        setScrolled(currentScrollY > 50);
        
        // Oculta o header se passar muito pra baixo (ex: na seção FAQ)
        const scrollContainer = document.getElementById('mobile-snap-wrapper');
        const scrollHeight = scrollContainer ? scrollContainer.scrollHeight : document.body.scrollHeight;
        
        if (currentScrollY > scrollHeight - window.innerHeight - 300) {
          setActiveSection(4);
        } else {
          setActiveSection(0); // Volta ao normal
        }
      } else if (!isHome) {
        setScrolled(currentScrollY > 50);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mobileScroll', handleScroll);
    handleScroll({ type: 'init' });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mobileScroll', handleScroll);
    }
  }, [isHome]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Esconder o Header completamente na última seção (FAQ / Blog) para evitar spam de botões do WhatsApp
  const isLastSection = activeSection === 4;

  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    padding: scrolled ? '10px 40px 10px 15px' : '18px 40px 18px 15px', // Diminuído o padding esquerdo para 15px
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1000,
    transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
    transform: isLastSection ? 'translateY(-100%)' : 'translateY(0)',
    opacity: isLastSection ? 0 : 1,
    pointerEvents: isLastSection ? 'none' : 'auto',
  };

  const navLinkStyle = {
    color: 'var(--color-ivory)',
    margin: '0 15px',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'var(--transition-smooth)',
    cursor: 'pointer',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    position: 'relative',
    background: 'none',
    border: 'none',
    fontFamily: 'var(--font-sans)',
  };

  const logoStyle = {
    height: scrolled ? '40px' : '50px',
    transition: 'var(--transition-smooth)',
    objectFit: 'contain',
  };

  const handleNavClick = (e, sectionKey) => {
    if (e) e.preventDefault();
    if (isHome) {
      window.dispatchEvent(new CustomEvent('navigateToSection', {
        detail: { index: SECTION_MAP[sectionKey] }
      }));
    } else {
      navigate('/');
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('navigateToSection', {
          detail: { index: SECTION_MAP[sectionKey] }
        }));
      }, 100);
    }
  };

  const handleLogoClick = (e) => {
    if (isHome) {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent('navigateToSection', {
        detail: { index: 0 }
      }));
    }
  };

  return (
    <header className={scrolled ? 'glass' : ''} style={headerStyle}>
      <Link to="/" onClick={handleLogoClick} style={{ display: 'flex', alignItems: 'center' }}>
        {transparentLogo ? (
          <img 
            src={transparentLogo} 
            alt="Gomes Tuner — Afinador e Técnico de Pianos" 
            style={logoStyle}
          />
        ) : (
          <img 
            src="/logo2.jpeg" 
            alt="Gomes Tuner — Afinador e Técnico de Pianos" 
            style={{ ...logoStyle, mixBlendMode: 'screen', filter: 'contrast(1.3) brightness(1.15)' }}
          />
        )}
      </Link>
      
      {/* Mobile Menu */}
      <MobileMenu onNavigate={handleNavClick} />

      {/* Desktop Menu */}
      <nav className="desktop-only" style={{ display: 'flex', alignItems: 'center' }}>
        <button
          style={navLinkStyle}
          onClick={(e) => handleNavClick(e, 'servicos')}
          onMouseOver={(e) => e.target.style.color = 'var(--color-bronze)'}
          onMouseOut={(e) => e.target.style.color = 'var(--color-ivory)'}
        >
          Serviços
        </button>
        <button
          style={navLinkStyle}
          onClick={(e) => handleNavClick(e, 'galeria')}
          onMouseOver={(e) => e.target.style.color = 'var(--color-bronze)'}
          onMouseOut={(e) => e.target.style.color = 'var(--color-ivory)'}
        >
          Portfólio
        </button>
        
        <div ref={menuRef} style={{ position: 'relative', marginLeft: '20px' }}>
          <button 
            className="btn-primary" 
            style={{ 
              fontSize: '0.85rem', 
              padding: '10px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Agendar Afinação
            <span style={{
              display: 'inline-block',
              transition: 'transform 0.3s ease',
              transform: menuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              fontSize: '0.65rem',
            }}>
              ▼
            </span>
          </button>

          <div style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            right: 0,
            minWidth: '220px',
            background: 'rgba(18, 18, 18, 0.95)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '12px',
            padding: menuOpen ? '8px' : '0px 8px',
            maxHeight: menuOpen ? '200px' : '0px',
            opacity: menuOpen ? 1 : 0,
            overflow: 'hidden',
            transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            boxShadow: menuOpen ? '0 15px 40px rgba(0,0,0,0.5)' : 'none',
          }}>
            <a 
              href="https://wa.me/5521998841406?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20a%20Gomes%20Tuner%20sobre%20o%20meu%20piano." 
              target="_blank" 
              rel="noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease',
                  color: '#25D366',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'rgba(37, 211, 102, 0.1)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <span style={{ fontSize: '1.1rem' }}>📱</span>
                Agendar Visita
              </div>
            </a>

            <div style={{ 
              height: '1px', 
              background: 'rgba(255,255,255,0.06)', 
              margin: '2px 8px',
            }}></div>

            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'background 0.2s ease',
                color: 'var(--color-bronze)',
                fontSize: '0.9rem',
                fontWeight: '600',
              }}
              onClick={() => { setMenuOpen(false); navigate('/diagnostico'); }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(197, 160, 89, 0.1)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{ fontSize: '1.1rem' }}>🩺</span>
              Diagnóstico do Piano
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
