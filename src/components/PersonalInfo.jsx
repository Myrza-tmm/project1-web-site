import React from 'react';

export default function PersonalInfo({ user, onBack }) {
  const name = user?.name || 'Myrzabek';
  const group = user?.group || 'Group IS-25-4K';
  const phone = user?.phone || '+7 (771) 352-87-39';

  const field = {
    border: '1px solid #DDDDDD', backgroundColor: '#FFFFFF',
    borderRadius: 20, padding: '18px 20px'
  };

  const label = { color: '#555555', fontSize: 13, fontWeight: 700 };
  const value = { color: '#000000', fontSize: 16, fontWeight: 800, marginTop: 5 };

  return (
    <div style={{ minHeight: '100vh', background: '#EDE7F6', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 1000, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(0,0,0,0.15)' }}>
          <button onClick={onBack} style={{ width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none', borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>←</button>

          <h1 style={{ fontSize: 32, fontWeight: 900, margin: '20px 0 6px', textAlign: 'center', color: '#000000' }}>Жеке ақпарат</h1>
          <p style={{ textAlign: 'center', color: '#555555', margin: '0 0 20px', fontSize: 15, fontWeight: 600 }}>Сіздің жеке мәліметтеріңіз</p>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 20 }}>
            <div style={{ width: 90, height: 90, borderRadius: '50%', backgroundColor: '#A811DA', color: '#FFFFFF', fontSize: 36, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{name.charAt(0)}</div>
            <div style={{ fontWeight: 900, fontSize: 20, color: '#000000', marginTop: 12 }}>{name}</div>
            <div style={{ color: '#555555', fontSize: 14, fontWeight: 600, marginTop: 4 }}>{group}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={field}>
              <div style={label}>Аты-жөні</div>
              <div style={value}>{name}</div>
            </div>

            <div style={field}>
              <div style={label}>Топ</div>
              <div style={value}>{group}</div>
            </div>

            <div style={field}>
              <div style={label}>Телефон</div>
              <div style={value}>{phone}</div>
            </div>

            <div style={field}>
              <div style={label}>Статус</div>
              <div style={value}>Студент</div>
            </div>

            <div style={field}>
              <div style={label}>Оқу орны</div>
              <div style={value}>Оқу орталығы</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}