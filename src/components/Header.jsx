function Header() {
  return (
    <header style={{
      background: 'linear-gradient(160deg, #e8f5e0 0%, #fef9ee 50%, #e0f2fc 100%)',
      padding: '80px 20px',
      textAlign: 'center',
    }}>

      <div style={{
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        border: '4px solid #2d6a2d',
        overflow: 'hidden',
        margin: '0 auto 1.5rem'
      }}>
        <img src="/eu.jpeg" alt="Gustavo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      <span style={{
        display: 'inline-block',
        background: '#2d6a2d',
        color: '#fff',
        fontSize: '12px',
        fontWeight: '600',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        padding: '4px 14px',
        borderRadius: '20px',
        marginBottom: '1rem'
      }}>
        Portfólio Pessoal
      </span>

      <h1 style={{
        fontSize: 'clamp(2rem, 6vw, 3.5rem)',
        fontWeight: '800',
        lineHeight: '1.1',
        marginBottom: '1rem',
        color: '#1a2418'
      }}>
        Gustavo —{' '}
        <span style={{ color: '#4a9e4a' }}>Dev do Campo</span>
      </h1>

      <p style={{
        fontSize: '1.1rem',
        color: '#5a6b55',
        maxWidth: '520px',
        margin: '0 auto 2rem'
      }}>
        Estudante de ADS e Técnico em Informática pelo IFRO. Cultivo tecnologia
        e melancia com a mesma dedicação.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
        <span style={{ background: '#d4edda', color: '#2d6a2d', border: '1.5px solid #b2d8b2', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '500' }}>
          🎓 ADS — Análise e Dev. de Sistemas
        </span>
        <span style={{ background: '#fef0e0', color: '#7a4f2d', border: '1.5px solid #e0c0a0', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '500' }}>
          🌽 Cultivo de Milho & Mandioca
        </span>
        <span style={{ background: '#e0f2fc', color: '#1a6fa0', border: '1.5px solid #a8d4ee', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '500' }}>
          💻 Desenvolvimento Web
        </span>
        <span style={{ background: '#fff3b0', color: '#7a5f00', border: '1.5px solid #f0d060', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '500' }}>
          🍉 Produtor de Melancia
        </span>
      </div>

    </header>
  )
}

export default Header