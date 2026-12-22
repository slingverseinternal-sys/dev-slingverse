"use client";

import React from 'react';
import { ShieldCheck, Zap } from 'lucide-react';
import { ProposalForm } from '../ui/ProposalForm';

interface ContactPageProps {
  data?: unknown;
}

const ContactPage: React.FC<ContactPageProps> = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent pt-24 text-slate-100">
      <div className="absolute left-1/4 top-1/4 -z-10 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-96 w-96 rounded-full bg-accent-blue/5 blur-3xl" />

      <section className="w-full py-12 md:py-16" aria-labelledby="contact-form-heading">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex flex-col">
            <div className="mb-8 text-center">
              <h1 id="contact-form-heading" className="text-balance font-display text-3xl font-extrabold text-white md:text-5xl">
                Start your project conversation
              </h1>
              <p className="mt-3 mx-auto max-w-2xl text-pretty text-slate-300">
                Share the essentials below. We&apos;ll review your requirements and suggest a practical next step.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-accent" aria-hidden="true" />
                  Reply within one business day
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-accent-blue" aria-hidden="true" />
                  Confidential by default
                </span>
              </div>
            </div>

            <div className="flex-1">
              <ProposalForm
                id="dedicated-contact-form"
                sourcePage="Contact Page"
                variant="large"
                isOneStep
                title={<>Tell us about your <span className="text-accent">project</span></>}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-t border-white/10" aria-labelledby="location-heading">
        <div className="mx-auto max-w-7xl px-6 py-10 md:py-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 id="location-heading" className="font-display text-3xl font-extrabold text-white md:text-5xl">
                Find us in Kolkata
              </h2>
              <p className="mt-3 max-w-xl text-slate-300">
                Our delivery team serves clients across India and international markets from our Kolkata base.
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Space%20Nex%2C%20Kolkata"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-accent transition-colors hover:text-accent-blue"
            >
              Open in Google Maps
            </a>
          </div>
        </div>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7371.77862040492!2d88.39728544419964!3d22.508335806176117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027194ae2455bb%3A0x2768dca2c28bec62!2sSpace%20Nex!5e0!3m2!1sen!2sin!4v1782114769673!5m2!1sen!2sin"
          title="SlingVerse office at Space Nex in Kolkata"
          width="100%"
          height="520"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full"
        />
      </section>
    </div>
  );
};

export default ContactPage;
