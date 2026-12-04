import React, { useState } from 'react';

export default function Exams({ onBack }) {
  const [exams] = useState([
    { name: 'Қазақ тілі', date: '15.12.2026', time: '09:00', room: '201 каб', type: 'Ауызша' },
    { name: 'SQL мәліметтер базасы', date: '17.12.2026', time: '10:00', room: '305 каб', type: 'Практика' },
    { name: 'Веб бағдарламалау', date: '19.12.2026', time: '09:00', room: '305 каб', type: 'Практика' },
    { name: 'Веб бағдарламалау құрылымдары', date: '21.12.2026', time: '11:00', room: '305 каб', type: 'Жазбаша' },
    { name: 'App Storm бағдарлама жасау', date: '23.12.2026', time: '10:00', room: '305 каб', type: 'Жоба қорғау' },
    { name: 'Мәдениеттану', date: '25.12.2026', time: '09:00', room: '203 каб', type: 'Тест' },
    { name: 'Ағылшын', date: '27.12.2026', time: '09:00', room: '202 каб', type: 'Тест + Ауызша' },
    { name: 'Дене шынықтыру', date: '29.12.2026', time: '10:00', room: 'Спорт зал', type: 'Норматив' },
  ]);

  return (
    <div style={{ minHeight: '100vh', background: '#EDE7F6', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(0,0,0,0.15)' }}>
          <button onClick={onBack} style={{ width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none', borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>←</button>

          
          <h1 style={{ fontSize: 32, fontWeight: 900, margin: '20px 0 6px', textAlign: 'center', color: '#000000' }}>Емтихан кестесі</h1>
          <p style={{ textAlign: 'center', color: '#555555', margin: '0 0 20px', fontSize: 15, fontWeight: 600 }}>Сессия кестесі</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {exams.map((e, i) => (
              <div key={i} style={{ border: '1px solid #DDDDDD', backgroundColor: '#FFFFFF', borderRadius: 20, padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16, color: '#000000' }}>{e.name}</div>
                  <div style={{ color: '#555555', fontSize: 14, marginTop: 4, fontWeight: 600 }}>{e.room} • {e.type}</div>
                </div>
                <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                  <div style={{ fontWeight: 800, color: '#6A1B9A', fontSize: 16 }}>{e.date}</div>
                  <div style={{ color: '#222222', fontSize: 14, fontWeight: 700 }}>{e.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}