import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Rehmat Ali — Computer Engineering, GIK Institute';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Social preview card (LinkedIn, X, messaging apps), built at compile time from the real portrait. */
export default async function OpengraphImage() {
  const photo = await readFile(path.join(process.cwd(), 'public', 'profile.jpg'));
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0e0f10', color: '#ecEAE4', padding: 72 }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1, paddingRight: 48 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: '#c6f24e', textTransform: 'uppercase' }}>Computer Engineering · GIK Institute</div>
          <div style={{ fontSize: 96, marginTop: 20, lineHeight: 1 }}>Rehmat Ali</div>
          <div style={{ fontSize: 32, marginTop: 28, color: '#a6a69e', lineHeight: 1.35 }}>
            Embedded systems security, RISC-V firmware verification and applied machine learning
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            width: 360,
            height: 486,
            alignSelf: 'center',
            borderRadius: 24,
            overflow: 'hidden',
            border: '2px solid #2a2d31',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} alt="" width={486} height={486} style={{ objectFit: 'cover', objectPosition: 'top', width: 360, height: 486 }} />
        </div>
      </div>
    ),
    size,
  );
}
