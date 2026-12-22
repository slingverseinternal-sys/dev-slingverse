"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Button } from '../ui/Button';
import { FilterSearchBar } from '../ui/FilterSearchBar';
import { ProposalForm } from '../ui/ProposalForm';

interface ContentListingPageProps<T> {
  heroTitle: React.ReactNode;
  heroDescription: string;
  heroBadge?: string;
  heroSummary?: string;
  checklistItems?: string[];
  sourcePage: string;
  items: T[];
  filters: string[];
  filterKey: string;
  searchKeys: string[];
  renderCard: (item: T, index: number) => React.ReactNode;
  onBackToHome?: () => void;
  emptyStateText?: string;
  itemsPerPage?: number;
}

export function ContentListingPage<T extends { id: string | number }>({
  heroTitle,
  heroDescription,
  heroBadge,
  heroSummary,
  checklistItems,
  sourcePage,
  items = [],
  filters = [],
  filterKey,
  searchKeys = [],
  renderCard,
  onBackToHome,
  emptyStateText = "No matching items found matching your criteria",
  itemsPerPage = 6,
}: ContentListingPageProps<T>) {
  const router = useRouter();
  const handleBackToHome = onBackToHome || (() => router.push('/'));

  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const handleScrollToForm = () => {
    document.getElementById('proposal-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  // Search and Category Filter Logic Combined
  const filteredItems = useMemo(() => {
    return items.filter((item: any) => {
      const itemCategory = item[filterKey];
      const matchFilter = activeFilter === "All" || itemCategory === activeFilter;

      if (!matchFilter) return false;

      if (searchQuery.trim() === "") return true;

      const query = searchQuery.toLowerCase();

      return searchKeys.some((key) => {
        const val = item[key];

        if (!val) return false;

        if (typeof val === 'string') {
          return val.toLowerCase().includes(query);
        }

        if (Array.isArray(val)) {
          return val.some(
            (itemVal) =>
              typeof itemVal === 'string' &&
              itemVal.toLowerCase().includes(query)
          );
        }

        return false;
      });
    });
  }, [items, activeFilter, searchQuery, filterKey, searchKeys]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter, searchQuery]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  const paginatedItems = useMemo(() => {
    return filteredItems.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [filteredItems, currentPage, itemsPerPage]);

  return (
    <div className="pt-24 bg-transparent min-h-screen text-slate-100">

      {/* Header Banner */}
      <section className="relative py-20 border-b border-white/10 bg-transparent overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-1" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl -z-1" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            <div className="max-w-3xl text-left lg:col-span-7 xl:col-span-7">

              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-white mb-6 leading-tight">
                {heroTitle}
              </h1>

              <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8">
                {heroDescription}
                {heroSummary && (
                  <span className="block mt-4">{heroSummary}</span>
                )}
              </p>

              {checklistItems && checklistItems.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 w-full max-w-md lg:max-w-none">
                  {checklistItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-center lg:justify-start gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-accent" />
                      </div>

                      <span className="text-sm font-semibold text-slate-300">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button
                  onClick={handleScrollToForm}
                  variant="primary"
                  size="lg"
                  className="rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Request a Proposal
                </Button>
              </div>
            </div>

            {/* Single Responsive Proposal Form */}
            <div className="block lg:col-span-5 xl:col-span-5">
              <div className="w-full max-w-xl mx-auto">
                <ProposalForm
                  id="proposal-form"
                  sourcePage={sourcePage as any}
                  variant="large"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Control Panel: Categorization & Search Bar */}
      <FilterSearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        filters={filters}
      />

      {/* Grid Content Section */}
      <section className="py-20 relative bg-transparent">
        <div className="max-w-7xl mx-auto px-6">

          {filteredItems.length === 0 ? (
            <div className="text-center py-20 bg-slate-950/40 backdrop-blur-md rounded-3xl border border-white/10 shadow-xl shadow-slate-900/20">
              <p className="text-slate-400 text-base font-bold">
                {emptyStateText}
              </p>

              <Button
                onClick={() => {
                  setActiveFilter("All");
                  setSearchQuery("");
                }}
                variant="secondary"
                size="sm"
                className="mt-4 bg-slate-900/60 border border-white/10 hover:bg-slate-800 text-slate-300 text-xs font-bold uppercase rounded-xl"
              >
                Reset Search Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {paginatedItems.map((item, index) =>
                    renderCard(item, index)
                  )}
                </AnimatePresence>
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-16">

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      setCurrentPage(prev => Math.max(prev - 1, 1))
                    }
                    className={`rounded-xl px-3 ${
                      currentPage === 1
                        ? 'opacity-50 pointer-events-none'
                        : ''
                    }`}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>

                  <div className="flex items-center gap-2 overflow-x-auto px-2 max-w-[60vw] scrollbar-hide">
                    {Array.from({ length: totalPages }).map((_, idx) => {
                      const pageNumber = idx + 1;
                      const isCurrent = currentPage === pageNumber;

                      return (
                        <button
                          key={idx}
                          onClick={() => setCurrentPage(pageNumber)}
                          className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-xl text-sm font-bold transition-all ${
                            isCurrent
                              ? "bg-accent text-white shadow-lg shadow-accent/20 border border-accent/50"
                              : "bg-slate-900/60 text-slate-400 border border-white/10 hover:border-white/20 hover:text-white"
                          }`}
                        >
                          {pageNumber}
                        </button>
                      );
                    })}
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      setCurrentPage(prev =>
                        Math.min(prev + 1, totalPages)
                      )
                    }
                    className={`rounded-xl px-3 ${
                      currentPage === totalPages
                        ? 'opacity-50 pointer-events-none'
                        : ''
                    }`}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>

                </div>
              )}
            </>
          )}

        </div>
      </section>

      {/* Dynamic Back Home Block */}
      <section className="py-12 bg-transparent border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Button
            onClick={handleBackToHome}
            variant="secondary"
            size="lg"
            className="rounded-2xl"
          >
            Explore Main Homepage
          </Button>
        </div>
      </section>

    </div>
  );
}
