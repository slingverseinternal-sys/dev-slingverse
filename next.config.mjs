// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     images: {
//         formats: ['image/avif', 'image/webp'],
//         minimumCacheTTL: 86400,
//         remotePatterns: [{
//                 protocol: 'https',
//                 hostname: 'images.unsplash.com',
//             },
//             {
//                 protocol: 'https',
//                 hostname: 'www.vectorlogo.zone',
//             },
//             {
//                 protocol: 'https',
//                 hostname: 'cdn.jsdelivr.net',
//             },
//             {
//                 protocol: 'https',
//                 hostname: 'raw.githubusercontent.com',
//             },
//             {
//                 protocol: 'https',
//                 hostname: 'upload.wikimedia.org',
//             },
//         ],
//     },
//     async redirects() {
//         return [{
//                 source: '/:path*',
//                 has: [{
//                     type: 'header',
//                     key: 'x-forwarded-proto',
//                     value: 'http',
//                 }, ],
//                 destination: 'https://www.slingverse.in/:path*',
//                 permanent: true,
//             },
//             {
//                 source: '/company',
//                 destination: '/about',
//                 permanent: true,
//             },
//             {
//                 source: '/company-faq',
//                 destination: '/faq',
//                 permanent: true,
//             },
//             {
//                 source: '/services/web-mobile-development',
//                 destination: '/services/mobile-app-development',
//                 permanent: true,
//             },
//         ];
//     },
//     async headers() {
//         return [{
//                 source: '/:path*',
//                 headers: [{
//                         key: 'X-Content-Type-Options',
//                         value: 'nosniff',
//                     },
//                     {
//                         key: 'X-Frame-Options',
//                         value: 'DENY',
//                     },
//                     {
//                         key: 'Strict-Transport-Security',
//                         value: 'max-age=31536000; includeSubDomains',
//                     },
//                     {
//                         key: 'Referrer-Policy',
//                         value: 'strict-origin-when-cross-origin',
//                     },
//                 ],
//             },
//             {
//                 source: '/:path*',
//                 has: [{
//                     type: 'host',
//                     value: 'dev.slingverse.in',
//                 }, ],
//                 headers: [{
//                     key: 'X-Robots-Tag',
//                     value: 'noindex, nofollow, noarchive',
//                 }, ],
//             },
//         ];
//     },
// };

// export default nextConfig;





/** @type {import('next').NextConfig} */
const nextConfig = {
    // Canonical URL format: no trailing slash except homepage.
    trailingSlash: false,

    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 86400,
        remotePatterns: [
            { protocol: 'https', hostname: 'images.unsplash.com' },
            { protocol: 'https', hostname: 'www.vectorlogo.zone' },
            { protocol: 'https', hostname: 'cdn.jsdelivr.net' },
            { protocol: 'https', hostname: 'raw.githubusercontent.com' },
            { protocol: 'https', hostname: 'upload.wikimedia.org' },
        ],
    },

    async headers() {
        return [{
                source: '/:path*',
                headers: [{
                        key: 'X-Content-Type-Options',
                        value: 'nosniff',
                    },
                    {
                        key: 'X-Frame-Options',
                        value: 'DENY',
                    },
                    {
                        key: 'Strict-Transport-Security',
                        value: 'max-age=31536000; includeSubDomains',
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'strict-origin-when-cross-origin',
                    },
                ],
            },
            {
                source: '/:path*',
                has: [{
                    type: 'host',
                    value: 'dev.slingverse.in',
                }, ],
                headers: [{
                    key: 'X-Robots-Tag',
                    value: 'noindex, nofollow, noarchive',
                }, ],
            },
        ];
    },
};

export default nextConfig;