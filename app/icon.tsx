import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = {
  width: 512,
  height: 512,
};

export const contentType = 'image/png';

export default async function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: '400',
            height: '400',
            background: '#f9b5b5',
            borderRadius: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          {/* 羊の顔 */}
          <div
            style={{
              width: '200',
              height: '240',
              background: '#ffffff',
              borderRadius: '50%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            {/* 耳 */}
            <div
              style={{
                position: 'absolute',
                top: '20',
                left: '20',
                width: '40',
                height: '50',
                border: '4px solid #666',
                borderRadius: '50%',
                borderRight: 'none',
                transform: 'rotate(-30deg)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '20',
                right: '20',
                width: '40',
                height: '50',
                border: '4px solid #666',
                borderRadius: '50%',
                borderLeft: 'none',
                transform: 'rotate(30deg)',
              }}
            />
            
            {/* 目 */}
            <div
              style={{
                width: '16',
                height: '16',
                background: '#666',
                borderRadius: '50%',
                position: 'absolute',
                top: '80',
                left: '60',
              }}
            />
            <div
              style={{
                width: '16',
                height: '16',
                background: '#666',
                borderRadius: '50%',
                position: 'absolute',
                top: '80',
                right: '60',
              }}
            />
            
            {/* 鼻/口 */}
            <div
              style={{
                width: '40',
                height: '2',
                background: '#666',
                marginTop: '60',
              }}
            />
            <div
              style={{
                width: '2',
                height: '20',
                background: '#666',
                marginTop: '-2',
              }}
            />
          </div>
          
          {/* 足 */}
          <div
            style={{
              display: 'flex',
              gap: '40',
              marginTop: '20',
            }}
          >
            <div
              style={{
                width: '50',
                height: '30',
                background: '#666',
                borderRadius: '8px',
              }}
            />
            <div
              style={{
                width: '50',
                height: '30',
                background: '#666',
                borderRadius: '8px',
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
