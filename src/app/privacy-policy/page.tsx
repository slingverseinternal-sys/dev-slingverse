import React from 'react';
import Link from 'next/link';
import { generateSeoMetadata } from '@/lib/seo';
import { ArrowLeft, ShieldCheck, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  return generateSeoMetadata(
    'Privacy Policy | SlingVerse Technology Pvt Ltd',
    'Understand how SlingVerse collects, uses, processes, and protects your information, project data, and business correspondence.',
    '/privacy-policy'
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 bg-transparent min-h-screen text-slate-700 pb-24 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent-blue/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Navigation & Breadcrumbs */}
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/"
            className="w-10 h-10 rounded-full border border-slate-200/80 bg-white/80 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-colors cursor-pointer group shadow-sm"
            aria-label="Back to Homepage"
          >
            <ArrowLeft className="w-5 h-5 text-slate-500 group-hover:text-slate-900 transition-colors" />
          </Link>
          <div className="flex gap-2 text-xs font-bold uppercase tracking-widest text-slate-500">
            <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-accent">Privacy Policy</span>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] border border-slate-200/80 p-8 md:p-16 shadow-xl shadow-slate-200/50">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary-50 rounded-full text-accent text-xs font-bold uppercase tracking-wider mb-6 border border-primary-200/60 shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            Last Updated: September 18, 2026
          </div>
          
          <h1 className="text-slate-900 text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight mb-8">
            Privacy <span className="text-accent">Policy</span>
          </h1>

          <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed mb-8">
            <p>
              At <strong className="text-slate-900">SlingVerse Technology Pvt Ltd</strong> (“SlingVerse,” “we,” “our,” or “us”), we take the privacy, security, and confidentiality of our users, clients, prospective clients, and business partners seriously.
            </p>
            <p>
              This Privacy Policy explains how SlingVerse collects, uses, processes, stores, protects, and handles information when you visit or interact with our website, <a href="http://www.slingverse.in" target="_blank" rel="noopener noreferrer" className="text-accent font-medium hover:underline">www.slingverse.in</a>, contact us, request our services, or engage us for software development, AI automation, digital transformation, or related technology services.
            </p>
            <p>
              SlingVerse is headquartered in <strong className="text-slate-900">Kolkata, West Bengal, India</strong>, and provides AI and software development services to clients in India and internationally.
            </p>
            <p>
              By using our website or voluntarily providing information to us, you acknowledge the practices described in this Privacy Policy.
            </p>
          </div>

          <div className="h-px bg-slate-200/80 w-full my-8" />

          <div className="space-y-10 text-slate-600 text-sm md:text-base leading-relaxed">
            {/* Section 1 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                1. Information We Collect
              </h2>
              <p className="mb-4">
                We collect information that is reasonably necessary to respond to enquiries, understand project requirements, provide services, maintain business communications, and operate our website.
              </p>

              <h3 className="text-slate-900 text-base md:text-lg font-semibold mt-6 mb-3">
                1.1 Information You Provide
              </h3>
              <p className="mb-3">
                When you contact SlingVerse, request a quotation, submit an enquiry, or otherwise communicate with us, we may collect:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 mb-4 text-slate-600">
                <li>Full name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Company or organization name</li>
                <li>Service or solution requested</li>
                <li>Budget information, where provided</li>
                <li>Preferred contact time, where provided</li>
                <li>Project requirements or business requirements</li>
                <li>Technical requirements, specifications, documentation, or other project information</li>
                <li>Files or documents voluntarily submitted through our website</li>
                <li>Any other information you voluntarily provide</li>
              </ul>
              <div className="text-slate-600 text-xs md:text-sm bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
                Our website&apos;s enquiry form currently requests information including name, phone number, email address, required service, budget range, optional contact time, message/requirements, and optional document attachments. The form also includes an explicit consent mechanism for processing enquiry data.
              </div>

              <h3 className="text-slate-900 text-base md:text-lg font-semibold mt-6 mb-3">
                1.2 Automatically Collected Information
              </h3>
              <p className="mb-3">
                When you visit our website, certain technical or usage information may be collected automatically, including:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 mb-4 text-slate-600">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Device type</li>
                <li>Operating system</li>
                <li>Pages visited</li>
                <li>Website interaction information</li>
                <li>Date and time of access</li>
                <li>Referring website or source</li>
                <li>Security and diagnostic information</li>
              </ul>
              <div className="text-slate-600 text-xs md:text-sm bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
                SlingVerse&apos;s existing policy describes this category as anonymized analytical data used to optimize user interactions and detect security threats.
              </div>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                2. Project and Business Information
              </h2>
              <p className="mb-4">
                If you engage SlingVerse for software development, AI automation, cloud infrastructure, CRM/ERP development, web development, mobile applications, system modernization, or other technology services, you may provide business, technical, operational, or project information.
              </p>
              <p className="mb-3">Such information may include:</p>
              <ul className="list-disc pl-6 space-y-1.5 mb-4 text-slate-600">
                <li>Business requirements</li>
                <li>Technical specifications</li>
                <li>Software architecture information</li>
                <li>API documentation</li>
                <li>Database-related information</li>
                <li>Workflow and operational information</li>
                <li>System integration requirements</li>
                <li>Project documentation</li>
                <li>Other information necessary to deliver the agreed services</li>
              </ul>
              <p>
                SlingVerse will use such information only for legitimate business and project purposes, subject to the applicable agreement with the client.
              </p>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                3. How We Use Information
              </h2>
              <p className="mb-3">
                We may use information collected through our website or business interactions to:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 mb-4 text-slate-600">
                <li>Respond to enquiries and requests</li>
                <li>Prepare proposals and project quotations</li>
                <li>Understand customer requirements</li>
                <li>Communicate with prospective and existing clients</li>
                <li>Deliver contracted services</li>
                <li>Develop and maintain software and AI solutions</li>
                <li>Provide technical support and maintenance</li>
                <li>Manage project communications</li>
                <li>Improve our website and services</li>
                <li>Analyze website performance and user interactions</li>
                <li>Maintain security and detect potential threats or misuse</li>
                <li>Maintain appropriate business and operational records</li>
                <li>Comply with applicable legal and regulatory obligations</li>
              </ul>
              <p>
                We will not use personal information for purposes that are materially incompatible with the purpose for which it was collected, except where permitted or required by applicable law.
              </p>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                4. Consent and Lawful Processing
              </h2>
              <p className="mb-4">
                Where consent is required by applicable law, SlingVerse will seek consent before processing personal information for the relevant purpose.
              </p>
              <p className="mb-4">
                Our website&apos;s enquiry form provides an explicit consent mechanism for processing information submitted through the form in connection with an enquiry.
              </p>
              <p className="mb-3">
                Where permitted by applicable law, information may also be processed where necessary to:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-600">
                <li>Respond to a request made by you</li>
                <li>Perform or take steps toward a contract</li>
                <li>Protect legitimate business or security interests</li>
                <li>Comply with legal obligations</li>
                <li>Prevent fraud, abuse, or security threats</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                5. Your Privacy Rights
              </h2>
              <p className="mb-4">
                Subject to applicable law, including India&apos;s <strong className="text-slate-900">Digital Personal Data Protection framework</strong>, you may have rights relating to your personal information.
              </p>
              <p className="mb-4">These may include:</p>

              <div className="space-y-4 pl-2">
                <div>
                  <h3 className="text-slate-900 font-semibold text-base mb-1">Access and Information</h3>
                  <p className="text-slate-600">You may request information about the personal data we process about you, subject to applicable legal limitations.</p>
                </div>
                <div>
                  <h3 className="text-slate-900 font-semibold text-base mb-1">Correction</h3>
                  <p className="text-slate-600">You may request correction of inaccurate or incomplete personal information.</p>
                </div>
                <div>
                  <h3 className="text-slate-900 font-semibold text-base mb-1">Withdrawal of Consent</h3>
                  <p className="text-slate-600">Where processing is based on your consent, you may withdraw that consent by contacting us. Withdrawal of consent may affect our ability to provide certain services or respond to certain requests where processing is necessary for those purposes.</p>
                </div>
                <div>
                  <h3 className="text-slate-900 font-semibold text-base mb-1">Erasure</h3>
                  <p className="text-slate-600">You may request deletion of personal information where permitted by applicable law and where the information is no longer required for a legitimate or legally required purpose.</p>
                </div>
                <div>
                  <h3 className="text-slate-900 font-semibold text-base mb-1">Grievance Redressal</h3>
                  <p className="text-slate-600">You may contact our designated Grievance Officer regarding privacy concerns, data-processing questions, or complaints at <a href="mailto:contact@slingverse.in" className="text-accent font-medium hover:underline">contact@slingverse.in</a>.</p>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                6. Data Retention
              </h2>
              <p className="mb-4">
                SlingVerse does not intend to retain personal information indefinitely.
              </p>
              <p className="mb-3">
                We retain information for only as long as reasonably necessary for the purpose for which it was collected, including:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 mb-4 text-slate-600">
                <li>Responding to enquiries</li>
                <li>Delivering contracted services</li>
                <li>Maintaining project records</li>
                <li>Providing technical support</li>
                <li>Resolving disputes</li>
                <li>Maintaining legitimate business records</li>
                <li>Complying with applicable legal, accounting, tax, or regulatory requirements</li>
              </ul>
              <p className="mb-4">
                When personal information is no longer required, we may delete, securely dispose of, or anonymize it, subject to applicable legal and contractual requirements.
              </p>
              <div className="text-slate-600 text-xs md:text-sm bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
                Our existing website policy similarly states that identity information and project information may be deleted or anonymized after the relevant business purpose or contract is fulfilled, unless a longer retention period is required by Indian law.
              </div>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                7. Data Security
              </h2>
              <p className="mb-4">
                SlingVerse takes reasonable technical and organizational measures designed to protect personal information and project information against unauthorized access, misuse, alteration, disclosure, loss, or destruction.
              </p>
              <p className="mb-3">
                Depending on the nature of the service, our technology environments may incorporate security practices such as:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 mb-4 text-slate-600">
                <li>Encryption</li>
                <li>Secure authentication and session handling</li>
                <li>Access controls</li>
                <li>Secure APIs</li>
                <li>Vulnerability assessment</li>
                <li>Security monitoring</li>
                <li>Secure cloud infrastructure</li>
                <li>Database security</li>
                <li>Security-focused development practices</li>
              </ul>
              <div className="mb-3 text-slate-600 text-xs md:text-sm bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
                SlingVerse&apos;s website describes its security and compliance capabilities as including secure architectures, vulnerability assessments, and compliance-oriented technology solutions.
              </div>
              <p>
                However, no electronic storage or transmission method can be guaranteed to be completely secure.
              </p>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                8. Third-Party Service Providers and Data Processors
              </h2>
              <p className="mb-3">
                SlingVerse may work with third-party providers for services such as:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 mb-4 text-slate-600">
                <li>Cloud infrastructure</li>
                <li>Hosting</li>
                <li>Analytics</li>
                <li>Security</li>
                <li>Communication</li>
                <li>Software development</li>
                <li>Infrastructure management</li>
                <li>Business operations</li>
                <li>Payment processing, where applicable</li>
              </ul>
              <p className="mb-4">
                SlingVerse&apos;s technology stack and website reference infrastructure and technology providers including AWS, Google Cloud, Azure, Redis, Docker, Kubernetes, Vercel, Firebase, Cloudflare, and other technology platforms.
              </p>
              <p className="mb-4">
                The actual third-party services used for a particular website function or client project may vary.
              </p>
              <p>
                Where appropriate and legally required, SlingVerse seeks contractual or organizational safeguards governing the handling of personal information by relevant service providers.
              </p>
            </section>

            {/* Section 9 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                9. No Sale of Personal Information
              </h2>
              <p className="mb-4">
                SlingVerse does <strong className="text-slate-900">not sell or trade personal information</strong> to third parties.
              </p>
              <p className="mb-4">
                Information may be shared with service providers, contractors, technology partners, professional advisers, or authorities where necessary for legitimate business purposes, service delivery, legal compliance, or protection of rights and security.
              </p>
              <div className="text-slate-600 text-xs md:text-sm bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
                The existing SlingVerse Privacy Policy expressly states that the company does not sell or trade user data to third parties.
              </div>
            </section>

            {/* Section 10 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                10. Cookies and Analytics
              </h2>
              <p className="mb-4">
                SlingVerse may use cookies or similar technologies where necessary for website functionality, security, analytics, performance, or user experience.
              </p>
              <p className="mb-4">
                These technologies may allow us to understand how visitors interact with the website and help us improve its performance.
              </p>
              <p className="mb-4">
                You may control cookies through your browser settings. Certain website functions may not operate correctly if necessary cookies are disabled.
              </p>
              <p>
                Where third-party analytics or similar technologies are used, those providers may process information according to their respective privacy policies.
              </p>
            </section>

            {/* Section 11 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                11. Communications
              </h2>
              <p className="mb-3">
                If you contact SlingVerse, we may use the information you provide to communicate with you regarding:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 mb-4 text-slate-600">
                <li>Your enquiry</li>
                <li>Project requirements</li>
                <li>Quotations</li>
                <li>Consultations</li>
                <li>Service delivery</li>
                <li>Technical support</li>
                <li>Business correspondence</li>
                <li>Other communications reasonably related to your interaction with us</li>
              </ul>
              <p>
                Where permitted by law, we may also send relevant business or marketing communications. You may request to stop receiving non-essential promotional communications at any time.
              </p>
            </section>

            {/* Section 12 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                12. Children&apos;s Privacy
              </h2>
              <p className="mb-4">
                SlingVerse does not knowingly collect personal information directly from children in circumstances where such collection is prohibited by applicable law.
              </p>
              <p className="mb-4">
                Our services and business website are primarily intended for businesses, professionals, organizations, and other adult users.
              </p>
              <p className="mb-4">
                If a parent or legal guardian believes that a child has provided personal information to SlingVerse inappropriately, they may contact our Grievance Officer using the details below.
              </p>
              <div className="text-slate-600 text-xs md:text-sm bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
                SlingVerse&apos;s existing Privacy Policy also states that it does not knowingly collect personal data from minors and does not intend to implement behavioral tracking or targeted advertising in software systems intended for children.
              </div>
            </section>

            {/* Section 13 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                13. Client Confidentiality
              </h2>
              <p className="mb-4">
                Information supplied to SlingVerse as part of a client project may include confidential business, technical, operational, or commercial information.
              </p>
              <p className="mb-4">
                Such information will be handled in accordance with the applicable client agreement, confidentiality obligations, statements of work, and applicable law.
              </p>
              <p>
                Where required, additional contractual confidentiality and data-processing provisions may apply to individual projects.
              </p>
            </section>

            {/* Section 14 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                14. International Clients and Data Processing
              </h2>
              <p className="mb-4">
                SlingVerse serves clients in India and international markets. Depending on the service, infrastructure, technology providers, or client requirements involved, information may be processed or stored in locations outside India.
              </p>
              <p>
                Where applicable, SlingVerse will take reasonable steps to comply with relevant legal requirements concerning international data transfers and data processing.
              </p>
            </section>

            {/* Section 15 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                15. Third-Party Websites and Links
              </h2>
              <p className="mb-4">
                Our website may contain links to third-party websites, platforms, technology providers, social media platforms, or other external services.
              </p>
              <p className="mb-4">
                SlingVerse does not control the privacy practices of third-party websites.
              </p>
              <p>
                We encourage users to review the privacy policies of those third parties before providing personal information.
              </p>
            </section>

            {/* Section 16 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                16. Data Provided by Clients
              </h2>
              <p className="mb-4">
                When a client provides SlingVerse with personal information belonging to its employees, customers, users, contractors, or other individuals, the client remains responsible for ensuring that it has the appropriate rights, notices, consents, and legal basis required to provide such information to SlingVerse.
              </p>
              <p>
                Where SlingVerse processes such information on behalf of a client, the applicable client agreement or data-processing agreement may determine the respective responsibilities of the parties.
              </p>
            </section>

            {/* Section 17 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                17. Changes to This Privacy Policy
              </h2>
              <p className="mb-3">
                SlingVerse may update this Privacy Policy periodically to reflect changes in:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 mb-4 text-slate-600">
                <li>Our services</li>
                <li>Technology</li>
                <li>Data-processing practices</li>
                <li>Legal or regulatory requirements</li>
                <li>Security practices</li>
                <li>Business operations</li>
              </ul>
              <p className="mb-4">
                When we make material changes, we will update the <strong className="text-slate-900">“Last Updated”</strong> date at the beginning of this Privacy Policy.
              </p>
              <p>
                We encourage users to review this page periodically.
              </p>
            </section>

            {/* Section 18 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                18. Grievance Officer
              </h2>
              <p className="mb-4">
                For privacy complaints, data-related requests, or concerns regarding the processing of personal information, you may contact our designated Grievance Officer:
              </p>
              <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 space-y-3.5 shadow-xs">
                <p className="font-bold text-slate-900 text-base">Grievance Officer: Legal &amp; Compliance Team</p>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <span>Email: <a href="mailto:contact@slingverse.in" className="text-accent hover:underline font-semibold">contact@slingverse.in</a></span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <span>Phone: <a href="tel:+917044399907" className="text-accent hover:underline font-semibold">+91 70443 99907</a></span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <MapPin className="w-4 h-4 text-accent shrink-0" />
                  <span>Location: Kolkata, West Bengal, India</span>
                </div>
              </div>
              <p className="text-slate-500 text-xs mt-3">
                The Grievance Officer details correspond to the information currently published in SlingVerse&apos;s Privacy Policy.
              </p>
            </section>

            {/* Section 19 */}
            <section>
              <h2 className="text-slate-900 text-xl md:text-2xl font-display font-bold mb-4">
                19. Contact Us
              </h2>
              <p className="mb-4">
                For general enquiries regarding SlingVerse or this Privacy Policy:
              </p>
              <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 space-y-3.5 shadow-xs">
                <p className="font-bold text-slate-900 text-base">SlingVerse Technology Pvt Ltd</p>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <Globe className="w-4 h-4 text-accent shrink-0" />
                  <span>Website: <a href="http://www.slingverse.in" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">www.slingverse.in</a></span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <span>Email: <a href="mailto:contact@slingverse.in" className="text-accent hover:underline font-semibold">contact@slingverse.in</a></span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <span>Phone / WhatsApp: <a href="https://wa.me/917044399907" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">+91 70443 99907</a></span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <MapPin className="w-4 h-4 text-accent shrink-0" />
                  <span>Location: Kolkata, West Bengal, India</span>
                </div>
              </div>
            </section>

            <div className="pt-6 border-t border-slate-200/80 text-center text-xs text-slate-500 font-medium">
              © 2026 SlingVerse Technology Pvt Ltd. All Rights Reserved.
            </div>
          </div>

          <div className="h-px bg-slate-200/80 w-full my-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <Link href="/" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full rounded-2xl">
                Explore Homepage
              </Button>
            </Link>
            <Link href="/terms-of-use" className="w-full sm:w-auto text-center sm:text-right">
              <span className="text-xs font-bold text-slate-500 hover:text-accent tracking-wider uppercase transition-colors cursor-pointer">
                Read Terms of Use &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
