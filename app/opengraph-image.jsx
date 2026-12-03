import { ImageResponse } from 'next/og';
import { logo } from '@/lib/site';

export const runtime = 'edge';
export const alt = 'Smartvings — Engineering Digital Products That Move Business Forward';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 80px',
          background: 'linear-gradient(135deg, #FFFFFF 0%, #FFFFFF 22%, #EEF4FF 62%, #DCE9FF 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo.png} alt="" width={252} height={144} style={{ objectFit: 'contain' }} />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 22, fontWeight: 700, letterSpacing: 4, color: '#1A6FEB', marginBottom: 20 }}>
            IDEAS · ENGINEERING · REAL IMPACT
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 68, fontWeight: 800, lineHeight: 1.08, color: '#0C1322' }}>
            <span>Engineering Digital Products</span>
            <span style={{ display: 'flex' }}>
              <span style={{ marginRight: 18 }}>That Move</span>
              <span style={{ color: '#1A6FEB' }}>Business Forward.</span>
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24, color: '#4F5A6B' }}>
          <span>Custom software · SaaS · Cloud · AI</span>
          <span style={{ fontWeight: 700, color: '#0C1322' }}>smartvings.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
