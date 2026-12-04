import React, { useState } from 'react';

export default function Help({ onBack }) {
  const [open, setOpen] = useState(null);

  const faqs = [
    { q: '1. Құпия сөзді қалай ауыстырамын?', a: 'Профиль → Жеке мәліметтер → Құпия сөзді өзгерту батырмасын басыңыз.' },
    { q: '2. Бағаны қайдан көремін?', a: 'Басты беттегі «Журнал» бөлімін ашыңыз, сонда барлық бағаларыңыз тұр.' },
    { q: '3. Кесте қайда?', a: 'Басты беттегі «Сабақ кестесі» батырмасын басыңыз.' },
    { q: '4. QR код қалай жұмыс істейді?', a: 'Басты беттегі QR батырмасын басып, камераны оқытушының QR кодына бағыттаңыз.' },
    { q: '5. Жатақханаға қалай өтініш беремін?', a: 'Қызметтер → Жатақхана бөлімінде өтініш формасын толтырыңыз.' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#EDE7F6', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(0,0,0,0.15)' }}>
          <button onClick={onBack} style={{ width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none', borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>←</button>

          <h1 style={{ fontSize: 32, fontWeight: 900, margin: '20px 0 6px', textAlign: 'center', color: '#000000' }}>Көмек көрсету</h1>
          <p style={{ textAlign: 'center', color: '#555555', margin: '0 0 20px', fontSize: 15, fontWeight: 600 }}>Сұрағыңызға жауапты осында таба аласыз</p>

          
          <div style={{ border: '1px solid #DDDDDD', backgroundColor: '#FFFFFF', borderRadius: 20, padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: 36 }}>📞</div>
            <div style={{ fontWeight: 800, fontSize: 18, color: '#000000', marginTop: 8 }}>Қолдау қызметі</div>
            <div style={{ color: '#222222', fontSize: 14, marginTop: 8, fontWeight: 600 }}>Сұрағың болса бізге жаз</div>
            <div style={{ color: '#000000', fontSize: 14, marginTop: 8, fontWeight: 800 }}>Телефон: +7 (771) 352-87-39</div>
            <div style={{ color: '#000000', fontSize: 14, marginTop: 4, fontWeight: 800 }}>Email: support@oku.kz</div>
            <div style={{ color: '#555555', fontSize: 13, marginTop: 6, fontWeight: 600 }}>Жұмыс уақыты: 09:00 - 18:00</div>
          </div>

          
          <div style={{ border: '1px solid #DDDDDD', backgroundColor: '#FFFFFF', borderRadius: 20, padding: '20px', marginTop: 12 }}>
            <div style={{ fontWeight: 800, fontSize: 18, color: '#000000', textAlign: 'center' }}>Жиі қойылатын сұрақтар</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
              {faqs.map((f, i) => (
                <div key={i} style={{ border: '1px solid #EEEEEE', borderRadius: 14, overflow: 'hidden' }}>
                  <button onClick={() => setOpen(open === i ? null : i)} style={{ width: '100%', background: '#F8F8FA', border: 'none', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', textAlign: 'left' }}>
                    <span style={{ fontWeight: 800, fontSize: 14, color: '#000000' }}>{f.q}</span>
                    <span style={{ color: '#A811DA', fontSize: 20, fontWeight: 800 }}>{open === i ? '−' : '+'}</span>
                  </button>
                  {open === i && <div style={{ padding: '14px 16px', color: '#222222', fontSize: 14, fontWeight: 600, backgroundColor: '#FFFFFF' }}>{f.a}</div>}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}