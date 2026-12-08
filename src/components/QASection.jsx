import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const faqs = [
  {
    q: 'De quanto em quanto tempo devo afinar meu piano?',
    a: 'Idealmente, a afinação de piano deve ser feita a cada 6 meses, especialmente devido às variações de umidade no Rio de Janeiro. No mínimo, recomendamos uma manutenção técnica por ano para garantir a afinação na frequência padrão (A=440Hz) e a estabilidade a longo prazo do instrumento.'
  },
  {
    q: 'Vale a pena restaurar ou consertar um piano antigo?',
    a: 'Sim, na grande maioria das vezes. Pianos antigos (europeus e americanos) possuem madeiras nobres e uma sonoridade rica que dificilmente se encontra em modelos novos de entrada. Através da nossa avaliação técnica, diagnosticamos o estado do cepo, tábua harmônica e mecanismo para dizer se o investimento na restauração compensa.'
  },
  {
    q: 'O piano está "duro" ou irregular ao tocar. O problema é a afinação?',
    a: 'Não. A afinação ajusta apenas a tensão e o som das cordas. Teclas duras, lentas ou irregulares indicam a necessidade de regulagem do mecanismo do piano (ajuste fino de alavancas, feltros e molas) ou substituição de peças gastas.'
  },
  {
    q: 'Como proteger meu piano da maresia e umidade no Rio de Janeiro?',
    a: 'A alta umidade afeta as partes de madeira e feltro, deixando as teclas lentas e desafinando o piano rapidamente. Recomendamos não colocar o piano próximo a janelas, usar capas protetoras específicas e, em casos crônicos, a instalação de um sistema de controle de umidade interno (como o Piano Life Saver).'
  },
  {
    q: 'Vocês fazem avaliação técnica antes da compra de um piano usado?',
    a: 'Com certeza. Comprar um piano usado sem avaliação é um grande risco, pois defeitos estruturais (como rachaduras no cepo) podem não ser óbvios. Agendamos a vistoria e emitimos um laudo completo para você comprar com segurança.'
  },
  {
    q: 'Quais regiões do Rio de Janeiro vocês atendem?',
    a: 'Realizamos afinação e conserto de pianos em toda a região metropolitana do Rio de Janeiro (Zona Sul, Zona Norte, Zona Oeste, Barra da Tijuca, Niterói e Baixada Fluminense). Para outras cidades do estado, atendemos sob consulta prévia.'
  }
];

const QASection = () => {
  const [openIdx, setOpenIdx] = useState(null);
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.2 });

  const handleToggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const whatsappMessage = encodeURIComponent(
    'Olá! Visitei o site da Gomes Tuner e gostaria de agendar uma afinação para o meu piano.'
  );

  // Geração automática do Schema.org para FAQPage (SEO)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <section ref={ref} style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px 20px 60px',
        maxWidth: '800px',
        margin: '0 auto',
        opacity: isIntersecting ? 1 : 0,
        transform: isIntersecting ? 'translateY(0)' : 'translateY(40px)',
        transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      }} id="faq">
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <h2 style={{ fontSize: '2.4rem', marginBottom: '10px' }}>Blog e Dúvidas <span style={{ color: 'var(--color-bronze)' }}>Comuns</span></h2>
          <p style={{ color: 'var(--color-ivory)', opacity: 0.7, fontSize: '1rem', lineHeight: '1.6' }}>
            Dicas essenciais e respostas sobre afinação, restauração e cuidados com seu instrumento.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                style={{ 
                  background: isOpen ? 'rgba(197, 160, 89, 0.08)' : 'rgba(30, 30, 30, 0.5)',
                  border: isOpen ? '1px solid var(--color-bronze)' : '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <button 
                  onClick={() => handleToggle(idx)} 
                  style={{ 
                    width: '100%', 
                    padding: '18px 20px', 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    fontWeight: '600',
                    color: isOpen ? 'var(--color-bronze)' : 'var(--color-ivory)',
                    textAlign: 'left',
                    fontSize: '1.05rem',
                    lineHeight: '1.4'
                  }}
                >
                  {faq.q}
                  <span style={{ fontSize: '1.5rem', fontWeight: '300', marginLeft: '15px', color: 'var(--color-bronze)' }}>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                
                <div style={{ 
                  maxHeight: isOpen ? '300px' : '0', 
                  padding: isOpen ? '0 20px 20px 20px' : '0 20px',
                  opacity: isOpen ? 1 : 0,
                  transition: 'all 0.3s ease',
                  color: 'var(--color-ivory)'
                }}>
                  <p style={{ margin: 0, opacity: 0.85, lineHeight: '1.7', fontSize: '1rem' }}>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA — Dúvidas? Fale conosco */}
        <div style={{ textAlign: 'center', marginTop: '45px' }}>
          <p style={{ color: 'var(--color-ivory)', opacity: 0.5, fontSize: '0.95rem', marginBottom: '14px' }}>
            O problema do seu piano não está na lista?
          </p>
          <a 
            href={`https://wa.me/5521998841406?text=${whatsappMessage}`}
            target="_blank" 
            rel="noreferrer"
          >
            <button 
              className="btn-primary"
              style={{ 
                padding: '14px 32px', 
                fontSize: '1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              💬 Agende sua afinação
            </button>
          </a>
        </div>
      </section>
    </>
  );
};

export default QASection;
