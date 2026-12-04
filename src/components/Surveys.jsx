import React, { useState } from 'react';

const initialPolls = [
  { id: 1, q: 'Сабақ кестесі ыңғайлы ма?', yes: 12, no: 3 },
  { id: 2, q: 'Асхана бағасы ұнай ма?', yes: 5, no: 10 },
  { id: 3, q: 'Оқытушылар түсіндірмесі түсінікті ме?', yes: 18, no: 4 },
  { id: 4, q: 'Кітапханада орын жеткілікті ме?', yes: 9, no: 7 },
  { id: 5, q: 'Wi-Fi жылдамдығы жеткілікті ме?', yes: 6, no: 14 },
  { id: 6, q: 'Жатақхана жағдайы жақсы ма?', yes: 11, no: 5 },
  { id: 7, q: 'Спорт залы ұнай ма?', yes: 15, no: 2 },
  { id: 8, q: 'Сабақтар уақытында бастала ма?', yes: 13, no: 6 },
  { id: 9, q: 'Онлайн сабақ ыңғайлы ма?', yes: 10, no: 8 },
  { id: 10, q: 'Колледж іс-шаралары ұнай ма?', yes: 17, no: 3 },
];

export default function Surveys({ onBack }) {
  const [polls, setPolls] = useState(initialPolls);
  const [voted, setVoted] = useState({});

  const vote = (id, type) => {
    if (voted[id]) return; 
    setPolls(polls.map(p => p.id === id ? { ...p, [type]: p[type] + 1 } : p));
    setVoted({ ...voted, [id]: type });
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F8E6FF, #F8F8FA, #F0D9FF)', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(168,17,218,0.12)' }}>

          
          <button
            onClick={onBack}
            style={{
              width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none',
              borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer',
              display: 'flex', justifyContent: 'center', alignItems: 'center',
            }}
          >
            ←
          </button>

          <h1 style={{ color: '#1B1923', fontSize: 30, fontWeight: 800, margin: '20px 0', textAlign: 'center' }}>Сауалнамалар</h1>

          {polls.map((p, index) => {
            const total = p.yes + p.no;
            const yesPercent = total === 0 ? 0 : Math.round((p.yes / total) * 100);
            const isVoted = !!voted[p.id];

            return (
              <div key={p.id} style={{ backgroundColor: '#F8F8FA', borderRadius: 20, padding: 20, marginBottom: 16 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ backgroundColor: '#F8E6FF', color: '#A811DA', width: 32, height: 32, borderRadius: 10, display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 800, fontSize: 14, flexShrink: 0 }}>{index + 1}</span>
                  <b style={{ color: '#1B1923', fontSize: 16 }}>{p.q}</b>
                </div>

                {/* ПРОГРЕСС */}
                <div style={{ backgroundColor: '#EDE9F0', height: 10, borderRadius: 20, overflow: 'hidden', marginBottom: 8 }}>
                  <div style={{ width: `${yesPercent}%`, height: '100%', background: 'linear-gradient(90deg, #A811DA, #D946EF)', borderRadius: 20, transition: '0.3s' }}></div>
                </div>

                <div style={{ color: '#85818D', fontSize: 13, marginBottom: 12, textAlign: 'center' }}>
                  Иә: {yesPercent}% ({p.yes}) • Жоқ: {100 - yesPercent}% ({p.no})
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    onClick={() => vote(p.id, 'yes')}
                    style={{
                      flex: 1, padding: 12, borderRadius: 12, border: 'none', cursor: isVoted ? 'default' : 'pointer',
                      backgroundColor: voted[p.id] === 'yes' ? '#A811DA' : '#FFFFFF',
                      color: voted[p.id] === 'yes' ? '#FFFFFF' : '#1B1923',
                      fontWeight: 700, fontSize: 14,
                      opacity: isVoted && voted[p.id] !== 'yes' ? 0.5 : 1
                    }}
                  >
                    👍 Иә
                  </button>
                  <button
                    onClick={() => vote(p.id, 'no')}
                    style={{
                      flex: 1, padding: 12, borderRadius: 12, border: 'none', cursor: isVoted ? 'default' : 'pointer',
                      backgroundColor: voted[p.id] === 'no' ? '#1B1923' : '#FFFFFF',
                      color: voted[p.id] === 'no' ? '#FFFFFF' : '#1B1923',
                      fontWeight: 700, fontSize: 14,
                      opacity: isVoted && voted[p.id] !== 'no' ? 0.5 : 1
                    }}
                  >
                    👎 Жоқ
                  </button>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}