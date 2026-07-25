import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Smartvings — Custom Software Development & IT Services';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          background: '#080C18',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background glow blobs */}
        <div style={{
          position: 'absolute', top: '-120px', left: '-80px',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(109,40,217,0.35) 0%, transparent 70%)',
          borderRadius: '50%',
          display: 'flex',
        }} />
        <div style={{
          position: 'absolute', bottom: '-100px', right: '-60px',
          width: '440px', height: '440px',
          background: 'radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)',
          borderRadius: '50%',
          display: 'flex',
        }} />
        <div style={{
          position: 'absolute', top: '50%', right: '180px',
          width: '300px', height: '300px',
          background: 'radial-gradient(circle, rgba(109,40,217,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          display: 'flex',
        }} />

        {/* Top: logo row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Logo box */}
          <div style={{
            width: '56px', height: '56px',
            background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)',
            borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 32px rgba(124,58,237,0.5)',
          }}>
            <div style={{
              width: '28px', height: '28px',
              background: 'white',
              borderRadius: '50%',
              display: 'flex',
            }} />
          </div>
          <span style={{
            fontSize: '28px',
            fontWeight: '700',
            color: 'white',
            letterSpacing: '-0.5px',
          }}>
            Smart<span style={{ color: '#A78BFA' }}>vings</span>
          </span>

          {/* Spacer */}
          <div style={{ flex: 1, display: 'flex' }} />

          {/* Status badge */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '8px 18px',
            background: 'rgba(34,197,94,0.1)',
            border: '1px solid rgba(34,197,94,0.3)',
            borderRadius: '999px',
          }}>
            <div style={{
              width: '8px', height: '8px',
              background: '#22C55E',
              borderRadius: '50%',
            }} />
            <span style={{ fontSize: '14px', color: '#22C55E', fontWeight: '600' }}>
              Available for Projects
            </span>
          </div>
        </div>

        {/* Middle: main headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Tag */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            width: 'fit-content',
            padding: '6px 16px',
            background: 'rgba(124,58,237,0.15)',
            border: '1px solid rgba(124,58,237,0.35)',
            borderRadius: '999px',
          }}>
            <span style={{ fontSize: '13px', color: '#A78BFA', fontWeight: '600', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
              IT Services & Software Development
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{
              fontSize: '68px', fontWeight: '800',
              color: 'white',
              lineHeight: '1.05',
              letterSpacing: '-2px',
            }}>
              We Build Software
            </span>
            <span style={{
              fontSize: '68px', fontWeight: '800',
              background: 'linear-gradient(90deg, #7C3AED 0%, #06B6D4 100%)',
              backgroundClip: 'text',
              color: 'transparent',
              lineHeight: '1.05',
              letterSpacing: '-2px',
            }}>
              That Scales.
            </span>
          </div>

          <span style={{
            fontSize: '22px', color: '#94A3B8',
            lineHeight: '1.5', maxWidth: '680px',
          }}>
            Custom web apps, SaaS platforms, cloud solutions & digital products.
            50+ enterprise projects delivered worldwide.
          </span>
        </div>

        {/* Bottom: stats row */}
        <div style={{
          display: 'flex', gap: '48px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '32px',
        }}>
          {[
            { num: '50+',  label: 'Projects Delivered' },
            { num: '99%',  label: 'Client Retention' },
            { num: '5★',   label: 'Average Rating' },
            { num: '24h',  label: 'Response Time' },
          ].map(({ num, label }) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '28px', fontWeight: '800', color: 'white', letterSpacing: '-0.5px' }}>{num}</span>
              <span style={{ fontSize: '14px', color: '#64748B', fontWeight: '500' }}>{label}</span>
            </div>
          ))}

          <div style={{ flex: 1, display: 'flex' }} />

          {/* CTA hint */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)',
            borderRadius: '12px',
            boxShadow: '0 0 24px rgba(124,58,237,0.4)',
          }}>
            <span style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>smartvings.com</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [] }
  );
}
