'use client';

import React, { useState, useEffect, useMemo } from 'react';

const IMAGES = {
  img01: '/produtos/01.jpg',
  img02: '/produtos/02.jpg',
  img03: '/produtos/03.jpg',
  img04: '/produtos/04.jpg',
  img05: '/produtos/05.jpg',
  img06: '/produtos/06.jpg',
  img07: '/produtos/07.jpg',
  img08: '/produtos/08.jpg',
  img09: '/produtos/09.jpg',
  img10: '/produtos/10.jpg',
  img11: '/produtos/11.jpg',
  img12: '/produtos/12.jpg',
  img13: '/produtos/13.jpg',
  img14: '/produtos/14.jpg',
  img15: '/produtos/15.jpg',
  img16: '/produtos/16.jpg',
  img17: '/produtos/17.jpg',
  img18: '/produtos/18.jpg',
  img19: '/produtos/19.jpg',
  img20: '/produtos/20.jpg',
  img21: '/produtos/21.jpg',
};

const COLORS = {
  bg: '#F5F2EC',
  bgSoft: '#EDE8DD',
  bgCard: '#FFFFFF',
  bgDark: '#1A1A1A',
  sage: '#9EA08E',
  sageDark: '#7A7C6C',
  sageSoft: '#E8EAE0',
  black: '#1A1A1A',
  blackSoft: '#2D2D2D',
  gold: '#C4A55A',
  goldDeep: '#A08840',
  textMuted: '#6B6860',
  textSoft: '#8C8880',
  border: '#DDD8CC',
  borderSoft: '#E8E4D8',
  green: '#25D366',
};

const PRODUCTS = [
  // SANDÁLIAS
  { id: 1,  name: 'Dedeira Dourada',    desc: 'Sandália dourada com pedras nobres na tira, sofisticação nos detalhes',        price: 219.90, image: IMAGES.img01, category: 'sandalia',  range: 'acima-200', details: ['Couro dourado metalizado', 'Pedras nobres na tira', 'Salto médio elegante', 'Acabamento premium'] },
  { id: 2,  name: 'Madre Argola',       desc: 'Sandália marrom salto bloco com argola dourada oversized, design statement',   price: 229.90, image: IMAGES.img04, category: 'sandalia',  range: 'acima-200', details: ['Couro marrom premium', 'Argola dourada oversized', 'Salto bloco estável', 'Fivela dourada'] },
  { id: 3,  name: 'Madre Pedras',       desc: 'Sandália com pedras douradas na tira, disponível em off-white e dourada',      price: 219.90, image: IMAGES.img05, category: 'sandalia',  range: 'acima-200', details: ['Pedras douradas na tira', 'Off-white ou dourada', 'Salto médio confortável', 'Palmilha anatômica'] },
  { id: 4,  name: 'Salto Fino Glam',    desc: 'Sandália salto fino bico fino dourada ou bronzer, para ocasiões inesquecíveis',price: 229.90, image: IMAGES.img06, category: 'sandalia',  range: 'acima-200', details: ['Salto fino dourado', 'Bico fino elegante', 'Dourada ou Bronzer', 'Para momentos especiais'] },
  { id: 5,  name: 'Scarpin Clássico',   desc: 'Scarpin off-white com bico preto verniz, inspiração clássica atemporal',       price: 249.90, image: IMAGES.img07, category: 'sapatilha', range: 'acima-200', details: ['Off-white com bico preto', 'Detalhe dourado', 'Salto médio quadrado', 'Clássico atemporal'] },
  { id: 6,  name: 'Madre Retangular',   desc: 'Sandália dourada Madre com pedras retangulares, peça statement única',         price: null,   image: IMAGES.img16, category: 'sandalia',  range: 'acima-200', details: ['Dourada premium', 'Pedras retangulares', 'Múltiplas tiras', 'Salto médio bloco'] },
  { id: 7,  name: 'Metalizada Bloco',   desc: 'Sandália metalizada salto bloco, prata ou dourada, visual moderno e clean',    price: null,   image: IMAGES.img09, category: 'sandalia',  range: '130-200',   details: ['Salto bloco sólido', 'Prata ou dourado', 'Tira única tornozelo', 'Visual clean moderno'] },
  { id: 8,  name: 'Via Uno Pedra',      desc: 'Sandália nude Via Uno com pedra dourada, elegância discreta',                  price: 159.90, image: IMAGES.img10, category: 'sandalia',  range: '130-200',   details: ['Couro nude', 'Pedra dourada na tira', 'Salto bloco médio', 'Extremamente confortável'] },
  { id: 9,  name: 'Via Uno Tiras',      desc: 'Sandália nude tiras cruzadas Via Uno com detalhe dourado',                     price: 169.90, image: IMAGES.img10, category: 'sandalia',  range: '130-200',   details: ['Couro nude', 'Tiras cruzadas', 'Detalhe dourado', 'Salto bloco médio'] },
  { id: 10, name: 'Tiras Metalizadas',  desc: 'Sandália tiras cruzadas delicadas, prata ou dourada, minimalismo sofisticado', price: 159.90, image: IMAGES.img11, category: 'sandalia',  range: '130-200',   details: ['Tiras cruzadas finas', 'Prata ou dourada', 'Salto bloco', 'Design minimalista'] },

  // RASTEIRAS
  { id: 11, name: 'Beira Rio Boho',     desc: 'Chinelo plataforma com pedras cristal, estilo boho chique moderno',            price: null,   image: IMAGES.img03, category: 'rasteira',  range: '130-200',   details: ['Plataforma estilo raffia', 'Pedras cristal douradas', '3 opções de cor', 'Estilo boho chique'] },
  { id: 12, name: 'Dakota Tachas',      desc: 'Rasteira dourada Dakota com tachas geométricas, estilo rock chique',           price: 149.90, image: IMAGES.img13, category: 'rasteira',  range: '130-200',   details: ['Couro dourado metalizado', 'Tachas geométricas', 'Bico quadrado', 'Fundo escuro contrastante'] },
  { id: 13, name: 'Di Valentini Strass',desc: 'Rasteira champagne Di Valentini com tira de strass brilhante',                 price: null,   image: IMAGES.img15, category: 'rasteira',  range: '130-200',   details: ['Tom champagne', 'Tira de strass', 'Salto kitten sutil', 'Ultra feminina'] },
  { id: 14, name: 'Skazzo Cruze',       desc: 'Rasteira tiras cruzadas com pedras azuis, caramelo ou dourada',                price: 89.90,  image: IMAGES.img17, category: 'rasteira',  range: 'ate-130',   details: ['Tiras cruzadas em X', 'Pedras azuis decorativas', 'Caramelo ou dourada', 'Estilosa e confortável'] },
  { id: 15, name: 'Moleca Slide',       desc: 'Slide Moleca clássico com detalhe metálico, dourado, off-white ou preto',      price: null,   image: IMAGES.img20, category: 'rasteira',  range: 'ate-130',   details: ['Tira larga confortável', 'Detalhe metálico', '3 opções de cor', 'Conforto garantido'] },
  { id: 16, name: 'Strass Flip',        desc: 'Rasteira com tira de strass brilhante, preta ou off-white',                    price: null,   image: IMAGES.img21, category: 'rasteira',  range: 'ate-130',   details: ['Tira de strass', 'Bico quadrado moderno', 'Preta ou off-white', 'Para o dia a dia'] },

  // SNEAKERS
  { id: 17, name: 'Sneaker Samba',      desc: 'Tênis estilo Samba retrô, marrom/off-white ou branco/preto',                   price: null,   image: IMAGES.img08, category: 'sneaker',   range: '130-200',   details: ['Estilo Samba retrô', 'Sola translúcida caramelo', 'Marrom ou branco', 'Versátil e fashion'] },
  { id: 18, name: 'Street Caramelo',    desc: 'Sneaker Street design retrô caramelo ou chocolate, trendy',                    price: null,   image: IMAGES.img14, category: 'sneaker',   range: '130-200',   details: ['Design retrô street', 'Sola gomada caramelo', 'Caramelo ou chocolate', 'Na moda'] },

  // SAPATILHAS & LOAFERS
  { id: 19, name: 'Sapatilha Matelassê',desc: 'Sapatilha bico quadrado chocolate matelassê com detalhe dourado',              price: null,   image: IMAGES.img18, category: 'sapatilha', range: 'ate-130',   details: ['Matelassê chocolate', 'Detalhe dourado no bico', 'Bico quadrado', 'Super confortável'] },
  { id: 20, name: 'Sapatilha Laço',     desc: 'Sapatilha bico fino chocolate com laço e pingente dourado delicado',           price: null,   image: IMAGES.img19, category: 'sapatilha', range: 'ate-130',   details: ['Matelassê chocolate', 'Laço com pingente dourado', 'Bico fino', 'Delicada e elegante'] },
  { id: 21, name: 'Loafer Corrente',    desc: 'Loafer marrom ou preto com corrente dourada, clássico moderno',                price: null,   image: IMAGES.img12, category: 'sapatilha', range: '130-200',   details: ['Couro premium', 'Corrente dourada', 'Marrom ou preto', 'Plataforma sutil'] },

  // BOLSAS
  { id: 22, name: 'Bolsa Saddle Dakota',desc: 'Bolsa saddle bag Dakota preta, marrom ou creme — o complemento perfeito',      price: 219.90, image: IMAGES.img02, category: 'bolsa',     range: 'acima-200', details: ['Estilo saddle bag', 'Preta, marrom ou creme', 'Fecho dourado Dakota', 'Alça transversal'] },
];

const CATEGORIES_MAP = {
  sandalia:  { label: 'Sandália',   desc: 'Saltos e tiras',      icon: '👠' },
  rasteira:  { label: 'Rasteira',   desc: 'Conforto e estilo',   icon: '🩴' },
  sneaker:   { label: 'Tênis',      desc: 'Casual e fashion',    icon: '👟' },
  sapatilha: { label: 'Sapatilha',  desc: 'Clássico feminino',   icon: '🥿' },
  bolsa:     { label: 'Bolsa',      desc: 'Para completar',      icon: '👜' },
};

const RANGES_MAP = {
  'ate-130':   { label: 'Até R$ 130',    desc: 'Presente fofo' },
  '130-200':   { label: 'R$ 130–200',    desc: 'Presente especial' },
  'acima-200': { label: 'Acima R$ 200',  desc: 'Presente inesquecível' },
};

const WHATSAPP_NUMBER = '553399033233';

const formatPrice = (p) => p === null ? 'Consultar' : `R$ ${p.toFixed(2).replace('.', ',')}`;

function useCountdown(targetDate) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) { setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return time;
}

function TopBar() {
  const target = useMemo(() => new Date('2026-06-12T00:00:00-03:00'), []);
  const t = useCountdown(target);
  return (
    <div style={{
      background: COLORS.sage,
      padding: '10px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 11,
      letterSpacing: '0.1em',
      color: 'rgba(255,255,255,0.92)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <span style={{ opacity: 0.8 }}>♥</span>
      <span style={{ opacity: 0.75 }}>FALTAM</span>
      <span style={{ color: '#fff', fontWeight: 600 }}>
        {String(t.days).padStart(2,'0')}D · {String(t.hours).padStart(2,'0')}H · {String(t.minutes).padStart(2,'0')}M
      </span>
      <span style={{ opacity: 0.75 }}>· DIA DOS NAMORADOS</span>
    </div>
  );
}

function Header({ greeting = 'Edição Especial' }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 24px 8px',
    }}>
      <span style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 24,
        color: COLORS.black,
        fontWeight: 700,
        letterSpacing: '0.12em',
      }}>ZOOM</span>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 12px',
        background: COLORS.bgCard,
        borderRadius: 100,
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
        color: COLORS.black,
        fontWeight: 500,
        border: `1px solid ${COLORS.borderSoft}`,
      }}>
        <span style={{ color: COLORS.sage }}>♥</span>
        {greeting}
      </div>
    </div>
  );
}

function HomeScreen({ onStart, onUrgent, onBrowse }) {
  return (
    <div style={{ padding: '0 0 40px' }}>
      <Header greeting="Coleção 2026" />

      <div style={{ padding: '32px 24px 0' }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 46,
          lineHeight: 0.98,
          color: COLORS.black,
          margin: 0,
          fontWeight: 700,
          letterSpacing: '-0.025em',
        }}>
          O presente<br/>
          <span style={{ fontStyle: 'italic', fontWeight: 400 }}>perfeito</span><br/>
          para ela.
        </h1>

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 15,
          color: COLORS.textMuted,
          marginTop: 18,
          marginBottom: 28,
          lineHeight: 1.55,
          maxWidth: 340,
        }}>
          Surpreenda quem você ama com calçados e acessórios selecionados especialmente para o Dia dos Namorados.
        </p>
      </div>

      <div style={{ padding: '0 24px' }}>
        <div style={{
          background: COLORS.bgDark,
          borderRadius: 24,
          padding: '28px 24px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: -20,
            right: -30,
            width: 180,
            height: 4,
            background: COLORS.sage,
            transform: 'rotate(-25deg)',
            opacity: 0.8,
          }} />

          <div style={{
            display: 'inline-block',
            border: `1px solid ${COLORS.sage}`,
            color: COLORS.sage,
            padding: '5px 12px',
            borderRadius: 100,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.2em',
            marginBottom: 16,
            fontWeight: 600,
            textTransform: 'uppercase',
          }}>
            Curadoria exclusiva
          </div>

          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 24,
            color: COLORS.bg,
            fontWeight: 600,
            lineHeight: 1.2,
            marginBottom: 6,
          }}>
            22 peças selecionadas<br/>
            <span style={{ fontStyle: 'italic', color: COLORS.sage }}>pra surpreender</span>
          </div>

          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            color: 'rgba(255,255,255,0.6)',
            marginBottom: 20,
          }}>
            Sandálias · Rasteiras · Tênis · Bolsas
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 8,
          }}>
            {[1, 4, 17, 14].map(id => {
              const p = PRODUCTS.find(x => x.id === id);
              return (
                <div key={id} style={{
                  aspectRatio: '1',
                  background: COLORS.bgSoft,
                  borderRadius: 10,
                  overflow: 'hidden',
                }}>
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 24px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button
          onClick={onStart}
          style={{
            padding: '18px 24px',
            background: COLORS.sage,
            border: 'none',
            borderRadius: 14,
            fontFamily: "'Inter', sans-serif",
            fontSize: 15,
            fontWeight: 700,
            color: '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: `0 8px 24px rgba(158,160,142,0.35)`,
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
          }}
          onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
          onMouseUp={e => e.currentTarget.style.transform = ''}
        >
          Encontrar o presente
          <span style={{ fontSize: 16 }}>→</span>
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button
            onClick={onBrowse}
            style={{
              padding: '14px 16px',
              background: COLORS.bgCard,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 14,
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              color: COLORS.black,
              cursor: 'pointer',
              letterSpacing: '0.02em',
            }}
          >
            👁 Ver tudo
          </button>
          <button
            onClick={onUrgent}
            style={{
              padding: '14px 16px',
              background: COLORS.bgCard,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 14,
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              color: COLORS.black,
              cursor: 'pointer',
              letterSpacing: '0.02em',
            }}
          >
            <span style={{ color: COLORS.sage }}>⚡</span> Até R$130
          </button>
        </div>
      </div>

      <div style={{
        padding: '28px 24px 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 8,
      }}>
        {[
          { icon: '✦', title: 'Marcas', sub: 'selecionadas' },
          { icon: '♥', title: 'Embalagem', sub: 'presente' },
          { icon: '✈', title: 'Entrega', sub: 'na data' },
        ].map((f, i) => (
          <div key={i} style={{
            background: COLORS.bgCard,
            border: `1px solid ${COLORS.borderSoft}`,
            borderRadius: 12,
            padding: '14px 8px',
            textAlign: 'center',
          }}>
            <div style={{ color: COLORS.sage, fontSize: 16, marginBottom: 4 }}>{f.icon}</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 700, color: COLORS.black, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{f.title}</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: COLORS.textMuted }}>{f.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepIndicator({ current, total }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center', marginBottom: 24 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          width: i === current ? 32 : 8,
          height: 6,
          background: i <= current ? COLORS.sage : COLORS.border,
          borderRadius: 100,
          transition: 'all 0.3s',
        }} />
      ))}
      <span style={{
        marginLeft: 10,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10,
        letterSpacing: '0.15em',
        color: COLORS.textMuted,
        fontWeight: 600,
      }}>
        {current + 1}/{total}
      </span>
    </div>
  );
}

function OptionCard({ selected, onClick, label, desc, emoji }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '20px 16px',
        background: selected ? COLORS.bgDark : COLORS.bgCard,
        border: selected ? `2px solid ${COLORS.bgDark}` : `1.5px solid ${COLORS.border}`,
        borderRadius: 16,
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 0.2s',
        minHeight: 110,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 8,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {selected && (
        <div style={{
          position: 'absolute',
          top: -10,
          right: -15,
          width: 80,
          height: 3,
          background: COLORS.sage,
          transform: 'rotate(-25deg)',
        }} />
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {emoji && (
          <div style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            background: selected ? 'rgba(255,255,255,0.1)' : COLORS.bgSoft,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
          }}>{emoji}</div>
        )}
        {selected && (
          <div style={{
            width: 22,
            height: 22,
            borderRadius: '50%',
            background: COLORS.sage,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: 12,
            fontWeight: 700,
          }}>✓</div>
        )}
      </div>

      <div>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 19,
          fontWeight: 700,
          color: selected ? COLORS.bg : COLORS.black,
          marginBottom: 2,
          letterSpacing: '-0.01em',
        }}>{label}</div>
        {desc && (
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            color: selected ? 'rgba(255,255,255,0.65)' : COLORS.textMuted,
          }}>{desc}</div>
        )}
      </div>
    </button>
  );
}

function QuizScreen({ step, totalSteps, title, subtitle, options, onSelect, onBack, value, emojiMap = {} }) {
  return (
    <div style={{ padding: '0 0 40px' }}>
      <Header greeting={`Passo ${step + 1}`} />

      <div style={{ padding: '20px 24px 0' }}>
        <button
          onClick={onBack}
          style={{
            background: 'transparent',
            border: 'none',
            color: COLORS.black,
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
            padding: 0,
            marginBottom: 20,
            opacity: 0.7,
          }}
        >← Voltar</button>

        <StepIndicator current={step} total={totalSteps} />

        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 34,
          color: COLORS.black,
          textAlign: 'center',
          margin: '0 0 6px',
          lineHeight: 1.1,
          fontWeight: 700,
          letterSpacing: '-0.025em',
        }}>{title}</h2>

        {subtitle && (
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            color: COLORS.textMuted,
            textAlign: 'center',
            margin: '0 0 28px',
            maxWidth: 320,
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.5,
          }}>{subtitle}</p>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {options.map(opt => (
            <OptionCard
              key={opt.key}
              selected={value === opt.key}
              onClick={() => onSelect(opt.key)}
              label={opt.label}
              desc={opt.desc}
              emoji={emojiMap[opt.key]}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ p, featured, onSelect, onWhatsApp }) {
  return (
    <div
      onClick={() => onSelect(p)}
      style={{
        background: COLORS.bgCard,
        border: `1.5px solid ${featured ? COLORS.sage : COLORS.border}`,
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        boxShadow: featured ? `0 8px 24px rgba(158,160,142,0.2)` : '0 2px 8px rgba(0,0,0,0.04)',
        cursor: 'pointer',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
      onMouseLeave={e => e.currentTarget.style.transform = ''}
    >
      {featured && (
        <div style={{
          position: 'absolute',
          top: 12,
          left: 12,
          background: COLORS.sage,
          color: '#fff',
          padding: '4px 10px',
          borderRadius: 4,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9,
          letterSpacing: '0.15em',
          fontWeight: 700,
          zIndex: 2,
          textTransform: 'uppercase',
        }}>★ Destaque</div>
      )}

      <div style={{
        width: '100%',
        aspectRatio: '1',
        background: COLORS.bgSoft,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{
          position: 'absolute',
          bottom: 10,
          right: 10,
          width: 28,
          height: 28,
          background: 'rgba(255,255,255,0.95)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: COLORS.black,
          fontSize: 12,
          fontWeight: 700,
          boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
        }}>⤢</div>
      </div>

      <div style={{ padding: '16px 18px 18px' }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9,
          letterSpacing: '0.2em',
          color: COLORS.textSoft,
          marginBottom: 6,
          textTransform: 'uppercase',
          fontWeight: 600,
        }}>
          {CATEGORIES_MAP[p.category]?.label || 'Zoom'}
        </div>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 17,
          color: COLORS.black,
          fontWeight: 600,
          lineHeight: 1.15,
          marginBottom: 6,
          letterSpacing: '-0.01em',
        }}>{p.name}</div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 11,
          color: COLORS.textMuted,
          lineHeight: 1.4,
          marginBottom: 12,
          minHeight: 30,
        }}>{p.desc}</div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: p.price === null ? 13 : 19,
            color: p.price === null ? COLORS.textMuted : COLORS.black,
            fontWeight: 700,
          }}>{formatPrice(p.price)}</div>
          <button
            onClick={(e) => { e.stopPropagation(); onWhatsApp(p); }}
            style={{
              background: COLORS.sage,
              color: '#fff',
              padding: '8px 14px',
              borderRadius: 8,
              border: 'none',
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
            }}
          >
            Quero →
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductDetailModal({ product, onClose, onWhatsApp }) {
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [product]);

  if (!product) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.7)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        animation: 'fadeIn 0.2s ease-out',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: COLORS.bg,
          width: '100%',
          maxWidth: 480,
          maxHeight: '92vh',
          borderRadius: '24px 24px 0 0',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div style={{ width: '100%', padding: '10px 0 4px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 44, height: 4, background: COLORS.border, borderRadius: 100 }} />
        </div>

        <div style={{
          padding: '8px 20px 12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.2em',
            color: COLORS.textMuted,
            fontWeight: 600,
          }}>
            ZOOM · #{String(product.id).padStart(3, '0')}
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32, height: 32, borderRadius: '50%',
              background: COLORS.bgCard, border: `1px solid ${COLORS.border}`,
              fontSize: 16, color: COLORS.black, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600,
            }}
          >✕</button>
        </div>

        <div style={{ overflowY: 'auto', flex: 1, paddingBottom: 20 }}>
          <div style={{ width: '100%', aspectRatio: '4/5', background: COLORS.bgSoft, overflow: 'hidden' }}>
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <div style={{ padding: '24px 24px 0' }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.25em',
              color: COLORS.sage,
              marginBottom: 8,
              textTransform: 'uppercase',
              fontWeight: 600,
            }}>
              {CATEGORIES_MAP[product.category]?.label || 'Zoom'}
            </div>

            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 30,
              color: COLORS.black,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              margin: '0 0 10px',
            }}>{product.name}</h2>

            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              color: COLORS.textMuted,
              lineHeight: 1.55,
              margin: '0 0 24px',
            }}>{product.desc}</p>

            {product.details && product.details.length > 0 && (
              <div style={{
                background: COLORS.bgCard,
                border: `1px solid ${COLORS.borderSoft}`,
                borderRadius: 14,
                padding: '18px 20px',
                marginBottom: 20,
              }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: '0.2em',
                  color: COLORS.textMuted,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}>◆ Detalhes</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {product.details.map((d, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      fontFamily: "'Inter', sans-serif", fontSize: 13, color: COLORS.black,
                    }}>
                      <span style={{ color: COLORS.sage, fontWeight: 700 }}>—</span>
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{
              background: COLORS.bgDark,
              borderRadius: 14,
              padding: '18px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 20,
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: 0, right: -10, width: 60, height: 3, background: COLORS.sage, transform: 'rotate(-25deg)' }} />
              <div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: '0.2em',
                  color: 'rgba(255,255,255,0.5)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  marginBottom: 2,
                }}>Investimento</div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: product.price === null ? 18 : 30,
                  color: COLORS.bg,
                  fontWeight: 700,
                }}>{formatPrice(product.price)}</div>
              </div>
              {product.price !== null && (
                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.55)',
                  textAlign: 'right',
                  lineHeight: 1.3,
                }}>
                  ou parcelado<br/>no cartão
                </div>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
              {[
                { icon: '✦', title: 'Entrega', sub: 'até 12/06' },
                { icon: '♥', title: 'Embalagem', sub: 'presente grátis' },
              ].map((s, i) => (
                <div key={i} style={{
                  background: COLORS.bgCard, border: `1px solid ${COLORS.borderSoft}`,
                  borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <div style={{ fontSize: 18, color: COLORS.sage }}>{s.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 700, color: COLORS.black, textTransform: 'uppercase', letterSpacing: '0.03em' }}>{s.title}</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: COLORS.textMuted }}>{s.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          padding: '16px 24px 24px',
          background: COLORS.bg,
          borderTop: `1px solid ${COLORS.borderSoft}`,
          display: 'flex',
          gap: 10,
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '14px 20px', background: COLORS.bgCard,
              border: `1.5px solid ${COLORS.border}`, borderRadius: 100,
              fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600,
              color: COLORS.black, cursor: 'pointer',
            }}
          >Voltar</button>
          <button
            onClick={() => onWhatsApp(product)}
            style={{
              flex: 1, padding: '14px 20px', background: COLORS.green,
              border: 'none', borderRadius: 100,
              fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 700,
              color: '#fff', cursor: 'pointer',
              boxShadow: '0 6px 16px rgba(37,211,102,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
          >
            💬 Quero esse — falar agora
          </button>
        </div>
      </div>
    </div>
  );
}

function ResultScreen({ filters, onBack, onRestart, mode = 'curadoria', onSelectProduct }) {
  const matches = useMemo(() => {
    if (mode === 'urgente') {
      return PRODUCTS.filter(p => p.range === 'ate-130');
    }
    if (mode === 'browse') {
      return PRODUCTS;
    }
    let filtered = PRODUCTS.filter(p => filters.range && p.range === filters.range);
    if (filtered.length === 0) filtered = PRODUCTS;
    return filtered;
  }, [filters, mode]);

  const persona = useMemo(() => {
    if (mode !== 'curadoria' || !filters.range) return null;
    return RANGES_MAP[filters.range]?.label || '';
  }, [filters, mode]);

  const personaTag = useMemo(() => {
    if (mode !== 'curadoria' || !filters.range) return null;
    return RANGES_MAP[filters.range]?.desc || '';
  }, [filters, mode]);

  const handleWhatsApp = (product) => {
    let intro;
    if (mode === 'urgente') intro = 'Oi! Vim pelo app da Zoom 🌟 Estou procurando um presente acessível para o Dia dos Namorados.';
    else if (mode === 'browse') intro = 'Oi! Vim pelo app da Zoom 🌟 Estava navegando no catálogo.';
    else intro = 'Oi! Vim pelo app da Zoom 🌟 Fiz a curadoria e encontrei algumas opções perfeitas para ela.';

    const detail = product
      ? `\n\nMe interessei especialmente por: *${product.name}* — ${formatPrice(product.price)}`
      : '';
    const ctx = mode === 'curadoria' && filters.range
      ? `\n\nFaixa de investimento: ${RANGES_MAP[filters.range]?.label}`
      : '';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(intro + detail + ctx + '\n\nPode me ajudar?')}`, '_blank');
  };

  return (
    <div style={{ padding: '0 0 40px' }}>
      <Header greeting={mode === 'urgente' ? 'Até R$ 130' : mode === 'browse' ? 'Catálogo' : 'Sua seleção'} />

      <div style={{ padding: '20px 24px 0' }}>
        <button
          onClick={onBack}
          style={{
            background: 'transparent', border: 'none', color: COLORS.black,
            fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500,
            cursor: 'pointer', padding: 0, marginBottom: 16, opacity: 0.7,
          }}
        >← Voltar</button>

        {persona && (
          <div style={{
            background: COLORS.bgDark, borderRadius: 16, padding: '20px 22px',
            color: COLORS.bg, marginBottom: 24, position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: -10, right: -15, width: 120, height: 3, background: COLORS.sage, transform: 'rotate(-25deg)' }} />
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.25em', color: COLORS.sage, marginBottom: 8, fontWeight: 600, textTransform: 'uppercase' }}>
              ✦ Curadoria perfeita
            </div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 6 }}>
              {persona}
            </div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, opacity: 0.7 }}>
              {personaTag} · {matches.length} {matches.length === 1 ? 'peça' : 'peças'} para ela
            </div>
          </div>
        )}

        {mode === 'urgente' && (
          <>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: COLORS.black, margin: '0 0 6px', lineHeight: 1.1, fontWeight: 700 }}>
              Presentes <span style={{ fontStyle: 'italic' }}>até R$ 130</span>
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: COLORS.textMuted, margin: '0 0 24px' }}>
              Estiloso, confortável e com aquele preço especial.
            </p>
          </>
        )}

        {mode === 'browse' && (
          <>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: COLORS.black, margin: '0 0 6px', lineHeight: 1.1, fontWeight: 700 }}>
              Catálogo <span style={{ fontStyle: 'italic' }}>completo</span>
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: COLORS.textMuted, margin: '0 0 24px' }}>
              Toda a seleção Zoom para o Dia dos Namorados.
            </p>
          </>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {matches.map((p, idx) => (
            <ProductCard
              key={p.id}
              p={p}
              featured={idx === 0 && mode === 'curadoria'}
              onSelect={onSelectProduct}
              onWhatsApp={handleWhatsApp}
            />
          ))}
        </div>

        <div style={{
          marginTop: 24,
          background: COLORS.bgCard,
          border: `1.5px solid ${COLORS.border}`,
          borderRadius: 16,
          padding: '22px 20px',
          textAlign: 'center',
        }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: COLORS.black, fontWeight: 700, marginBottom: 4, letterSpacing: '-0.01em' }}>
            Quer ver mais opções?
          </div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: COLORS.textMuted, marginBottom: 16 }}>
            Atendimento exclusivo · entrega garantida para a data
          </div>
          <button
            onClick={() => handleWhatsApp(null)}
            style={{
              background: COLORS.green, color: '#fff', padding: '14px 28px',
              borderRadius: 100, border: 'none',
              fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 700,
              cursor: 'pointer', boxShadow: '0 6px 16px rgba(37,211,102,0.3)',
            }}
          >
            💬 Falar no WhatsApp
          </button>
        </div>

        <button
          onClick={onRestart}
          style={{
            display: 'block', margin: '20px auto 0', background: 'transparent',
            border: 'none', color: COLORS.textMuted,
            fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, cursor: 'pointer',
          }}
        >↺ Começar de novo</button>
      </div>
    </div>
  );
}

export default function ZoomApp() {
  const [screen, setScreen] = useState('home');
  const [filters, setFilters] = useState({ range: null });
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleStep1 = (key) => { setFilters(f => ({ ...f, range: key })); setTimeout(() => setScreen('result'), 200); };
  const restart = () => { setFilters({ range: null }); setScreen('home'); };

  return (
    <div style={{ background: COLORS.bg, minHeight: '100vh', color: COLORS.black, fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        body { margin: 0; }
        button:hover { filter: brightness(0.97); }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
      `}</style>

      <TopBar />

      <div style={{ maxWidth: 480, margin: '0 auto', animation: 'fadeUp 0.4s ease-out' }} key={screen}>
        {screen === 'home' && (
          <HomeScreen
            onStart={() => setScreen('step1')}
            onUrgent={() => setScreen('urgent')}
            onBrowse={() => setScreen('browse')}
          />
        )}
        {screen === 'step1' && (
          <QuizScreen
            step={0} totalSteps={1}
            title="Quanto investir?"
            subtitle="Selecionamos as melhores peças da faixa para ela"
            value={filters.range}
            onSelect={handleStep1}
            onBack={() => setScreen('home')}
            options={Object.entries(RANGES_MAP).map(([key, v]) => ({ key, ...v }))}
            emojiMap={{ 'ate-130': '♥', '130-200': '✦', 'acima-200': '★' }}
          />
        )}
        {screen === 'result' && (
          <ResultScreen filters={filters} onBack={() => setScreen('step1')} onRestart={restart} mode="curadoria" onSelectProduct={setSelectedProduct} />
        )}
        {screen === 'urgent' && (
          <ResultScreen filters={{}} onBack={() => setScreen('home')} onRestart={restart} mode="urgente" onSelectProduct={setSelectedProduct} />
        )}
        {screen === 'browse' && (
          <ResultScreen filters={{}} onBack={() => setScreen('home')} onRestart={restart} mode="browse" onSelectProduct={setSelectedProduct} />
        )}
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onWhatsApp={(p) => {
          const intro = 'Oi! Vim pelo app da Zoom 🌟 Vi o catálogo e me interessei.';
          const detail = `\n\nMe interessei especialmente por: *${p.name}* — ${formatPrice(p.price)}`;
          const ctx = filters.range && screen === 'result' ? `\n\nFaixa: ${RANGES_MAP[filters.range]?.label}` : '';
          window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(intro + detail + ctx + '\n\nPode me ajudar?')}`, '_blank');
        }}
      />
    </div>
  );
}
