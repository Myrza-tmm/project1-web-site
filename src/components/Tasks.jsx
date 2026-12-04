import React, { useState } from 'react';

export default function Tasks({ onBack }) {
  const [tasks] = useState([
    { name: 'SQL мәліметтер базасы', task: 'Кесте құру, SELECT сұраныстары', deadline: '10.12.2026', status: 'Орындалмаған' },
    { name: 'Веб бағдарламалау', task: 'Лендинг парақша жасау (HTML/CSS)', deadline: '12.12.2026', status: 'Орындалмаған' },
    { name: 'App Storm бағдарлама жасау', task: 'Қосымшаның прототипін жасау', deadline: '15.12.2026', status: 'Орындалуда' },
    { name: 'Қазақ тілі', task: 'Эссе жазу: «Менің мамандығым»', deadline: '09.12.2026', status: 'Орындалды' },
    { name: 'Веб бағдарламалау құрылымдары', task: 'Сайт құрылымын сызу', deadline: '14.12.2026', status: 'Орындалуда' },
    { name: 'Мәдениеттану', task: 'Презентация: Қазақ мәдениеті', deadline: '16.12.2026', status: 'Орындалмаған' },
    { name: 'Ағылшын', task: 'Мәтін аудару + сөздік', deadline: '11.12.2026', status: 'Орындалды' },
    { name: 'Дене шынықтыру', task: 'Реферат: Салауатты өмір салты', deadline: '13.12.2026', status: 'Орындалмаған' },
  ]);

  const [filter, setFilter] = useState('Барлығы');

  const filtered = filter === 'Барлығы' ? tasks : tasks.filter(t => t.status === filter);

  const statusStyle = (s) => ({
    padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 800, whiteSpace: 'nowrap',
    backgroundColor: s === 'Орындалды' ? '#D4EDDA' : s === 'Орындалуда' ? '#FFF3CD' : '#F8D7DA',
    color: s === 'Орындалды' ? '#155724' : s === 'Орындалуда' ? '#856404' : '#721C24',
    border: s === 'Орындалды' ? '1px solid #A3D9A5' : s === 'Орындалуда' ? '1px solid #FFE69C' : '1px solid #F5C6CB',
  });

  return (
    <div style={{ minHeight: '100vh', background: '#EDE7F6', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(0,0,0,0.15)' }}>
          <button onClick={onBack} style={{ width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none', borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>←</button>

          
          <h1 style={{ fontSize: 32, fontWeight: 900, margin: '20px 0 6px', textAlign: 'center', color: '#000000' }}>Тапсырмалар</h1>
          <p style={{ textAlign: 'center', color: '#555555', margin: '0 0 20px', fontSize: 15, fontWeight: 600 }}>СӨЖ / Тапсырмалар</p>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20, justifyContent: 'center' }}>
            {['Барлығы', 'Орындалмаған', 'Орындалуда', 'Орындалды'].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{ padding: '10px 18px', borderRadius: 20, border: filter === f ? 'none' : '1px solid #DDDDDD', cursor: 'pointer', fontWeight: 800, fontSize: 14, backgroundColor: filter === f ? '#A811DA' : '#FFFFFF', color: filter === f ? '#FFFFFF' : '#000000' }}>{f}</button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map((t, i) => (
              <div key={i} style={{ border: '1px solid #DDDDDD', backgroundColor: '#FFFFFF', borderRadius: 20, padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16, color: '#000000' }}>{t.name}</div>
                  <div style={{ color: '#222222', fontSize: 14, marginTop: 4, fontWeight: 600 }}>{t.task}</div>
                  <div style={{ color: '#555555', fontSize: 13, marginTop: 4, fontWeight: 600 }}>⏰ Соңғы мерзім: {t.deadline}</div>
                </div>
                <span style={statusStyle(t.status)}>{t.status}</span>
              </div>
            ))}
            {filtered.length === 0 && <p style={{ textAlign: 'center', color: '#000000', fontWeight: 700 }}>Тапсырма жоқ</p>}
          </div>
        </div>
      </div>
    </div>
  );
}