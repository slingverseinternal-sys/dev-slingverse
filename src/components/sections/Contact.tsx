"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProposalForm } from '../ui/ProposalForm';
import { cmsContent } from '../../data/cmsContent';

interface ContactProps {
  data?: any;
  faqData?: any;
}

const Contact = ({ data, faqData }: ContactProps) => {
  const contact = data || {};
  const faq = faqData || cmsContent.faq;
  const [openIndex, setOpenIndex] = useState<number>(0);

  const handleFaqClick = (idx: number) => {
    const total = faq.items?.length || 0;
    if (total === 0) return;
    if (openIndex === idx) {
      // If clicking the active one to close it, open the next one (circular loop)
      setOpenIndex((idx + 1) % total);
    } else {
      setOpenIndex(idx);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none text-white">
            {contact.headerPrefix || "Have a "}
            <span className="text-accent">{contact.headerHighlighted || "Project in Mind?"}</span>
          </h2>
          <p className="sub-header-text text-lg max-w-xl mx-auto">
            {contact.description || "Get in touch with us to discuss your software, AI, or web development needs."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
          <div className="glow-border relative overflow-hidden border border-white/10 bg-slate-950/40 shadow-2xl backdrop-blur-md transition-all duration-300 p-6 md:p-8 rounded-[2.5rem] shadow-slate-900/40 flex flex-col justify-between h-full">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-3xl -z-10" />
            <div>
              <h3 className="font-display font-extrabold text-white text-2xl mb-8">
                <span className="text-accent">Frequently Asked Questions</span>
              </h3>
              
              <div className="space-y-4">
                {faq.items?.map((item: any, idx: number) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div 
                      key={idx} 
                      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-accent/40 bg-slate-900/60 shadow-lg shadow-accent/5' : 'border-white/10 bg-slate-950/40 hover:border-white/20 hover:bg-slate-900/40'}`}
                    >
                      <button
                        onClick={() => handleFaqClick(idx)}
                        className="w-full flex items-center justify-between p-5 text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-accent"
                        aria-expanded={isOpen}
                        aria-controls={`contact-faq-answer-${idx}`}
                      >
                        <span className={`text-base font-bold pr-6 transition-colors ${isOpen ? 'text-white' : 'text-slate-200'}`}>
                          {item.question}
                        </span>
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${isOpen ? 'bg-accent border-accent text-white rotate-180' : 'bg-transparent border-white/20 text-slate-400'}`}>
                          <ChevronDown className="w-4 h-4" />
                        </div>
                      </button>


<div
  id={`contact-faq-answer-${idx}`}
  hidden={!isOpen}
  className="px-5 pb-5 text-slate-300 text-sm leading-relaxed"
>
  <div
    dangerouslySetInnerHTML={{
      __html: item.answer || "",
    }}
  />
</div>

                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <ProposalForm 
            id="homepage-contact-form"
            sourcePage="Home" 
            variant="section"
            fieldsData={contact?.fields}
            title={<>{contact.formTitlePrefix}<span className="text-accent">{contact.formTitleHighlighted}</span></>}
            isOneStep={true}
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
