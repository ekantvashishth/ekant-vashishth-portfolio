import Link from 'next/link';

export default function ContactPage() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#050816',
      color: '#f5f5f5',
      fontFamily: 'sans-serif',
      padding: '32px',
    }}>
      <div style={{
        maxWidth: '720px',
        width: '100%',
        border: '1px solid rgba(255,255,255,0.12)',
        background: 'rgba(255,255,255,0.02)',
        borderRadius: '20px',
        padding: '32px 28px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
      }}>
        <p style={{ letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 16 }}>
          Contact
        </p>

        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', margin: '0 0 16px' }}>
          Let&apos;s build something meaningful.
        </h1>

        <p style={{ fontSize: '1.05rem', lineHeight: 1.7, opacity: 0.85, marginBottom: 28 }}>
          I&apos;m open to product design, frontend engineering, creative web experiences, and collaborations.
        </p>

        <div style={{ display: 'grid', gap: '14px', fontSize: '1rem' }}>
          <a href="mailto:ekantvashishth@gmail.com" style={{ color: '#fff', textDecoration: 'none' }}>
            Email: ekantvashishth@gmail.com
          </a>
          <a href="https://github.com/ekantvashishth" target="_blank" rel="noreferrer" style={{ color: '#fff', textDecoration: 'none' }}>
            GitHub: github.com/ekantvashishth
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" style={{ color: '#fff', textDecoration: 'none' }}>
            LinkedIn: linkedin.com
          </a>
        </div>

        <div style={{ marginTop: 30 }}>
          <Link href="/" style={{
            display: 'inline-block',
            padding: '12px 20px',
            borderRadius: '999px',
            background: '#fff',
            color: '#050816',
            textDecoration: 'none',
            fontWeight: 700,
          }}>
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
