import React from 'react';
import Link from 'next/link';
import { FaLinkedin, FaInstagram, FaFacebook, FaYoutube, FaGlobe, FaTwitter, FaGithub, FaWhatsapp } from 'react-icons/fa';
import { fetchStrapi } from '@/lib/api';
import FooterVideoAdmin from "@/components/sections/FooterVideoAdmin";

const IconMap: Record<string, React.ElementType> = {
  Website: FaGlobe,
  LinkedIn: FaLinkedin,
  Instagram: FaInstagram,
  Facebook: FaFacebook,
  YouTube: FaYoutube,
  X: FaTwitter,
  GitHub: FaGithub,
  Whatsapp: FaWhatsapp,
};

const Footer = async () => {
  // Use the auth-free /api/global-data endpoint to avoid Strapi permission blocks
  const globalData = await fetchStrapi('global-data');
  const footerData = globalData?.footer || {};

  const globalSocials = footerData.socialLinks?.length ? footerData.socialLinks : [
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/company/slingverse-technology-private-limited/?viewAsMember=true' },
    { platform: 'Instagram', url: 'https://www.instagram.com/slingversetechnology/' },
    { platform: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61590633329923' },
    { platform: 'Whatsapp', url: 'https://wa.me/917044399907' },
  ];
  const footerLinks = [...(footerData.footerLinks || [])];
  if (footerLinks.length > 0 && !footerLinks.some((l: any) => l.url === '/faq' || l.url === 'https://slingverse.in/faq')) {
    footerLinks.push({ label: 'FAQs', url: '/faq' });
  }
  const copyrightText = footerData.copyrightText || `Copyright ${new Date().getFullYear()} SlingVerse Technology Pvt Ltd. All Rights Reserved.`;

  return (
    <footer className="bg-slate-950/40 border-t border-white/10 backdrop-blur-md pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Contact & Socials */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12 mb-12">
          <div className="flex flex-col md:flex-row flex-wrap gap-8 lg:gap-12 items-center">
            <div className="flex items-center gap-6">
              <div className="text-left">
                <h5 className="text-accent font-bold text-xl mb-1">Build your team</h5>
                <a href="mailto:contact@slingverse.in" className="text-slate-300 hover:text-accent transition-colors">
                  contact@slingverse.in
                </a>
              </div>
              <div className="h-12 w-px bg-white/10 hidden md:block" />
            </div>

            <div className="flex items-center gap-6">
              <div className="text-left">
                <h5 className="text-accent font-bold text-xl mb-1">Call / WhatsApp</h5>
                <span className="text-slate-300 font-medium select-all cursor-pointer">
                  +91 70443 99907
                </span>
              </div>
              <div className="h-12 w-px bg-white/10 hidden md:block" />
            </div>

            <div className="flex items-center gap-6">
              <div className="text-center">
                <h5 className="text-accent font-bold text-xl mb-1">SlingVerse Technology Pvt Ltd · Kolkata, India</h5>
                <span className="text-slate-300 font-medium select-all cursor-pointer">
                  <a
  href="https://www.google.com/maps/dir/?api=1&destination=SlingVerse%20Technology%20Pvt%20Ltd"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-3 px-5 py-0 rounded-full bg-blue-600 !text-white font-medium hover:bg-blue-700 transition-all no-underline"
>
  <FaGlobe className="w-4 h-4 !text-white" />
  <span className="!text-white">Get Directions</span>
</a>
                </span>
              </div>
              <div className="h-12 w-px bg-white/10 hidden md:block" />
            </div>
            
          </div>
      

          <div className="flex gap-4">
            {globalSocials.map((social: any, i: number) => {
              const IconComp = IconMap[social.platform] || FaGlobe;
              return (
                <a 
                  key={i} 
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  className="w-10 h-10 rounded-full bg-white border border-blue-200 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:border-blue-600 hover:text-white hover:scale-105 transition-all shadow-sm"
                >
                  <IconComp className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="h-px bg-white/10 w-full mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-row flex-wrap justify-between items-center gap-6 text-sm text-slate-400">
          <p className="flex flex-row flex-wrap items-center gap-2">
            <span>{copyrightText}</span>
            <span className="text-white/20">|</span>
            <span className="font-medium text-slate-300">Kolkata, India · AI & Software Development Company</span>
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.length > 0 ? footerLinks.map((link: any, idx: number) => (
              <React.Fragment key={idx}>
                <Link href={link.url} className="hover:text-accent transition-colors">{link.label}</Link>
                {idx < footerLinks.length - 1 && <div className="h-4 w-px bg-white/10 hidden md:block" />}
              </React.Fragment>
            )) : (
              <>
                <Link href="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link>
                <div className="h-4 w-px bg-white/10 hidden md:block" />
                <Link href="/terms-of-use" className="hover:text-accent transition-colors">Terms of Use</Link>
                <div className="h-4 w-px bg-white/10 hidden md:block" />
                <Link href="/sitemap.xml" className="hover:text-accent transition-colors">Sitemap</Link>
                <div className="h-4 w-px bg-white/10 hidden md:block" />
                <Link href="/blog" className="hover:text-accent transition-colors">Blog</Link>
                <div className="h-4 w-px bg-white/10 hidden md:block" />
                <Link href="/faq" className="hover:text-accent transition-colors">FAQs</Link>
              </>
            )}
          </div>
          <div className="flex items-center justify-center">
            <FooterVideoAdmin />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
