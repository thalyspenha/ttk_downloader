'use client';

import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoData, setVideoData] = useState(null);
  const [error, setError] = useState('');

  const handleDownload = async (e) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError('');
    setVideoData(null);

    try {
      const res = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to fetch video');

      setVideoData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div className="fade-in" style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px' }}>
        <h1 style={{ fontSize: '4rem', fontWeight: '900', marginBottom: '1.5rem', background: 'var(--gradient-tiktok)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Tiktok Sin Watermark
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          Baixe vídeos do TikTok na melhor qualidade possível, instantaneamente e sem complicações. O preferido dos criadores.
        </p>
      </div>

      <div className="glass fade-in" style={{ padding: '2rem', width: '100%', maxWidth: '700px', boxShadow: 'var(--shadow-lg)' }}>
        <form onSubmit={handleDownload} style={{ display: 'flex', gap: '1rem' }}>
          <input
            type="text"
            placeholder="Cole o link do TikTok aqui..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '1rem 1.5rem',
              color: 'white',
              fontSize: '1rem',
              outline: 'none',
              transition: 'border-color 0.3s'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--secondary)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
          />
          <button
            disabled={loading}
            type="submit"
            style={{
              background: 'var(--gradient-tiktok)',
              border: 'none',
              borderRadius: '12px',
              padding: '0 2rem',
              color: 'white',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'transform 0.2s, opacity 0.2s',
              opacity: loading ? 0.7 : 1
            }}
            onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
            onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
          >
            {loading ? 'Processando...' : 'Download'}
          </button>
        </form>
        {error && <p style={{ color: '#ff4b4b', marginTop: '1rem', fontSize: '0.9rem' }}>{error}</p>}
      </div>

      {videoData && (
        <div className="glass fade-in" style={{ marginTop: '2rem', padding: '2rem', width: '100%', maxWidth: '700px', display: 'flex', gap: '2rem' }}>
          <img
            src={videoData.cover}
            alt="Preview"
            style={{ width: '180px', borderRadius: '12px', objectFit: 'cover', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
          />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>{videoData.title || 'Vídeo Encontrado!'}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>@{videoData.author}</p>
            <a
              href={videoData.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass"
              style={{
                display: 'inline-block',
                padding: '1rem 1.5rem',
                textAlign: 'center',
                fontWeight: 'bold',
                color: 'var(--secondary)',
                border: '1px solid var(--secondary)',
                borderRadius: '8px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'var(--secondary)';
                e.target.style.color = 'black';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = 'var(--secondary)';
              }}
            >
              Download HD (No Watermark)
            </a>
          </div>
        </div>
      )}

      <div style={{ marginTop: '6rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', maxWidth: '1000px' }}>
        <FeatureCard
          icon="🚀"
          title="Ultra Rápido"
          desc="Processamento em milissegundos para você não perder tempo."
        />
        <FeatureCard
          icon="💎"
          title="Qualidade Máxima"
          desc="Extraímos a versão original em 1080p sem perda de qualidade."
        />
        <FeatureCard
          icon="🔒"
          title="100% Seguro"
          desc="Não armazenamos seus dados nem os vídeos baixados."
        />
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="glass" style={{ padding: '2rem', textAlign: 'center' }}>
      <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{icon}</div>
      <h4 style={{ marginBottom: '0.5rem' }}>{title}</h4>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{desc}</p>
    </div>
  );
}
