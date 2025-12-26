import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Gramathu Glow - Natural & Authentic Herbal Care',
        short_name: 'Gramathu Glow',
        description: 'Shop authentic herbal and natural skincare products handcrafted in rural India.',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#166534', // Green-800
        icons: [
            {
                src: '/icon-192x192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/icon-512x512.png',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    };
}
