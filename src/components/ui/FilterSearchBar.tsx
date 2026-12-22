"use client";

import React, { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FilterSearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  filters: string[];
}

export const FilterSearchBar: React.FC<FilterSearchBarProps> = ({
  searchQuery,
  setSearchQuery,
  activeFilter,
  setActiveFilter,
  filters,
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);

  return (
    <section className="py-4 bg-blue-950/80 backdrop-blur-md border-b border-blue-900/50 sticky top-[72px] z-30 shadow-xl shadow-blue-900/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="w-full">

          {/* Mobile Layout (visible on screens < lg) */}
          <div className="flex flex-col gap-4 w-full lg:hidden">
            <div className="flex flex-row gap-3 items-stretch w-full">
              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  aria-label="Search content"
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-white hover:border-blue-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] focus:border-blue-400 focus:shadow-[0_0_15px_rgba(59,130,246,0.25)] focus:bg-white text-slate-900 rounded-xl py-3 pl-10 pr-4 text-xs font-medium focus:outline-none placeholder-slate-400 transition-all duration-300"
                />
              </div>

              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`flex items-center justify-center rounded-xl border transition-all cursor-pointer aspect-square px-3.5 ${
                  isFilterOpen || activeFilter !== "All"
                    ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20"
                    : "bg-white border-white text-slate-900 hover:text-blue-700 hover:border-blue-300 hover:bg-blue-50"
                }`}
                aria-label="Toggle Filters"
                aria-expanded={isFilterOpen}
                aria-controls="mobile-filter-options"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>

            <AnimatePresence>
              {isFilterOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div id="mobile-filter-options" className="flex flex-wrap gap-2 p-3 bg-slate-900/40 border border-white/10 rounded-2xl">
                    {filters.map((industry: string) => (
                      <button
                        key={industry}
                        onClick={() => {
                          setActiveFilter(industry);
                          setIsFilterOpen(false);
                        }}
                        aria-pressed={activeFilter === industry}
                        className={`px-3 py-1.5 inline-flex items-center justify-center rounded-xl text-xs font-black uppercase tracking-wider shrink-0 transition-all duration-300 border ${
                          activeFilter === industry
                            ? "bg-blue-600 text-white border-blue-500 scale-[1.02]"
                            : "bg-white text-slate-900 hover:bg-blue-50 hover:text-blue-700 border-white hover:border-blue-300 active:scale-95"
                        }`}
                      >
                        {industry}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Layout (visible on screens >= lg) */}
          <div className="hidden lg:flex flex-row gap-4 items-center justify-between w-full lg:flex-row-reverse lg:gap-6">
            <div className="relative flex-1 max-w-[280px] sm:max-w-[320px] lg:w-80 lg:max-w-none shrink-0">
              <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                aria-label="Search content"
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-white hover:border-blue-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] focus:border-blue-400 focus:shadow-[0_0_15px_rgba(59,130,246,0.25)] focus:bg-white text-slate-900 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium focus:outline-none placeholder-slate-400 transition-all duration-300"
              />
            </div>

            <div className="flex gap-2 py-1 w-full lg:w-auto lg:flex-wrap items-center">
              {filters.slice(0, 5).map((industry: string) => (
                <button
                  key={industry}
                  onClick={() => setActiveFilter(industry)}
                  aria-pressed={activeFilter === industry}
                  className={`px-3 py-1.5 inline-flex items-center justify-center transition-all duration-300 focus:outline-none rounded-xl text-xs font-black uppercase tracking-wider shrink-0 border ${
                    activeFilter === industry
                      ? "bg-blue-600 text-white border-blue-500 scale-[1.02]"
                      : "bg-white text-slate-900 hover:text-blue-700 hover:bg-blue-50 hover:border-blue-300 border-white active:scale-95"
                  }`}
                >
                  {industry}
                </button>
              ))}

              {filters.length > 5 && (
                <div
                  className="relative shrink-0"
                  onMouseEnter={() => setIsMoreDropdownOpen(true)}
                  onMouseLeave={() => setIsMoreDropdownOpen(false)}
                  onClick={() => setIsMoreDropdownOpen(!isMoreDropdownOpen)}
                >
                  <button
                    aria-expanded={isMoreDropdownOpen}
                    aria-controls="more-filter-options"
                    className={`px-3 py-1.5 inline-flex items-center justify-center transition-all duration-300 focus:outline-none rounded-xl text-xs font-black uppercase tracking-wider cursor-default border ${
                      filters.slice(5).includes(activeFilter)
                        ? "bg-blue-600 text-white border-blue-500 scale-[1.02]"
                        : "bg-white text-slate-900 hover:text-blue-700 hover:bg-blue-50 hover:border-blue-300 border-white active:scale-95"
                    }`}
                  >
                    {filters.slice(5).includes(activeFilter) ? activeFilter : 'More'} <span className="ml-1 opacity-50">▾</span>
                  </button>

                  {isMoreDropdownOpen && (
                    <div id="more-filter-options" className="absolute top-full mt-1 right-0 bg-white backdrop-blur-xl border border-slate-200 rounded-xl shadow-2xl flex flex-col z-[100] min-w-[160px] py-2 overflow-hidden">
                      {filters.slice(5).map((industry: string) => (
                        <button
                          key={industry}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveFilter(industry);
                            setIsMoreDropdownOpen(false);
                          }}
                          aria-pressed={activeFilter === industry}
                          className={`text-left px-4 py-2 text-[11px] font-black uppercase tracking-wider whitespace-nowrap transition-colors ${
                            activeFilter === industry
                              ? 'text-white bg-blue-600 border-l-2 border-blue-500'
                              : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50 hover:border-blue-500 border-l-2 border-transparent'
                          }`}
                        >
                          {industry}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
