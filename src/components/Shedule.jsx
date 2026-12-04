import React, { useState } from 'react';

export default function Schedule({ onBack }) {
  
  const [days] = useState([
    {
      day: 'Дүйсенбі',
      lessons: [
        { time: '09:00', name: 'Қазақ тілі', room: '201 каб' },
        { time: '10:30', name: 'SQL мәліметтер базасы', room: '305 каб' },
        { time: '12:00', name: 'Веб бағдарламалау', room: '305 каб' },
      ]
    },
    {
      day: 'Сейсенбі',
      lessons: [
        { time: '09:00', name: 'Веб бағдарламалау құрылымдары', room: '305 каб' },
        { time: '10:30', name: 'Ағылшын', room: '202 каб' },
        { time: '12:00', name: 'Мәдениеттану', room: '203 каб' },
      ]
    },
    {
      day: 'Сәрсенбі',
      lessons: [
        { time: '09:00', name: 'App Storm бағдарлама жасау', room: '305 каб' },
        { time: '10:30', name: 'SQL мәліметтер базасы', room: '305 каб' },
        { time: '12:00', name: 'Дене шынықтыру', room: 'Спорт зал' },
      ]
    },
    {
      day: 'Бейсенбі',
      lessons: [
        { time: '09:00', name: 'Веб бағдарламалау', room: '305 каб' },
        { time: '10:30', name: 'Қазақ тілі', room: '201 каб' },
        { time: '12:00', name: 'Ағылшын', room: '202 каб' },
      ]
    },
    {
      day: 'Жұма',
      lessons: [
        { time: '09:00', name: 'Мәдениеттану', room: '203 каб' },
        { time: '10:30', name: 'App Storm бағдарлама жасау', room: '305 каб' },
        { time: '12:00', name: 'Веб бағдарламалау құрылымдары', room: '305 каб' },
      ]
    },
  ]);

  const [open, setOpen] = useState(0);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F8E6FF, #F8F8FA, #F0D9FF)', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(168,17,218,0.12)' }}>

          <button onClick={onBack} style={{ width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none', borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>←</button>

          <h1 style={{ color: '#1B1923', fontSize: 30, fontWeight: 800, margin: '20px 0 6px', textAlign: 'center' }}>Оқу кестесі</h1>
          <p style={{ textAlign: 'center', color: '#85818D', margin: '0 0 20px', fontSize: 14 }}>Сабақ кестесі</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {days.map((d, i) => {
              const isOpen = open === i;
              return (
                <div key={i} style={{ border: '1px solid #F0F0F0', borderRadius: 20, overflow: 'hidden' }}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', backgroundColor: isOpen ? '#F8E6FF' : '#FFFFFF', border: 'none', cursor: 'pointer' }}
                  >
                    <span style={{ fontWeight: 800, fontSize: 15, color: '#1B1923' }}>{d.day}</span>
                    <span style={{ color: '#A811DA', fontSize: 18, fontWeight: 800 }}>{isOpen ? '▲' : '▼'}</span>
                  </button>

                  {isOpen && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '16px 20px', backgroundColor: '#F8F8FA' }}>
                      {d.lessons.map((l, li) => (
                        <div key={li} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', borderRadius: 14, padding: '12px 16px' }}>
                          <div>
                            <div style={{ fontWeight: 800, fontSize: 14, color: '#1B1923' }}>{l.name}</div>
                            <div style={{ fontSize: 12, color: '#85818D' }}>{l.room}</div>
                          </div>
                          <div style={{ fontWeight: 800, color: '#A811DA', fontSize: 14 }}>{l.time}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}