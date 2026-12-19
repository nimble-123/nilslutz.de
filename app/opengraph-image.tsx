import { ImageResponse } from 'next/og'

export const alt = 'Nils Lutz - SAP Solution Architect & Lead Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Share image for LinkedIn, Slack & co. Generated at build time from the theme colors in app/globals.css.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '80px',
        background: '#f7f8fa',
        color: '#0b1220',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: '-0.02em' }}>Nils Lutz</div>
        <div style={{ fontSize: 40, color: '#5b6474' }}>SAP Solution Architect &amp; Lead Developer</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        <div style={{ fontSize: 34, lineHeight: 1.35, maxWidth: 980 }}>
          Clean Core target architectures, development standards and Side-by-Side Extensions on SAP BTP.
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: 28, color: '#1e63ff' }}>
          <div style={{ width: 48, height: 6, background: '#1e63ff', borderRadius: 3 }} />
          nilslutz.de
        </div>
      </div>
    </div>,
    size
  )
}
