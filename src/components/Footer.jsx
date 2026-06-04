function Footer() {
  return (
    <footer
      style={{
        textAlign: 'center',
        padding: '3rem 2rem',
        borderTop: '1px solid #d0e0c8',
        marginTop: '50px',
        color: '#5a6b55'
      }}
    >
      <h3
        style={{
          color: '#2d6a2d',
          marginBottom: '10px'
        }}
      >
        Contato e Projetos
      </h3>

      <p style={{ marginBottom: '20px' }}>
        Conheça meus projetos desenvolvidos durante minha formação em ADS e Técnico em Informática.
      </p>

      <a
        href="https://github.com/gsaavio14"
        target="_blank"
        rel="noreferrer"
        style={{
          display: 'inline-block',
          background: '#2d6a2d',
          color: '#fff',
          padding: '12px 24px',
          borderRadius: '12px',
          textDecoration: 'none',
          fontWeight: '600',
          marginBottom: '25px'
        }}
      >
        Acessar GitHub 🚀
      </a>

      <div
        style={{
          maxWidth: '500px',
          margin: '0 auto 25px',
          padding: '20px',
          background: '#f4fbf1',
          borderRadius: '12px',
          border: '1px solid #d0e0c8'
        }}
      >
        <h4
          style={{
            color: '#2d6a2d',
            marginBottom: '10px'
          }}
        >
          🍉 Produção Rural
        </h4>

        <p style={{ marginBottom: '10px' }}>
          Além da tecnologia, também atuo na produção agrícola familiar.
        </p>

        <p style={{ marginBottom: '10px' }}>
          Produção de melancia, milho, mandioca, alface e outras culturas.
        </p>

        <p>
          📞 Contato para compras:
          <br />
          <strong>(69) 99950-7690</strong>
        </p>
      </div>

      <p style={{ fontSize: '0.85rem' }}>
        Desenvolvido por Gustavo Sávio • ADS • IFRO 🌱
      </p>
    </footer>
  )
}

export default Footer