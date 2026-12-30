import { ImageResponse } from 'next/og'

export const alt =
  'Outlast by Olajide Igbalaye. Clear thinking when life, work, or relationships test your footing.'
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
          backgroundColor: '#faf8f5',
          color: '#1c1917',
          padding: '64px 72px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 22,
            letterSpacing: 7,
            textTransform: 'uppercase',
          }}
        >
          <span style={{ fontWeight: 700 }}>Outlast</span>
          <span style={{ color: '#57534e', letterSpacing: 2, fontSize: 18, textTransform: 'none' }}>
            By Olajide Igbalaye
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div style={{ width: 56, height: 3, backgroundColor: '#3f5748' }} />
          <div
            style={{
              fontSize: 74,
              lineHeight: 1.06,
              letterSpacing: -1.5,
              fontWeight: 600,
              maxWidth: 940,
            }}
          >
            Clear thinking when life, work, or relationships test your footing.
          </div>
          <div style={{ fontSize: 24, color: '#57534e', letterSpacing: 3, textTransform: 'uppercase' }}>
            A four-step guide for heavy, empty, and loud seasons
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
