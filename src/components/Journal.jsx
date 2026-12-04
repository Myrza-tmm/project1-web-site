import React, { useState } from 'react';

export default function Journal({ onBack }) {
  const [subjects] = useState([
    { name: 'Қазақ тілі', grades: [95, 92, 88, 95, 90] },
    { name: 'SQL мәліметтер базасы', grades: [92, 85, 95, 90, 88] },
    { name: 'App Storm бағдарлама жасау', grades: [95, 98, 92, 88, 95] },
    { name: 'Дене шынықтыру', grades: [100, 100, 95, 100, 98] },
    { name: 'Веб бағдарламалау құрылымдары', grades: [85, 90, 95, 92, 88] },
    { name: 'Веб бағдарламалау', grades: [95, 92, 88, 95, 90] },
    { name: 'Мәдениеттану', grades: [90, 85, 95, 92, 90] },
    { name: 'Ағылшын', grades: [95, 92, 90, 88, 92] },
  ]);

  
  const [open, setOpen] = useState(null);

  const gradeStyle = (g) => ({
    minWidth: 48, height: 38, padding: '0 8px', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 800, fontSize: 14,
    backgroundColor: g >= 90 ? '#E8FCE8' : g >= 70 ? '#FFF3CD' : '#FFE8E8',
    color: g >= 90 ? '#2E7D32' : g >= 70 ? '#856404' : '#C62828',
  });

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F8E6FF, #F8F8FA, #F0D9FF)', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(168,17,218,0.12)' }}>

          <button onClick={onBack} style={{ width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none', borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>←</button>

          <h1 style={{ color: '#1B1923', fontSize: 30, fontWeight: 800, margin: '20px 0 20px', textAlign: 'center' }}>Журнал</h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {subjects.map((s, i) => {
              const isOpen = open === i;
              return (
                <div key={i} style={{ border: '1px solid #F0F0F0', borderRadius: 20, overflow: 'hidden' }}>
                  
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', backgroundColor: isOpen ? '#F8E6FF' : '#FFFFFF', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                  >
                    <span style={{ fontWeight: 800, fontSize: 15, color: '#1B1923' }}>{s.name}</span>
                    <span style={{ color: '#A811DA', fontSize: 18, fontWeight: 800 }}>{isOpen ? '▲' : '▼'}</span>
                  </button>

                  
                  {isOpen && (
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', padding: '16px 20px', backgroundColor: '#F8F8FA' }}>
                      {s.grades.map((g, gi) => (
                        <div key={gi} style={gradeStyle(g)}>{g}</div>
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