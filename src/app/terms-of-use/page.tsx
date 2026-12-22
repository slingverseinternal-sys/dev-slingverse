import React from 'react';
import Link from 'next/link';
import { generateSeoMetadata } from '@/lib/seo';
import { ArrowLeft, FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  return generateSeoMetadata(
    'Terms of Use | SlingVerse - Custom AI & Software Engineering',
    'Review the corporate Terms of Use for visiting and utilizing the digital assets and software resources of SlingVerse.',
    '/terms-of-use'
  );
}

export default function TermsOfUsePage() {
  return (
    <div className="pt-28 bg-transparent min-h-screen text-slate-100 pb-24 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent-blue/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Navigation & Breadcrumbs */}
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/"
            className="w-10 h-10 rounded-full border border-white/10 bg-slate-900/60 flex items-center justify-center hover:bg-slate-800 hover:text-white transition-colors cursor-pointer group shadow-sm"
            aria-label="Back to Homepage"
          >
            <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
          </Link>
          <div className="flex gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-accent">Terms of Use</span>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-slate-950/40 backdrop-blur-md rounded-[2.5rem] border border-white/10 p-8 md:p-16 shadow-2xl shadow-slate-900/40 glow-border">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900/60 rounded-full text-accent text-xs font-bold uppercase tracking-wider mb-6 border border-white/10">
            <FileText className="w-3.5 h-3.5" />
            Last Updated: June 1, 2026
          </div>
          
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-none mb-8">
            Terms <span className="text-accent">of Use</span>
          </h1>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-8">
            Welcome to the SlingVerse corporate web portal (<Link href="/" className="text-accent hover:underline">www.slingverse.in</Link>). By browsing this website, accessing our technical case studies, or engaging our engineering team to design custom software and artificial intelligence frameworks, you agree to comply with the terms and conditions outlined below.
          </p>

          <div className="h-px bg-white/10 w-full my-8" />

          <div className="space-y-8 text-slate-300 text-sm md:text-base leading-relaxed">
            <section>
              <h2 className="text-white text-xl font-display font-extrabold mb-3">1. Intellectual Property & Brand Assets</h2>
              <p>
                All digital assets, page layouts, text descriptions, visual graphs, CSS variables, and source codes contained on this platform are the exclusive intellectual property of SlingVerse. You may not copy, reproduce, scrape, or distribute these assets for commercial purposes without explicit, signed consent from our director, Mr. Souvik Roy Chowdhury.
              </p>
            </section>

            <section>
              <h2 className="text-white text-xl font-display font-extrabold mb-3">2. Permissible Platform Utilization</h2>
              <p className="mb-4">
                You are granted a revocable, non-exclusive license to utilize this website to learn about our engineering capabilities. You explicitly agree not to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Deploy DDoS attacks or overload the Next.js/Vercel network servers.</li>
                <li>Submit fraudulent email addresses or duplicate messages through our helpline modules.</li>
                <li>Attempt to reverse engineer or extract private API configurations from our client bundle.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-white text-xl font-display font-extrabold mb-3">3. Service Contracts & Engineering Commitments</h2>
              <p>
                Any specific engineering milestones, custom code delivery timelines, database setup, or financial budgets are governed by dedicated Master Services Agreements (MSA) and Statement of Work (SOW) documents signed offline between SlingVerse and our clients. The technical resources showcased here serve as illustrative portfolios of our engineering capability.
              </p>
            </section>

            <section>
              <h2 className="text-white text-xl font-display font-extrabold mb-3">4. Limitation of Operational Liability</h2>
              <p>
                While our senior architects make every effort to display correct, up-to-date information, SlingVerse makes no guarantees concerning the absolute completeness or real-time accuracy of secondary blog advice or technical guides. SlingVerse stands entirely immune from any operational or financial damages resulting from direct or indirect reliance on these materials.
              </p>
            </section>

            <section>
              <h2 className="text-white text-xl font-display font-extrabold mb-3">5. Governing Juridical Jurisdictions</h2>
              <p>
                These Terms of Use are governed by the laws and legal structures of the Republic of India. Any litigation, contractual friction, or legal claims relating to your interaction with this platform will fall under the exclusive juridical authority of the courts of Kolkata, West Bengal, India.
              </p>
            </section>
          </div>

          <div className="h-px bg-white/10 w-full my-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <Link href="/" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full rounded-2xl">
                Explore Homepage
              </Button>
            </Link>
            <Link href="/privacy-policy" className="w-full sm:w-auto text-center sm:text-right">
              <span className="text-xs font-bold text-slate-400 hover:text-accent tracking-wider uppercase transition-colors cursor-pointer">
                Read Privacy Policy &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
