import React, { useState } from 'react';

function getGrade(score) {
  const s = Number(score);
  if (s >= 95) return 4.0;
  if (s >= 90) return 3.67;
  if (s >= 85) return 3.33;
  if (s >= 80) return 3.0;
  if (s >= 75) return 2.67;
  if (s >= 70) return 2.33;
  if (s >= 65) return 2.0;
  if (s >= 60) return 1.67;
  if (s >= 55) return 1.33;
  if (s >= 50) return 1.0;
  return 0;
}

export default function GpaCalculator({ onBack }) {
  const [rows, setRows] = useState([
    { id: 1, name: 'Қазақ тілі', credit: 6, score: '' },
    { id: 2, name: 'SQL мәліметтер базасы', credit: 6, score: '' },
    { id: 3, name: 'App Storm бағдарлама жасау', credit: 6, score: '' },
    { id: 4, name: 'Дене шынықтыру', credit: 6, score: '' },
    { id: 5, name: 'Веб бағдарламалау құрылымдары', credit: 6, score: '' },
    { id: 6, name: 'Веб бағдарламалау', credit: 6, score: '' },
    { id: 7, name: 'Мәдениеттану', credit: 6, score: '' },
    { id: 8, name: 'Ағылшын', credit: 6, score: '' },
  ]);

  const updateScore = (id, value) => {
    setRows(rows.map(r => r.id === id ? { ...r, score: value } : r));
  };

  const totalCredit = rows.reduce((s, r) => s + (Number(r.credit) || 0), 0);
  const totalPoints = rows.reduce((s, r) => s + (Number(r.credit) || 0) * getGrade(r.score), 0);
  const gpa = totalCredit === 0 ? '0.00' : (totalPoints / totalCredit).toFixed(2);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F8E6FF, #F8F8FA, #F0D9FF)', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(168,17,218,0.12)' }}>

          <button
            onClick={onBack}
            style={{
              width: 48,
              height: 48,
              backgroundColor: '#F8E6FF',
              border: 'none',
              borderRadius: 14,
              color: '#A811DA',
              fontSize: 30,
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            ←
          </button>

          <h1 style={{ color: '#1B1923', fontSize: 30, fontWeight: 800, margin: '20px 0', textAlign: 'center' }}>GPA калькуляторы</h1>

          <div style={{ background: 'linear-gradient(135deg, #A811DA, #D946EF)', borderRadius: 20, padding: 20, textAlign: 'center', color: '#FFFFFF', marginBottom: 20 }}>
            <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.1 }}>{gpa}</div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 550 }}>
              <thead>
                <tr style={{ backgroundColor: '#F8E6FF', color: '#1B1923' }}>
                  <th style={{ padding: 12, textAlign: 'left' }}>Пән</th>
                  <th style={{ padding: 12, width: 90 }}>Кредит</th>
                  <th style={{ padding: 12, width: 110 }}>Баға</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.id} style={{ borderBottom: '1px solid #F0E5F5' }}>
                    <td style={{ padding: 12, fontWeight: 600, color: '#1B1923', fontSize: 14 }}>{r.name}</td>
                    <td style={{ padding: 12, textAlign: 'center', fontWeight: 700, color: '#1B1923' }}>{r.credit}</td>
                    <td style={{ padding: 10 }}>
                      <input
                        type="number" min="0" max="100" value={r.score}
                        onChange={e => updateScore(r.id, e.target.value)}
                        placeholder="0-100"
                        style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #E5D9EB', fontSize: 14, color: '#1B1923', backgroundColor: '#FFFFFF', outline: 'none', boxSizing: 'border-box', textAlign: 'center' }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}