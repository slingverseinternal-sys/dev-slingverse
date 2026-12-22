"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, BookOpen, Cpu, ShieldCheck, Server, Code, ArrowRight } from 'lucide-react';
import { glossaryTerms, GlossaryTerm } from '../../data/content/glossary';

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'AI & Data':
      return <Cpu className="w-5 h-5 text-accent" />;
    case 'Compliance & Security':
      return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
    case 'Cloud & DevOps':
      return <Server className="w-5 h-5 text-accent-blue" />;
    case 'Software Engineering':
      default:
      return <Code className="w-5 h-5 text-pink-400" />;
  }
};

const getCategoryStyle = (category: string) => {
  switch (category) {
    case 'AI & Data':
      return 'border-accent/20 bg-accent/5 text-accent';
    case 'Compliance & Security':
      return 'border-emerald-400/20 bg-emerald-400/5 text-emerald-400';
    case 'Cloud & DevOps':
      return 'border-accent-blue/20 bg-accent-blue/5 text-accent-blue';
    case 'Software Engineering':
      default:
      return 'border-pink-400/20 bg-pink-400/5 text-pink-400';
  }
};

export const GlossaryPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI & Data', 'Cloud & DevOps', 'Compliance & Security', 'Software Engineering'];

  const filteredTerms = glossaryTerms.filter((item) => {
    const matchesSearch = 
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.abbreviation && item.abbreviation.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-32 pb-24 bg-transparent min-h-screen text-slate-100 relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-blue/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900/60 rounded-full text-accent text-xs font-bold uppercase tracking-wider mb-6 border border-white/10">
            <BookOpen className="w-3.5 h-3.5" />
            Knowledge Hub
          </div>
          <h1 className="text-white text-4xl md:text-5xl lg:text-7xl font-display font-extrabold tracking-tight leading-none mb-6">
            Industry <span className="text-accent">Glossary</span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            A verified hub defining advanced artificial intelligence, custom software engineering, DevOps deployment stacks, and cloud compliance metrics. Designed for both business leaders and search crawler retrieval.
          </p>
        </div>

        {/* Search and Category Filters */}
        <div className="max-w-4xl mx-auto mb-16 space-y-6">
          {/* Search bar */}
          <div className="relative bg-slate-950/40 backdrop-blur-md rounded-2xl border border-white/10 p-2 glow-border flex items-center gap-3">
            <Search className="w-5 h-5 text-slate-400 pl-2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search terms, acronyms, or definitions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-0 outline-none focus:ring-0 text-white w-full pr-4 py-2 placeholder-slate-500 font-sans text-sm md:text-base"
              id="glossary-search"
            />
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-accent text-slate-950 border-accent shadow-lg shadow-accent/20'
                    : 'bg-slate-900/40 text-slate-300 border-white/10 hover:border-white/20 hover:bg-slate-900/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="text-slate-400 text-sm mb-8 flex items-center justify-between max-w-6xl mx-auto border-b border-white/5 pb-4">
          <span>Showing {filteredTerms.length} glossary terms</span>
          {searchQuery && (
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="text-accent hover:underline text-xs"
            >
              Clear search filters
            </button>
          )}
        </div>

        {/* Glossary terms list */}
        {filteredTerms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <AnimatePresence mode="popLayout">
              {filteredTerms.map((term, index) => (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  key={term.term}
                  className="bg-slate-950/40 backdrop-blur-md p-8 md:p-10 rounded-[2rem] border border-white/10 shadow-xl shadow-slate-900/20 hover:border-accent/30 hover:shadow-[0_0_30px_rgba(14,165,233,0.1)] glow-border flex flex-col justify-between transition-all duration-300 group"
                >
                  <div>
                    {/* Badge and Acronym */}
                    <div className="flex items-center justify-between mb-6">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${getCategoryStyle(term.category)}`}>
                        {getCategoryIcon(term.category)}
                        {term.category}
                      </span>
                      {term.abbreviation && (
                        <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest bg-slate-900/60 border border-white/5 px-2.5 py-0.5 rounded-md">
                          {term.abbreviation}
                        </span>
                      )}
                    </div>

                    {/* Term Title */}
                    <h3 className="font-display font-extrabold text-white text-2xl mb-4 group-hover:text-accent transition-colors">
                      {term.term}
                    </h3>

                    {/* Direct Definition Box */}
                    <p className="text-slate-200 bg-slate-950/60 border border-white/5 p-4 rounded-xl text-sm leading-relaxed mb-6 font-sans border-l-2 border-l-accent italic">
                      {term.definition}
                    </p>

                    {/* Detailed Analysis */}
                    <p className="text-slate-400 text-sm leading-relaxed font-sans mb-6">
                      {term.details}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-slate-500">slingverse.in / glossary</span>
                    <a
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-accent group-hover:text-white transition-colors"
                    >
                      Consult with engineers
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-24 bg-slate-950/20 rounded-[2rem] border border-white/5 max-w-4xl mx-auto">
            <p className="text-slate-400 text-lg">No glossary terms matched your current criteria.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-4 px-6 py-2.5 bg-slate-900 border border-white/10 hover:bg-slate-800 rounded-xl text-xs font-bold text-accent uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
export default GlossaryPage;
