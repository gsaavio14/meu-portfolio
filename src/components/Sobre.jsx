import { useState } from 'react'

function Sobre() {
  const [imagemAberta, setImagemAberta] = useState(null)

  return (
    <section style={{ marginBottom: '60px' }}>

      <p style={{
        color: '#4a9e4a',
        fontWeight: '600',
        fontSize: '11px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        marginBottom: '0.5rem'
      }}>
        Quem sou eu
      </p>

      <h2 style={{
        fontSize: '2rem',
        fontWeight: '800',
        marginBottom: '1.5rem'
      }}>
        Tecnologia com raízes na terra
      </h2>

      <div style={{
        background: '#2d6a2d',
        borderRadius: '16px',
        padding: '1.5rem',
        color: '#fff',
        marginBottom: '1rem'
      }}>
        <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>👋</div>

        <h3 style={{ color: '#fff', marginBottom: '0.4rem' }}>
          Olá! Meu nome é Gustavo.
        </h3>

        <p style={{
          color: 'rgba(255,255,255,0.88)',
          fontSize: '0.9rem'
        }}>
          Sou estudante de Análise e Desenvolvimento de Sistemas e formado em Técnico em
          Informática pelo IFRO. Sou cidadão ítalo-brasileiro, possuo conhecimentos básicos
          de inglês e fluência em italiano. Busco unir tecnologia e agricultura através de
          soluções simples que auxiliem produtores rurais.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        marginBottom: '1rem'
      }}>

        <div style={{
          background: '#fff',
          border: '1px solid #d0e0c8',
          borderRadius: '16px',
          padding: '1.5rem'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🎓</div>

          <h3>Formação</h3>

          <ul style={{
            paddingLeft: '18px',
            fontSize: '0.9rem',
            color: '#5a6b55',
            marginTop: '0.4rem'
          }}>
            <li>ADS (cursando) - IFRO</li>
            <li>Técnico em Informática – IFRO</li>
            <li>Medalhista da OBMEP</li>
          </ul>
        </div>

        <div style={{
          background: '#fff',
          border: '1px solid #d0e0c8',
          borderRadius: '16px',
          padding: '1.5rem'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>💻</div>

          <h3>Habilidades</h3>

          <ul style={{
            paddingLeft: '18px',
            fontSize: '0.9rem',
            color: '#5a6b55',
            marginTop: '0.4rem'
          }}>
            <li>HTML & CSS</li>
            <li>JavaScript</li>
            <li>React (iniciante)</li>
            <li>SQL • Git & GitHub</li>
            <li>Inglês Básico • Italiano Fluente</li>
          </ul>
        </div>

      </div>

      <p style={{
        color: '#4a9e4a',
        fontWeight: '600',
        fontSize: '11px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        margin: '2rem 0 1rem'
      }}>
        Fotos da minha produção no sítio, conciliando meu curso de ADS com o cultivo.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '10px'
      }}>

        <img
          src="/melancia.jpeg"
          alt="Melancia"
          onClick={() => setImagemAberta('/melancia.jpeg')}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: '0.3s'
          }}
        />

        <img
          src="/melancia2.jpeg"
          alt="Melancia"
          onClick={() => setImagemAberta('/melancia2.jpeg')}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: '0.3s'
          }}
        />

        <img
          src="/milho.jpeg"
          alt="Milho"
          onClick={() => setImagemAberta('/milho.jpeg')}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: '0.3s'
          }}
        />

        <img
          src="/abacaxi.jpeg"
          alt="Abacaxi"
          onClick={() => setImagemAberta('/abacaxi.jpeg')}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: '0.3s'
          }}
        />

      </div>

      {imagemAberta && (
        <div
          onClick={() => setImagemAberta(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999
          }}
        >
          <img
            src={imagemAberta}
            alt="Imagem ampliada"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '90%',
              maxHeight: '90%',
              borderRadius: '16px',
              boxShadow: '0 0 30px rgba(0,0,0,0.5)'
            }}
          />
        </div>
      )}

    </section>
  )
}

export default Sobre