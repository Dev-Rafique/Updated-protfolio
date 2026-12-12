import { ImageResponse } from 'next/og'
import { site } from '@/lib/site'

export const alt = `${site.name} — ${site.title}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#16191d',
          color: '#eceef1',
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, color: '#7fd3ea', letterSpacing: 4 }}>RAFIQUE HASAN</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 68, fontWeight: 600, lineHeight: 1.1, maxWidth: 960 }}>
            Building Digital Experiences, Intelligent Systems & Scalable Solutions.
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#a3abb5' }}>{site.title}</div>
        </div>
      </div>
    ),
    size,
  )
}
