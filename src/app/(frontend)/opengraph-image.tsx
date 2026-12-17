import { ImageResponse } from 'next/og'

import { getSiteSettings } from '@/lib/queries'

export const alt = 'RASHYA — Personal Portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Kartu Open Graph bawaan — digambar server-side dengan ImageResponse. */
export default async function OpenGraphImage() {
  let siteName = 'RASHYA'

  try {
    const settings = (await getSiteSettings()) as Record<string, unknown> | null
    if (typeof settings?.siteName === 'string' && settings.siteName) {
      siteName = settings.siteName
    }
  } catch {
    // fallback ke RASHYA
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #090F0D 0%, #101713 55%, #17211C 100%)',
          color: '#E6E9E2',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 140,
            height: 140,
            borderRadius: 32,
            border: '2px solid #304039',
            background: '#17211C',
            color: '#789987',
            fontSize: 72,
            fontWeight: 800,
          }}
        >
          R
        </div>
        <div style={{ display: 'flex', marginTop: 44, fontSize: 68, fontWeight: 800, letterSpacing: 14 }}>
          {siteName}
        </div>
        <div style={{ display: 'flex', marginTop: 18, fontSize: 26, color: '#A0AAA1', letterSpacing: 4 }}>
          PERSONAL PORTFOLIO
        </div>
        <div style={{ display: 'flex', width: 120, height: 2, marginTop: 36, background: '#789987' }} />
      </div>
    ),
    { ...size },
  )
}
