"use client";

import React from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { motion } from 'motion/react';
import { 
  CheckCircle, 
  Calendar, 
  Phone, 
  Mail, 
  ArrowLeft, 
  ShieldCheck, 
  Smartphone, 
  Zap, 
  ShoppingCart, 
  LifeBuoy, 
  Search,
  Check
} from 'lucide-react';
import { Button } from '../ui/Button';

const ThankYouPage: React.FC = () => {
  const coverItems = [
    "Your business goals and target audience",
    "Website features and functionality requirements",
    "Design preferences and branding",
    "SEO and lead generation opportunities",
    "Project timeline and budget expectations",
    "Recommended website solution for your business"
  ];

  const features = [
    {
      icon: Zap,
      title: "Custom Website Development",
      desc: "Tailored codebases optimized for peak speed, dynamic layouts, and custom features built from the ground up."
    },
    {
      icon: Search,
      title: "SEO-Friendly Websites",
      desc: "Semantic markups, clean schema structures, and optimized assets built in for high search engine visibility."
    },
    {
      icon: Smartphone,
      title: "Mobile Responsive Design",
      desc: "Seamless responsive adaptation ensuring your layout looks premium on iPhones, Androids, and desktops alike."
    },
    {
      icon: ShieldCheck,
      title: "Fast & Secure Development",
      desc: "Hardened security protocols, SSL compliance, and modern frameworks shielding your web applications."
    },
    {
      icon: ShoppingCart,
      title: "Ecommerce & CMS Expertise",
      desc: "High-conversion checkout paths, secure payment gateways, and intuitive content dashboard integrations."
    },
    {
      icon: LifeBuoy,
      title: "Dedicated Ongoing Support",
      desc: "Reliable post-launch checkups, continuous infrastructure maintenance, and prompt updates."
    }
  ];

  return (
    <div className="pt-24 bg-transparent min-h-screen text-slate-100 pb-24 relative overflow-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-1" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl -z-1" />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Success Confirmation Banner */}
        <section className="text-center py-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="w-20 h-20 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-accent/15"
          >
            <CheckCircle className="w-10 h-10 text-accent" />
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6 leading-tight"
          >
            Thank You! <br />
            <span className="text-accent text-3xl md:text-4xl">Your Request Has Been Successfully Submitted</span>
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-slate-300 text-lg leading-relaxed mb-6 font-medium"
          >
            {"Thank you for reaching out to us. We've received your inquiry and one of our website development experts will review your requirements and get back to you shortly."}
          </motion.p>
        </section>

        {/* Strategy Call Grid & Scheduler Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-24">
          
          {/* Call details (Left) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glow-border p-8 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md shadow-xl shadow-slate-900/20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-[10px] font-black uppercase tracking-wider mb-4">
                <Calendar className="w-3.5 h-3.5" /> Skip the wait
              </div>
              <h2 className="text-2xl font-display font-extrabold text-white mb-4">
                Book Your Free Strategy Consultation
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {"Want to discuss your project right away? Schedule a free strategy call with our team using the calendar. During the call, we'll discuss your goals, website requirements, timeline, and provide recommendations tailored to your business."}
              </p>

              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 border-t border-white/10 pt-6">
                {"What We'll Cover During The Call:"}
              </h3>
              <ul className="space-y-3">
                {coverItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-accent" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Immediate Help block */}
            <div className="glow-border p-8 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md shadow-xl shadow-slate-900/20 text-center lg:text-left">
              <h3 className="text-sm font-display font-extrabold text-white mb-2">Need Immediate Assistance?</h3>
              <p className="text-slate-400 text-xs mb-6">Feel free to call us or send us an email, and our team will be happy to assist you immediately.</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="tel:+917044399907" className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-white/10 bg-slate-900/60 text-slate-300 hover:text-white hover:border-white/20 transition-all text-xs font-bold uppercase tracking-wider">
                  <Phone className="w-4 h-4 text-accent" />
                  Call Us
                </a>
                <a href="mailto:contact@slingverse.in" className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-white/10 bg-slate-900/60 text-slate-300 hover:text-white hover:border-white/20 transition-all text-xs font-bold uppercase tracking-wider">
                  <Mail className="w-4 h-4 text-accent" />
                  Send Email
                </a>
              </div>
            </div>
          </div>

          {/* Calendly embed (Right) */}
          <div className="lg:col-span-7 glow-border p-2 md:p-4 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md shadow-2xl shadow-slate-900/35 relative overflow-hidden min-h-[730px]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-3xl -z-10" />
            
            {/* Calendly inline widget */}
            <div 
              className="calendly-inline-widget rounded-2xl w-full h-full" 
              data-url="https://calendly.com/contact-slingverse/30min" 
              style={{ minWidth: '320px', height: '700px' }}
            />
            <Script 
              src="https://assets.calendly.com/assets/external/widget.js" 
              strategy="afterInteractive" 
            />
          </div>
        </section>

        {/* Why Choose Us section */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-extrabold text-white mb-4">
              Why Partner With <span className="text-accent">SlingVerse</span>?
            </h2>
            <p className="text-slate-300 text-sm">
              We align top-tier software engineers, reliable cloud developers, and design strategists to ensure every digital element drives real business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="p-6 md:p-8 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md hover:border-accent/30 hover:shadow-[0_0_20px_rgba(14,165,233,0.1)] transition-all duration-300 glow-border flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-slate-900/60 border border-white/10 flex items-center justify-center shadow-md mb-6">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="text-base font-display font-extrabold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed font-medium">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer Navigation */}
        <section className="text-center border-t border-white/10 pt-16">
          <Link href="/">
            <Button variant="secondary" size="lg" className="rounded-2xl inline-flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]">
              <ArrowLeft className="w-5 h-5" /> Return to Homepage
            </Button>
          </Link>
        </section>

      </div>
    </div>
  );
};

export default ThankYouPage;
