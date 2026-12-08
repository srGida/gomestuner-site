import React, { useState } from 'react';
import { theme } from '../utils/theme';

const ServicesGrid = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Variáveis para detectar o gesto de arrastar (swipe) no mobile
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEndEvent = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      setSelectedIndex((prev) => (prev + 1) % services.length);
    }
    if (isRightSwipe) {
      setSelectedIndex((prev) => (prev - 1 + services.length) % services.length);
    }
  };

  const services = [
    { 
      title: 'Afinação', 
      desc: 'Ajuste fino das cordas com precisão (diapasão A440) respeitando a identidade sonora do piano.',
      details: 'A afinação regular é vital para a saúde do seu piano. Ela garante que a tensão das cordas permaneça balanceada. Em nosso serviço, não focamos apenas nas frequências matemáticas, mas também no alongamento e resposta harmônica de cada registro para garantir que o seu piano cante com a voz verdadeira forte e definida.'
    },
    { 
      title: 'Troca de Cordas', 
      desc: 'Substituição de cordas e bordões oxidados, garantindo estabilidade e afinação duradoura.',
      details: 'Cordas velhas e oxidadas produzem um som "morto" (sem volume sustentado) e estão sob alto risco de arrebentamento. Trabalhamos com aço de alta procedência e bordões feitos sob medida, resgatando os graves profundos. O serviço vai desde a troca de uma única corda arrebentada até o encordoamento completo.'
    },
    { 
      title: 'Avaliação Técnica', 
      desc: 'Laudos especializados para planejar compra, venda ou avaliar o estado de conservação.',
      details: 'Comprar um piano usado sempre tem riscos devido aos defeitos internos invisíveis (como um cepo rachado e solto que não segurará afinação). Nossa avaliação emite um parecer técnico imparcial e completo que protege seu investimento e garante que você não compre um problema silencioso.'
    },
    { 
      title: 'Regulagem Mecânica', 
      desc: 'Ajuste milimétrico do mecanismo das teclas e martelos para um toque confortável e responsivo.',
      details: 'Ação pesada? Teclas demorando demais para subir? A mecânica de um piano abriga milhares de feltros e molas. A regulagem é a manutenção corretiva que restaura essa resposta ágil, a velocidade exata dos repiques e o peso original das teclas, conectando o dedo do músico ao martelo perfeitamente.'
    },
    { 
      title: 'Limpeza Interna', 
      desc: 'Remoção de sujidades da tábua harmônica e estrutura profunda para preservar as peças.',
      details: 'Pó, umidade e sujeiras incrustadas sob as cordas ou dentro da ação (mecanismo) aumentam o atrito das peças microscópicas. Nosso processo de limpeza profunda usa métodos manuais ou ar-comprimido, prolongando muito a vida útil de toda a estrutura mecânica.'
    },
    { 
      title: 'Restauração', 
      desc: 'Reparos estéticos e estruturais mecânicos. Revitalizamos a presença e o som original.',
      details: 'Destinado a instrumentos de valor afetivo imenso, pianos históricos ou que sofreram muitos danos por exposição na água. Tratamos imperfeições, readaptamos mecanismos antigos e retificamos desgastes dos martelos com altíssima experiência no assunto de luteria fina.'
    },
    { 
      title: 'Consertos Gerais', 
      desc: 'Correções pontuais: teclas agarrando cruzadas, lubrificação de centros, etc.',
      details: 'Ideais para resolver aquelas falhas chatas que atrapalham os seus estudos musicais rotineiros: consertamos as molas fracas, destravamos os eixos bloqueados com teflon e realinhamos os abafadores para que parem de deixar vazar os sons das cordas vizinhas.'
    },
    { 
      title: 'Dedetização Técnica', 
      desc: 'Eliminação contra traças e cupins usando métodos seguros para acústica do instrumento.',
      details: 'Os feltros delicados das teclas são alimento fácil de traças; madeiras maciças atraem brocas invisíveis. Utilizamos compostos que exterminam as pragas de dentro sem destruir ou reagir com as preciosas colas estruturais alemãs e não oxidam seus pinos de articulação metálicos.'
    },
  ];

  const selectedService = selectedIndex !== null ? services[selectedIndex] : null;

  const sectionStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: '80px 20px 60px',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '16px',
    marginTop: '30px',
  };

  const cardStyle = {
    padding: '20px',
    borderRadius: '12px',
    transition: 'var(--transition-smooth)',
    cursor: 'pointer',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    background: 'rgba(30, 30, 30, 0.7)',
  };

  return (
    <section style={sectionStyle} id="servicos">
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2 style={{ fontSize: '2.4rem', marginBottom: '10px' }}>
          Serviços <span style={{ color: 'var(--color-bronze)' }}>Oferecidos</span>
        </h2>
        <p style={{ color: 'var(--color-ivory)', opacity: 0.8, fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
          Cuidamos do seu piano com precisão e profundo conhecimento técnico. Clique em qualquer serviço para mais detalhes.
        </p>
      </div>

      <div style={gridStyle} className="services-grid">
        {services.map((svc, idx) => (
          <div 
            key={idx} 
            className="glass service-card" 
            style={cardStyle}
            onClick={() => setSelectedIndex(idx)}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.borderColor = 'var(--color-bronze)';
              e.currentTarget.style.background = 'rgba(197, 160, 89, 0.08)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.background = 'rgba(30, 30, 30, 0.7)';
            }}
          >
            <h3 style={{ color: 'var(--color-bronze)', marginBottom: '10px', fontSize: '1.15rem' }}>{svc.title}</h3>
            <p className="service-card-desc" style={{ color: 'var(--color-ivory)', opacity: 0.8, fontSize: '0.85rem', lineHeight: '1.5' }}>{svc.desc}</p>
            <div className="service-card-cta" style={{ marginTop: '12px', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--color-bronze)' }}>
              Ver detalhes →
            </div>
          </div>
        ))}
      </div>

      {/* MODAL (com navegação/carrossel) */}
      {selectedService && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '20px'
        }}
        onClick={() => setSelectedIndex(null)} // fecha se clicar fora
        >
          <div 
            className="glass animate-fade-in" 
            style={{
              background: 'var(--color-ebony)',
              maxWidth: '600px',
              width: '100%',
              padding: '40px 50px', // mais espaço lateral para as setinhas
              borderRadius: '12px',
              position: 'relative',
              border: '1px solid var(--color-bronze)'
            }}
            onClick={(e) => e.stopPropagation()} // impede que feche ao clicar dentro
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEndEvent}
          >
            {/* Fechar Modal */}
            <button 
              onClick={() => setSelectedIndex(null)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '20px',
                color: 'var(--color-ivory)',
                fontSize: '1.5rem',
                fontWeight: 'bold',
                opacity: 0.7,
                zIndex: 10
              }}
              onMouseOver={(e) => e.target.style.opacity = 1}
              onMouseOut={(e) => e.target.style.opacity = 0.7}
            >
              ✕
            </button>

            {/* Seta Esquerda */}
            <button 
              onClick={() => setSelectedIndex((prev) => (prev - 1 + services.length) % services.length)}
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-bronze)',
                fontSize: '2rem',
                opacity: 0.8,
                background: 'none',
                border: 'none',
                padding: '10px',
                cursor: 'pointer'
              }}
            >
              ‹
            </button>

            {/* Seta Direita */}
            <button 
              onClick={() => setSelectedIndex((prev) => (prev + 1) % services.length)}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-bronze)',
                fontSize: '2rem',
                opacity: 0.8,
                background: 'none',
                border: 'none',
                padding: '10px',
                cursor: 'pointer'
              }}
            >
              ›
            </button>

            <h3 style={{ color: 'var(--color-bronze)', fontSize: '2rem', marginBottom: '20px', textAlign: 'center' }}>
              {selectedService.title}
            </h3>
            <p style={{ color: 'var(--color-ivory)', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '30px', textAlign: 'center' }}>
              {selectedService.details}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <a href={`https://wa.me/5521998841406?text=Ol%C3%A1!%20Tenho%20interesse%20no%20servi%C3%A7o%20de%20${selectedService.title}.`} target="_blank" rel="noreferrer" style={{ width: '100%' }}>
                <button className="btn-primary" style={{ width: '100%', padding: '15px' }}>
                  Agendar Orçamento
                </button>
              </a>
            </div>
            
            {/* Indicador de navegação (bolinhas) */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '20px' }}>
              {services.map((_, i) => (
                <div key={i} style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: i === selectedIndex ? 'var(--color-bronze)' : 'rgba(255,255,255,0.2)',
                  transition: 'all 0.3s'
                }} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ServicesGrid;
