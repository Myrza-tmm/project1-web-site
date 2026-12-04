import React, { useState } from 'react';

export default function Notifications({ onBack }) {
  const [notifs, setNotifs] = useState([
    { icon: '📓', title: 'Жаңа баға қойылды', text: 'SQL мәліметтер базасы пәнінен 5 алдыңыз', time: '29.11.2026', isNew: true },
    { icon: '📅', title: 'Сабақ кестесі өзгерді', text: 'Дүйсенбі күнгі сабақ 09:00-ге ауысты', time: '28.11.2026', isNew: true },
    { icon: '📝', title: 'Жаңа тапсырма', text: 'Веб бағдарламалау: Лендинг парақша жасау', time: '28.11.2026', isNew: false },
    { icon: '🎓', title: 'Емтихан жақындап қалды', text: 'Қазақ тілі емтиханы 15.12.2026, 09:00', time: '27.11.2026', isNew: false },
    { icon: '🏫', title: 'Хабарлама', text: 'Оқу порталына қош келдіңіз!', time: '27.11.2026', isNew: false },
  ]);

  return (
    <div style={{ minHeight: '100vh', background: '#EDE7F6', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(0,0,0,0.15)' }}>
          <button onClick={onBack} style={{ width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none', borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>←</button>

          <h1 style={{ fontSize: 32, fontWeight: 900, margin: '20px 0 6px', textAlign: 'center', color: '#000000' }}>Хабарламалар</h1>
          <p style={{ textAlign: 'center', color: '#555555', margin: '0 0 20px', fontSize: 15, fontWeight: 600 }}>Соңғы жаңалықтар мен хабарлар</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {notifs.map((n, i) => (
              <div key={i} onClick={() => { const c = [...notifs]; c[i].isNew = false; setNotifs(c); }} style={{ border: n.isNew ? '2px solid #A811DA' : '1px solid #DDDDDD', backgroundColor: '#FFFFFF', borderRadius: 20, padding: '16px 20px', display: 'flex', gap: 16, alignItems: 'flex-start', cursor: 'pointer' }}>
                <div style={{ fontSize: 28, width: 50, height: 50, minWidth: 50, backgroundColor: '#F8E6FF', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 16, color: '#000000' }}>
                    {n.title} {n.isNew && <span style={{ backgroundColor: '#A811DA', color: '#FFFFFF', fontSize: 11, fontWeight: 800, padding: '3px 9px', borderRadius: 10, marginLeft: 8 }}>ЖАҢА</span>}
                  </div>
                  <div style={{ color: '#222222', fontSize: 14, marginTop: 5, fontWeight: 600 }}>{n.text}</div>
                  <div style={{ color: '#555555', fontSize: 13, marginTop: 6, fontWeight: 600 }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}