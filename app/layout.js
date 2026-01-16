import './globals.css'

export const metadata = {
  title: 'TikTok Downloader - Premium SaaS',
  description: 'Download TikTok videos without watermark in HD quality',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <nav style={{
          padding: '1.5rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--glass-border)',
          backgroundColor: 'rgba(1, 1, 1, 0.8)',
          backdropFilter: 'blur(10px)',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--primary)' }}>Tik</span>
            <span style={{ color: 'var(--secondary)' }}>SaaS</span>
          </div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Home</a>
            <a href="#" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Features</a>
            <a href="#" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>API</a>
          </div>
        </nav>
        {children}
        <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)', borderTop: '1px solid var(--glass-border)' }}>
          <p>© 2026 TikSaaS Downloader. Premium Video Solutions.</p>
        </footer>
      </body>
    </html>
  )
}
