import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { CosmicBackground } from '@/components/ui/CosmicBackground';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import { WhatsAppWidget } from '@/components/ui/WhatsAppWidget';
import SmoothScrolling from '@/components/SmoothScrolling';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.slingverse.in'),
  title: 'SlingVerse | AI Automation, Software, Web & App Development Company',
  description: 'SlingVerse provides AI automation, custom software development, website development, and mobile app development services for Indian and international clients. Contact us for scalable digital solutions.',
  applicationName: 'SlingVerse',
  authors: [{ name: 'SlingVerse Technology Pvt Ltd', url: 'https://www.slingverse.in' }],
  creator: 'SlingVerse Technology Pvt Ltd',
  publisher: 'SlingVerse Technology Pvt Ltd',
  // alternates: {
  //   canonical: '/',
  // },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo.svg',
    apple: '/logo.svg',
  },
  openGraph: {
    title: 'SlingVerse | AI Automation, Software, Web & App Development Company',
    description: 'SlingVerse provides AI automation, custom software development, website development, and mobile app development services for Indian and international clients. Contact us for scalable digital solutions.',
    url: 'https://www.slingverse.in',
    siteName: 'SlingVerse',
    images: [
      {
        url: 'https://www.slingverse.in/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18213094145"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'AW-18213094145');
            gtag('config', 'G-99S895Y34F');
          `}
        </Script>
        <meta name="google-site-verification" content="a8H2qyUKl-HCc8TmNEkXywpS40X6BalXPuxQuCF3-8w" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": "https://www.slingverse.in/#organization",
                "name": "SlingVerse Technology Pvt Ltd",
                "alternateName": "SlingVerse",
                "url": "https://www.slingverse.in",
                "logo": "https://www.slingverse.in/logo.svg",
                "email": "contact@slingverse.in",
                "telephone": "+91-7044399907",
                "foundingDate": "2023",
                "description": "SlingVerse Technology Pvt Ltd provides AI automation, software development, web development, mobile app development, CRM automation, and digital marketing services for businesses globally.",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Kolkata",
                  "addressRegion": "West Bengal",
                  "postalCode": "700001",
                  "addressCountry": "IN"
                },
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": "+91-7044399907",
                  "email": "contact@slingverse.in",
                  "contactType": "customer support",
                  "areaServed": ["IN", "US", "GB", "AU"],
                  "availableLanguage": ["English", "Hindi", "Bengali"]
                },
                "founder": {
                  "@type": "Person",
                  "name": "Souvik Roy Chowdhury",
                  "jobTitle": "Founder & CEO",
                  "worksFor": { "@id": "https://www.slingverse.in/#organization" },
                  "sameAs": "https://www.linkedin.com/company/slingverse-technology-private-limited/?viewAsMember=true"
                },
                "sameAs": [
                  "https://www.linkedin.com/company/slingverse-technology-private-limited/?viewAsMember=true",
                  "https://www.facebook.com/slingverse",
                  "https://www.instagram.com/slingverse",
                  "https://clutch.co/profile/slingverse",
                  "https://www.g2.com/sellers/slingverse"
                ]
              },
              {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": "https://www.slingverse.in/#localbusiness",
                "name": "SlingVerse Technology Pvt Ltd",
                "url": "https://www.slingverse.in",
                "image": "https://www.slingverse.in/logo.svg",
                "telephone": "+91-7044399907",
                "priceRange": "Custom project pricing",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Kolkata",
                  "addressRegion": "West Bengal",
                  "addressCountry": "IN"
                },
                "parentOrganization": {
                  "@id": "https://www.slingverse.in/#organization"
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "Service",
                "serviceType": "AI Automation, Custom Software, Web & Mobile App Development",
                "provider": {
                  "@type": "Organization",
                  "name": "SlingVerse Technology Pvt Ltd"
                },
                "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"]
              }
            ])
          }}
        />
      </head>
      <body suppressHydrationWarning className="antialiased min-h-screen selection:bg-accent/20 text-foreground relative bg-background">
        {/* <noscript>
          <div style={{ padding: '20px', backgroundColor: '#f8d7da', color: '#721c24', textAlign: 'center', zIndex: 9999, position: 'relative' }}>
            <strong>Please enable JavaScript.</strong> This site requires JavaScript to fully render interactive elements, sliders, and dynamic content.
          </div>
        </noscript> */}
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "x09op7qpig");
          `}
        </Script>
        <SmoothScrolling>
          <CosmicBackground />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppWidget />
        </SmoothScrolling>
      </body>
    </html>
  );
}
