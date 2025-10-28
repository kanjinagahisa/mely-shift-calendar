import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'mely shift calendar',
    short_name: 'mely',
    description: 'シフト表をカレンダーに追加',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#f9b5b5',
    icons: [
      {
        src: '/icon',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any' as const,
      },
    ],
  };
}

