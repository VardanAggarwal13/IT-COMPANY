'use client';

// Last-resort boundary: replaces the root layout, so it must render its own <html>/<body>.
export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0, background: '#FAFBFF', color: '#0C1322' }}>
        <div style={{ textAlign: 'center', padding: '1.5rem' }}>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>Something went wrong</h1>
          <p style={{ marginBottom: '1.5rem', color: '#4F5A6B' }}>Please reload the page.</p>
          <button onClick={() => reset()} style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', border: 0, background: '#1A6FEB', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
