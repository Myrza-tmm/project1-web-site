import React, { useState } from 'react';

function getCurrentUser(propUser) {
  if (propUser?.name || propUser?.fullName || propUser?.username) return propUser;

  const keys = ['user', 'currentUser', 'loggedUser', 'profile', 'account', 'authUser'];
  for (const k of keys) {
    try {
      const u = JSON.parse(localStorage.getItem(k) || 'null');
      if (u && (u.name || u.fullName || u.username || u.login)) return u;
    } catch {}
  }
  return {};
}

export default function Spravka({ onBack, user: propUser }) {
  const u = getCurrentUser(propUser);

  const name = u.name || u.fullName || u.username || u.login || '';
  const group = u.group || u.groupName || u.class || u.top || '';
  const phone = u.phone || u.phoneNumber || u.tel || '';

  const [type, setType] = useState('Оқу орнынан анықтама');
  const [reason, setReason] = useState('');

  const [all, setAll] = useState([
    { id: 1, type: 'Оқу орнынан анықтама', title: 'Оқу орнынан анықтама', status: 'Дайын ✅', date: '02.12.2026' },
    { id: 2, type: 'Оқу орнынан анықтама', title: 'Оқу орнынан анықтама', status: 'Қаралуда ⏳', date: '04.12.2026' },
    { id: 3, type: 'Больницадан анықтама (095/у)', title: 'Больницадан анықтама (095/у)', status: 'Дайын ✅', date: '02.12.2026' },
    { id: 4, type: 'Больницадан анықтама (075/у)', title: 'Больницадан анықтама (075/у)', status: 'Қаралуда ⏳', date: '03.12.2026' },
    { id: 5, type: 'Транскрипт / Оқу үлгерімі', title: 'Транскрипт / Оқу үлгерімі', status: 'Дайын ✅', date: '01.12.2026' },
    { id: 6, type: 'Сертификат (курс / олимпиада)', title: 'Сертификат (курс / олимпиада)', status: 'Дайын ✅', date: '28.11.2026' },
  ]);

  const filtered = all.filter(r => r.type === type);

  const send = () => {
    if (!reason.trim()) { alert('Себебін жаз'); return; }
    setAll([{ id: Date.now(), type, title: type, status: 'Қаралуда ⏳', date: '04.12.2026' }, ...all]);
    setReason('');
  };

  const types = [
    'Оқу орнынан анықтама',
    'Больницадан анықтама (095/у)',
    'Больницадан анықтама (075/у)',
    'Транскрипт / Оқу үлгерімі',
    'Сертификат (курс / олимпиада)',
  ];

  const readonly = { width: '100%', padding: 14, borderRadius: 14, border: '1px solid #E5D9EB', fontSize: 15, backgroundColor: '#F8F8FA', color: '#1B1923', outline: 'none', boxSizing: 'border-box' };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F8E6FF, #F8F8FA, #F0D9FF)', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(168,17,218,0.12)' }}>

          <button onClick={onBack} style={{ width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none', borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>←</button>

          <h1 style={{ color: '#1B1923', fontSize: 30, fontWeight: 800, margin: '20px 0 20px', textAlign: 'center' }}>Анықтама</h1>

          <label style={{ fontSize: 14, fontWeight: 700, marginBottom: 8, display: 'block', textAlign: 'center' }}>Аты-жөні</label>
          <input value={name} readOnly style={readonly} />
          <div style={{ height: 16 }} />
          <label style={{ fontSize: 14, fontWeight: 700, marginBottom: 8, display: 'block', textAlign: 'center' }}>Топ</label>
          <input value={group} readOnly style={readonly} />
          <div style={{ height: 16 }} />

          {phone && (
            <div style={{ backgroundColor: '#F8E6FF', borderRadius: 14, padding: 12, marginBottom: 16, textAlign: 'center', color: '#1B1923', fontWeight: 700 }}>
              📞 {phone}
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
            {types.map(t => (
              <button key={t} onClick={() => setType(t)} style={{ padding: '12px 16px', borderRadius: 14, cursor: 'pointer', fontWeight: 700, fontSize: 13, border: type === t ? '2px solid #A811DA' : '1px solid #E5D9EB', backgroundColor: type === t ? '#F8E6FF' : '#FFFFFF', color: type === t ? '#A811DA' : '#1B1923' }}>{t}</button>
            ))}
          </div>

          <input value={reason} onChange={e => setReason(e.target.value)} placeholder="Себебі..." style={{ width: '100%', padding: 14, borderRadius: 14, border: '1px solid #E5D9EB', fontSize: 15, outline: 'none', boxSizing: 'border-box', marginBottom: 16, backgroundColor: '#FFFFFF', color: '#1B1923' }} />
          <button onClick={send} style={{ width: '100%', backgroundColor: '#A811DA', color: '#FFFFFF', border: 'none', borderRadius: 14, padding: 16, fontSize: 16, fontWeight: 700, cursor: 'pointer', marginBottom: 20 }}>Өтініш жіберу</button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map(r => (
              <div key={r.id} style={{ backgroundColor: '#F8F8FA', borderRadius: 16, padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div><div style={{ fontWeight: 700, color: '#1B1923' }}>{r.title}</div><div style={{ color: '#85818D', fontSize: 13 }}>{r.date}</div></div>
                <span style={{ backgroundColor: r.status.includes('Дайын') ? '#E8FCE8' : '#FFF3CD', color: r.status.includes('Дайын') ? '#2E7D32' : '#856404', padding: '8px 12px', borderRadius: 20, fontSize: 13, fontWeight: 700 }}>{r.status}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}