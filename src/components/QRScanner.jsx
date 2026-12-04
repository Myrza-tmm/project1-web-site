import React, { useRef, useState } from 'react';

export default function QRScanner({ onBack }) {
  const videoRef = useRef(null);
  const [openCam, setOpenCam] = useState(false);
  const [result, setResult] = useState('');
  const [myQR] = useState('MYRZABEK-2026');

  
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setOpenCam(true);
    } catch (e) {
      alert('Камераға рұқсат беріңіз!');
    }
  };

  
  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(t => t.stop());
      videoRef.current.srcObject = null;
    }
    setOpenCam(false);
  };

  
  const fakeScan = () => {
    setResult('Сәтті сканерленді: Сабаққа қатысу белгіленді ✅');
    stopCamera();
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F8E6FF, #F8F8FA, #F0D9FF)', padding: 20, boxSizing: 'border-box', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 600, backgroundColor: '#FFFFFF', borderRadius: 30, padding: 30, boxShadow: '0 15px 50px rgba(168,17,218,0.12)' }}>

          <button onClick={onBack} style={{ width: 48, height: 48, backgroundColor: '#F8E6FF', border: 'none', borderRadius: 14, color: '#A811DA', fontSize: 30, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>←</button>

          <h1 style={{ color: '#1B1923', fontSize: 30, fontWeight: 800, margin: '20px 0 6px', textAlign: 'center' }}>QR код</h1>
          <p style={{ textAlign: 'center', color: '#85818D', margin: '0 0 20px', fontSize: 14 }}>QR сканерлеу үшін камераны қосыңыз</p>

          
          <div style={{ width: '100%', height: 320, background: '#1B1923', borderRadius: 20, overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {!openCam && <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 60 }}>📷</div>
              <div style={{ color: '#fff', marginTop: 10, fontSize: 14 }}>Камера өшірулі</div>
            </div>}
            <video ref={videoRef} style={{ width: '100%', height: '100%', objectFit: 'cover', display: openCam ? 'block' : 'none' }} playsInline muted />
            {openCam && (
              <>
                <div style={{ position: 'absolute', width: 220, height: 220, border: '3px solid #A811DA', borderRadius: 18 }} />
                <div style={{ position: 'absolute', bottom: 12, background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '6px 14px', borderRadius: 20, fontSize: 12 }}>QR кодты рамкаға бағыттаңыз</div>
              </>
            )}
          </div>

          
          {!openCam ? (
            <button onClick={startCamera} style={{ width: '100%', marginTop: 20, background: '#A811DA', color: '#fff', border: 'none', borderRadius: 14, padding: 16, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>📷 Камераны қосу</button>
          ) : (
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button onClick={fakeScan} style={{ flex: 1, background: '#2E7D32', color: '#fff', border: 'none', borderRadius: 14, padding: 16, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>Сканерлеу ✅</button>
              <button onClick={stopCamera} style={{ flex: 1, background: '#FF3B30', color: '#fff', border: 'none', borderRadius: 14, padding: 16, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>Өшіру</button>
            </div>
          )}

          {result && (
            <div style={{ marginTop: 16, background: '#E8FCE8', color: '#2E7D32', padding: 14, borderRadius: 14, fontWeight: 700, textAlign: 'center' }}>{result}</div>
          )}

          
          <div style={{ marginTop: 24, borderTop: '1px solid #F0F0F0', paddingTop: 20, textAlign: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 12 }}>Менің QR-ым</div>
            <div style={{ width: 160, height: 160, margin: '0 auto', background: '#F8F8FA', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50 }}>▦</div>
            <div style={{ color: '#85818D', fontSize: 13, marginTop: 10 }}>ID: {myQR}</div>
            <div style={{ color: '#85818D', fontSize: 12 }}>Оқытушыға көрсету үшін</div>
          </div>

        </div>
      </div>
    </div>
  );
}