import { useState } from 'react'

const projetos = [
  {
    emoji: '💧',
    bg: '#d4edda',
    title: 'Sistema de Controle de Irrigação',
    desc: 'Aplicação simples para registrar horários de irrigação e quantidade de água utilizada em diferentes culturas.',
    detalhe: 'Este sistema foi desenvolvido para ajudar pequenos agricultores a registrar quando e quanto irrigaram cada cultura. A ideia surgiu da necessidade real do meu sítio, onde preciso controlar a quantidade de água usada na produção de melancia e alface. O sistema permite cadastrar culturas, horários e volume de água, ajudando a economizar recursos e melhorar a produção.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    tagColor: '#2d6a2d',
    tagBg: '#d4edda'
  },
  {
    emoji: '🍉',
    bg: '#fef0e0',
    title: 'Controle de Produção de Melancia',
    desc: 'Sistema para registrar plantios, colheitas e produtividade por área cultivada.',
    detalhe: 'Aplicação criada para controlar toda a produção de melancia do sítio. É possível registrar a data do plantio, área plantada, data da colheita e quantidade produzida. Com esses dados é possível calcular a produtividade por hectare e planejar melhor as próximas safras.',
    tags: ['HTML', 'CSS', 'SQL'],
    tagColor: '#7a4f2d',
    tagBg: '#fef0e0'
  },
  {
    emoji: '🌱',
    bg: '#e0f2fc',
    title: 'Calculadora de Adubação',
    desc: 'Ferramenta que realiza cálculos básicos de fertilizantes e quantidades por hectare.',
    detalhe: 'Ferramenta simples que auxilia o agricultor a calcular a quantidade de fertilizante necessária para uma determinada área. Basta informar o tipo de cultura, a área em hectares e o sistema calcula automaticamente a quantidade de adubo necessária, evitando desperdício e reduzindo custos.',
    tags: ['JavaScript'],
    tagColor: '#1a6fa0',
    tagBg: '#e0f2fc'
  },
  {
    emoji: '📋',
    bg: '#fff3b0',
    title: 'Registro de Vendas Agrícolas',
    desc: 'Aplicação para controle de vendas de produtos agrícolas e geração de relatórios simples.',
    detalhe: 'Sistema para registrar as vendas dos produtos do sítio, como melancia, milho e mandioca. Permite cadastrar cliente, produto, quantidade e valor da venda. Gera relatórios simples para acompanhar o faturamento mensal e identificar quais produtos têm maior saída.',
    tags: ['React', 'SQL'],
    tagColor: '#7a5f00',
    tagBg: '#fff3b0'
  },
]

export default function Projetos() {
  const [modalAberto, setModalAberto] = useState(null)

  return (
    <section style={{ marginBottom: '60px' }}>

      <p style={{ color: '#4a9e4a', fontWeight: '600', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
        O que já criei
      </p>
      <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem' }}>
        Projetos em desenvolvimento
      </h2>
      <p
  style={{
    color: '#5a6b55',
    lineHeight: '1.8',
    marginBottom: '2rem',
    maxWidth: '850px'
  }}
>
  Todos os projetos apresentados neste portfólio foram desenvolvidos
  exclusivamente para atender necessidades da minha propriedade rural.
  As ideias surgiram de desafios reais encontrados no cultivo de
  melancia, milho, mandioca, alface e outras culturas, buscando aplicar
  conhecimentos de tecnologia para melhorar o controle da irrigação,
  produtividade, adubação e gestão das atividades agrícolas familiares.
</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
        {projetos.map((p) => (
          <div
            key={p.title}
            onClick={() => setModalAberto(p)}
            style={{ background: '#fff', border: '1px solid #d0e0c8', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer' }}
          >
            <div style={{ background: p.bg, height: '110px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
              {p.emoji}
            </div>
            <div style={{ padding: '1.25rem' }}>
              <h3 style={{ marginBottom: '0.4rem' }}>{p.title}</h3>
              <p style={{ fontSize: '0.85rem', color: '#5a6b55', marginBottom: '0.75rem' }}>{p.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {p.tags.map((tag) => (
                  <span key={tag} style={{ background: p.tagBg, color: p.tagColor, fontSize: '11px', padding: '3px 9px', borderRadius: '20px', fontWeight: '500' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalAberto && (
        <div
          onClick={() => setModalAberto(null)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: '20px' }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: '#fff', borderRadius: '16px', padding: '2rem', maxWidth: '500px', width: '100%' }}
          >
            <div style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '1rem' }}>{modalAberto.emoji}</div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', textAlign: 'center' }}>{modalAberto.title}</h3>
            <p style={{ color: '#5a6b55', lineHeight: '1.8', marginBottom: '1.5rem' }}>{modalAberto.detalhe}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.5rem' }}>
              {modalAberto.tags.map((tag) => (
                <span key={tag} style={{ background: modalAberto.tagBg, color: modalAberto.tagColor, fontSize: '11px', padding: '3px 9px', borderRadius: '20px', fontWeight: '500' }}>
                  {tag}
                </span>
              ))}
            </div>
            <button
              onClick={() => setModalAberto(null)}
              style={{ width: '100%', padding: '10px', background: '#2d6a2d', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '1rem', cursor: 'pointer' }}
            >
              Fechar
            </button>
          </div>
        </div>
      )}

    </section>
  )
}