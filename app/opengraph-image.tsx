import { ImageResponse } from 'next/og';

export const alt = 'mely';
export const size = {
  width: 512,
  height: 512,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#f9b5b5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ fontSize: 120 }}>🐑</div>
      </div>
    ),
    {
      ...size,
    }
  );
}

