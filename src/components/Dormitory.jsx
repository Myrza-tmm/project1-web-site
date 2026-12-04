import React, { useState } from 'react';

export default function Dormitory({ onBack, user }) {
  
  const savedUser = (() => {
    try {
      const u = user || JSON.parse(localStorage.getItem('user') || localStorage.getItem('currentUser') || 'null');
      return u || {};
    } catch { return {}; }
  })();

  const userName = savedUser.name || savedUser.fullName || savedUser.username || '';
  const userGroup = savedUser.group || savedUser.groupName || savedUser.class || '';

  const [freePlaces, setFreePlaces] = useState(100);
  const [room, setRoom] = useState('2 орынды');
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (freePlaces <= 0) { alert('Бос орын қалмады'); return; }
    setFreePlaces(prev => prev - 1); 
    setSent(true);
  };

  const labelStyle = { color: '#1B1923', fontSize: 14, fontWeight: 700, marginBottom: 8, display: 'block' };
  const readonlyStyle = {
    width: '100%', padding: 14, borderRadius: 14, border: '1px solid #E5D9EB',
    fontSize: 15, color: '#1B1923', backgroundColor: '#F8F8FA', outline: 'none', boxSizing: 'border-box'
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

          <h1 style={{ color: '#1B1923', fontSize: 30, fontWeight: 800, margin: '20px 0 8px', textAlign: 'center' }}>Жатақхана</h1>
          <p style={{ color: '#85818D', fontSize: 15, textAlign: 'center', margin: '0 0 20px' }}>Өтініш беру</p>

          {/* ИНФО */}
          <div style={{ backgroundColor: '#F8E6FF', borderRadius: 20, padding: 20, marginBottom: 20 }}>
            <div style={{ color: '#1B1923', fontSize: 15, marginBottom: 8, textAlign: 'center' }}>📍 Мекен-жай: Алматы, Масаншы 88</div>
            <div style={{ color: '#1B1923', fontSize: 15, marginBottom: 8, textAlign: 'center' }}>🛏️ Бос орын: {freePlaces}</div>
            <div style={{ color: '#1B1923', fontSize: 15, fontWeight: 700, textAlign: 'center' }}>🔥 Айына: 50 000 ₸</div>
          </div>

          {sent ? (
            <div style={{ backgroundColor: '#E8FCE8', borderRadius: 20, padding: 30, textAlign: 'center' }}>
              <div style={{ fontSize: 48 }}>✅</div>
              <h2 style={{ color: '#1B1923', margin: '10px 0 5px' }}>Өтініш жіберілді!</h2>
              <p style={{ color: '#85818D', margin: 0 }}>{userName} • {userGroup} • {room}</p>
              <p style={{ color: '#85818D', margin: '8px 0 0' }}>Қалған бос орын: {freePlaces}</p>
              <button onClick={() => setSent(false)} style={{ marginTop: 20, backgroundColor: '#A811DA', color: '#fff', border: 'none', borderRadius: 12, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Қайта қарау</button>
            </div>
          ) : (
            <>
              
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Аты-жөні</label>
                <input value={userName} readOnly style={readonlyStyle} />
              </div>

              
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Топ</label>
                <input value={userGroup} readOnly style={readonlyStyle} />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={labelStyle}>Бөлме түрі</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {['2 орынды', '3 орынды', '4 орынды'].map(t => (
                    <button
                      key={t}
                      onClick={() => setRoom(t)}
                      style={{
                        flex: 1, padding: 14, borderRadius: 14, cursor: 'pointer', fontWeight: 700,
                        border: room === t ? '2px solid #A811DA' : '1px solid #E5D9EB',
                        backgroundColor: room === t ? '#F8E6FF' : '#FFFFFF',
                        color: room === t ? '#A811DA' : '#1B1923',
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSubmit}
                style={{ width: '100%', backgroundColor: '#A811DA', color: '#FFFFFF', border: 'none', borderRadius: 14, padding: 16, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}
              >
                Өтініш жіберу
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
}