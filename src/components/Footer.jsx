import React from 'react';

const Footer = () => {
  return (
    <footer style={{ background: '#0a0a0a', padding: '60px 20px 20px', borderTop: '1px solid rgba(255,255,255,0.05)' }} id="contato">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
        
        <div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--color-ivory)', marginBottom: '20px' }}>
            Gomes<span style={{ color: 'var(--color-bronze)' }}>Tuner</span>
          </h3>
          <p style={{ color: 'var(--color-ivory)', opacity: 0.7, maxWidth: '300px' }}>
            Transformando pormenores mecânicos em pura sensibilidade sonora. Especialista em afinação e restauração acústica de pianos.
          </p>
        </div>

        <div>
           <h4 style={{ color: 'var(--color-bronze)', marginBottom: '20px', fontSize: '1.2rem' }}>Contato e Agendamentos</h4>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
             <p style={{ color: 'var(--color-ivory)', opacity: 0.8 }}>📱 WhatsApp: (21) 99884-1406</p>
             <p style={{ color: 'var(--color-ivory)', opacity: 0.8 }}>📧 E-mail: gomestuner@gmail.com</p>
             <p style={{ color: 'var(--color-ivory)', opacity: 0.8 }}>📸 Instagram: @gomestuner</p>
             <p style={{ color: 'var(--color-ivory)', opacity: 0.8 }}>📍 Atendimento a domicílio - RJ e região metropolitana</p>
             <p style={{ color: 'var(--color-bronze)', marginTop: '10px', fontSize: '0.9rem' }}>🕒 Atendimento exclusivamente com hora marcada</p>
           </div>
        </div>

      </div>

      <div style={{ textAlign: 'center', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', color: 'var(--color-ivory)', opacity: 0.5, fontSize: '0.85rem' }}>
        <p>&copy; {new Date().getFullYear()} Gomes Tuner. Todos os direitos reservados. | Site redesenhado com foco na excelência.</p>
      </div>
    </footer>
  );
};

export default Footer;
