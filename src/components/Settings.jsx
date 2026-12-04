import React, { useState } from 'react';

export default function Settings({ onBack }) {
  const [sound, setSound] = useState(true);
  const [vibration, setVibration] = useState(true);
  const [autoLogin, setAutoLogin] = useState(true);
  const [fontSize, setFontSize] = useState('Орташа');
  const [cacheCleared, setCacheCleared] = useState(false);
  const [lang, setLang] = useState('Қазақша');

  const row = {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    border: '1px solid #DDDDDD', backgroundColor: '#FFFFFF',
    borderRadius: 20, padding: '18px 20px', gap: 12
  };

  const toggle = (on) => ({
    width: 52, height: 28, borderRadius: 20, border: 'none', cursor: 'pointer',
    backgroundColor: on ? '#A811DA' : '#CCCCCC', position: 'relative', flexShrink: 0
  });

  const dot = (on) => ({
    width: 22, height: 22, borderRadius: '50%', backgroundColor: '#FFFFFF',
    position: 'absolute', top: 3, left: on ? 27 : 3, transition: '0.2s',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
  });

  return (
    <div style={{ minHeight: '100vh', background: '#EDE7F6', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(0,0,0,0.15)' }}>
          <button onClick={onBack} style={{ width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none', borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>←</button>

          <h1 style={{ fontSize: 32, fontWeight: 900, margin: '20px 0 6px', textAlign: 'center', color: '#000000' }}>Баптаулар</h1>
          <p style={{ textAlign: 'center', color: '#555555', margin: '0 0 20px', fontSize: 15, fontWeight: 600 }}>Қосымшаны өзіңізге ыңғайлаңыз</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

            
            <div style={row}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, color: '#000000' }}>🔔 Дыбыс</div>
                <div style={{ color: '#555555', fontSize: 14, marginTop: 4, fontWeight: 600 }}>Қосымшаның дыбысын қосу / өшіру</div>
              </div>
              <button onClick={() => setSound(!sound)} style={toggle(sound)}><div style={dot(sound)} /></button>
            </div>

            
            <div style={row}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, color: '#000000' }}>📳 Діріл</div>
                <div style={{ color: '#555555', fontSize: 14, marginTop: 4, fontWeight: 600 }}>Хабар келгенде телефон дірілдейді</div>
              </div>
              <button onClick={() => setVibration(!vibration)} style={toggle(vibration)}><div style={dot(vibration)} /></button>
            </div>

            
            <div style={row}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, color: '#000000' }}>🔐 Автоматты кіру</div>
                <div style={{ color: '#555555', fontSize: 14, marginTop: 4, fontWeight: 600 }}>Қайта кіргенде пароль сұрамайды</div>
              </div>
              <button onClick={() => setAutoLogin(!autoLogin)} style={toggle(autoLogin)}><div style={dot(autoLogin)} /></button>
            </div>

            
            <div style={{ border: '1px solid #DDDDDD', backgroundColor: '#FFFFFF', borderRadius: 20, padding: '18px 20px', textAlign: 'center' }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: '#000000' }}>🔤 Қаріп өлшемі</div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 12, flexWrap: 'wrap' }}>
                {['Кішкентай', 'Орташа', 'Үлкен'].map(s => (
                  <button key={s} onClick={() => setFontSize(s)} style={{ padding: '10px 20px', borderRadius: 20, border: fontSize === s ? 'none' : '1px solid #DDDDDD', cursor: 'pointer', fontWeight: 800, fontSize: 14, backgroundColor: fontSize === s ? '#A811DA' : '#FFFFFF', color: fontSize === s ? '#FFFFFF' : '#000000' }}>{s}</button>
                ))}
              </div>
              <div style={{ color: '#555555', fontSize: 13, marginTop: 10, fontWeight: 600 }}>Таңдалған: {fontSize}</div>
            </div>

            
            <div style={{ border: '1px solid #DDDDDD', backgroundColor: '#FFFFFF', borderRadius: 20, padding: '18px 20px', textAlign: 'center' }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: '#000000' }}>🌐 Тіл</div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 12, flexWrap: 'wrap' }}>
                {['Қазақша', 'Русский', 'English'].map(l => (
                  <button key={l} onClick={() => setLang(l)} style={{ padding: '10px 20px', borderRadius: 20, border: lang === l ? 'none' : '1px solid #DDDDDD', cursor: 'pointer', fontWeight: 800, fontSize: 14, backgroundColor: lang === l ? '#A811DA' : '#FFFFFF', color: lang === l ? '#FFFFFF' : '#000000' }}>{l}</button>
                ))}
              </div>
              <div style={{ color: '#555555', fontSize: 13, marginTop: 10, fontWeight: 600 }}>Таңдалған тіл: {lang}</div>
            </div>

           
            <button onClick={() => setCacheCleared(true)} style={{ border: '1px solid #DDDDDD', backgroundColor: '#FFFFFF', borderRadius: 20, padding: '18px 20px', cursor: 'pointer', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, color: '#000000' }}>🧹 Кэшті тазалау</div>
                <div style={{ color: '#555555', fontSize: 14, marginTop: 4, fontWeight: 600 }}>Уақытша файлдарды өшіру — 12 МБ</div>
              </div>
              <span style={{ fontSize: 20, color: '#A811DA', fontWeight: 800 }}>›</span>
            </button>

            {cacheCleared && <div style={{ backgroundColor: '#E8FCE8', color: '#000000', fontWeight: 700, padding: 14, borderRadius: 14, textAlign: 'center' }}>✅ Кэш сәтті тазаланды!</div>}

            
            <div style={{ border: '1px solid #DDDDDD', borderRadius: 20, padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: '#000000' }}>ℹ️ Қолданба туралы</div>
              <span style={{ color: '#555555', fontWeight: 700, fontSize: 14 }}>Нұсқа 1.0.0</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}