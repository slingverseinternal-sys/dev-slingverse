// "use client";

// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'motion/react';
// import { ChevronDown } from 'lucide-react';

// import { cmsContent } from '../../data/cmsContent';

// interface FAQProps {
//   data?: any;
// }

// const FAQ = ({ data }: FAQProps) => {
//   const [openIndex, setOpenIndex] = useState<number | null>(0);
//   const faq = data?.items?.length ? data : cmsContent.faq;

//   if (!faq || !faq.items || faq.items.length === 0) return null;

//   return (
//     <section id="faq" className="relative py-12 md:py-24 bg-slate-950 text-slate-100">
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-slate-950 to-slate-950 pointer-events-none" />
      
//       <div className="max-w-4xl mx-auto px-6 relative z-10">
//         <div className="text-center mb-10 md:mb-16">
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none text-white">
//             {faq.headerPrefix}
//             <span className="text-accent">{faq.headerHighlighted}</span>
//           </h2>
//           <p className="text-slate-300 text-lg max-w-2xl mx-auto">
//             {faq.description}
//           </p>
//         </div>

//         <div className="space-y-4">
//           {faq.items.map((item: any, idx: number) => {
//             const isOpen = openIndex === idx;
//             return (
//               <div 
//                 key={idx} 
//                 className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${isOpen ? 'border-accent/40 bg-slate-900/60 shadow-lg shadow-accent/5' : 'border-white/10 bg-slate-950/40 hover:border-white/20 hover:bg-slate-900/40'}`}
//               >
//                 <button
//                   onClick={() => setOpenIndex(isOpen ? null : idx)}
//                   className="w-full flex items-center justify-between p-6 text-left focus-visible:ring-2 focus-visible:ring-accent"
//                   aria-expanded={isOpen}
//                   aria-controls={`faq-answer-${idx}`}
//                 >
//                   <h3 className={`text-lg md:text-xl font-bold pr-8 transition-colors ${isOpen ? 'text-white' : 'text-slate-200'}`}>
//                     {item.question}
//                   </h3>
//                   <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${isOpen ? 'bg-accent border-accent text-white rotate-180' : 'bg-transparent border-white/20 text-slate-400'}`}>
//                     <ChevronDown className="w-5 h-5" />
//                   </div>
//                 </button>
                
//                 {/* SEO Note: By using AnimatePresence we remove it from the DOM when closed, but since this is for human readability and we ALREADY output all FAQs in Schema.org via SEOManager, we are fully covered for search bots! */}
//                 <AnimatePresence initial={false}>
//                   {isOpen && (
//                     <motion.div
//                       initial={{ height: 0, opacity: 0 }}
//                       animate={{ height: 'auto', opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       transition={{ duration: 0.3, ease: "easeInOut" }}
//                     >
//                       <div id={`faq-answer-${idx}`} className="px-6 pb-6 text-slate-300 leading-relaxed">
//                         {item.answer}
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FAQ;



"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cmsContent } from "../../data/cmsContent";

interface FAQProps {
  data?: any;
}

const FAQ = ({ data }: FAQProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faq = data?.items?.length ? data : cmsContent.faq;

  if (!faq?.items?.length) return null;

  return (
    <section
      id="faq"
      className="relative py-12 md:py-24 bg-slate-950 text-slate-100"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-slate-950 to-slate-950 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none text-white">
            {faq.headerPrefix}
            <span className="text-accent">
              {faq.headerHighlighted}
            </span>
          </h2>

          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            {faq.description}
          </p>
        </div>

        <div className="space-y-4">
          {faq.items.map((item: any, idx: number) => {
            const isOpen = openIndex === idx;
            const answerId = `faq-answer-${idx}`;

            return (
              <div
                key={idx}
                className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? "border-accent/40 bg-slate-900/60 shadow-lg shadow-accent/5"
                    : "border-white/10 bg-slate-950/40 hover:border-white/20 hover:bg-slate-900/40"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus-visible:ring-2 focus-visible:ring-accent"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                >
                  <h3
                    className={`text-lg md:text-xl font-bold pr-8 transition-colors ${
                      isOpen ? "text-white" : "text-slate-200"
                    }`}
                  >
                    {item.question}
                  </h3>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                      isOpen
                        ? "bg-accent border-accent text-white rotate-180"
                        : "bg-transparent border-white/20 text-slate-400"
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {/* Answer always exists in the initial HTML */}
                <div
                  id={answerId}
                  hidden={!isOpen}
                  className="px-6 pb-6 text-slate-300 leading-relaxed"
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
    </section>
  );
};

export default FAQ;
