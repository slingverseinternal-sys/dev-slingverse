// "use client";

// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'motion/react';
// import {
//   X, Menu, ChevronDown, ArrowRight, Phone,
//   Bot, Code, Globe, Smartphone, LineChart, Database,
//   Building2, HeartPulse, Landmark, Truck, Factory, GraduationCap,
//   BookOpen, Lightbulb, PenTool, Layout,
//   ShoppingCart, Compass, MonitorPlay, Wifi, Scale, Leaf,
//   MapPin, Rocket, Cloud, Cpu, Shield, Terminal, Layers, Network, Search, Coins, Target,
//   Code2, Settings, Plane, CreditCard, PlayCircle, Home, Car, Droplets, Utensils, Trophy, Briefcase
// } from 'lucide-react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { Button } from '../ui/Button';
// import { caseStudies } from '../../data/content/caseStudiesPage';
// import { blogPosts } from '../../data/content/blogPosts';
// import { services } from '../../data/content/services';
// import { industries } from '../../data/content/industries';
// import { getCaseStudyHref } from '@/lib/caseStudyUrls';

// const iconMap: Record<string, any> = {
//   Bot, Code, Globe, Smartphone, LineChart, Database,
//   Building2, HeartPulse, Landmark, Truck, Factory, GraduationCap,
//   BookOpen, Lightbulb, PenTool, Layout,
//   ShoppingCart, Compass, MonitorPlay, Wifi, Scale, Leaf,
//   MapPin, Rocket, Cloud, Cpu, Shield, Terminal, Layers, Network, Search, Coins, Target,
//   Code2, Settings, Plane, CreditCard, PlayCircle, Home, Car, Droplets, Utensils, Trophy, Briefcase
// };

// const servicesItems = services.list.map(s => ({
//   name: s.title,
//   href: s.href || '/services',
//   desc: s.desc,
//   icon: iconMap[s.iconName] || Bot
// }));

// const industriesItems = industries.list.map(ind => ({
//   name: ind.title,
//   href: '/industries',
//   desc: ind.desc || (ind.items ? ind.items.slice(0, 2).join(' & ') : ''),
//   icon: iconMap[ind.iconName] || Building2
// }));

// // Dynamically generate Case Studies categories and data
// const caseStudyCategories = ['All', ...Array.from(new Set(caseStudies.map(cs => cs.category || cs.industry).filter(Boolean)))];

// const caseStudiesData: Record<string, any[]> = {
//   'All': caseStudies.map(cs => ({
//     name: cs.shortTitle || cs.title,
//     href: getCaseStudyHref(cs),
//     desc: cs.subtitle || cs.shortChallenge || cs.challenge
//   }))
// };

// caseStudies.forEach(cs => {
//   const cat = cs.category || cs.industry;
//   if (cat) {
//     if (!caseStudiesData[cat]) {
//       caseStudiesData[cat] = [];
//     }
//     caseStudiesData[cat].push({
//       name: cs.shortTitle || cs.title,
//       href: getCaseStudyHref(cs),
//       desc: cs.subtitle || cs.shortChallenge || cs.challenge
//     });
//   }
// });

// // Dynamically generate Blog (Insights) categories and data
// const blogCategories = ['All', ...Array.from(new Set(blogPosts.map(post => post.category).filter(Boolean)))];

// const insightsData: Record<string, any[]> = {
//   'All': blogPosts.map(post => ({
//     name: post.title,
//     href: `/blog/${post.slug}`,
//     desc: post.excerpt,
//     icon: iconMap[post.iconName] || Bot
//   }))
// };

// blogPosts.forEach(post => {
//   const cat = post.category;
//   if (cat) {
//     if (!insightsData[cat]) {
//       insightsData[cat] = [];
//     }
//     insightsData[cat].push({
//       name: post.title,
//       href: `/blog/${post.slug}`,
//       desc: post.excerpt,
//       icon: iconMap[post.iconName] || Bot
//     });
//   }
// });

// const getCategoryIcon = (cat: string) => {
//   switch (cat.toLowerCase()) {
//     case 'all': return Layers;
//     case 'automation':
//     case 'ai automation':
//       return Bot;
//     case 'custom software development':
//     case 'custom software':
//     case 'engineering':
//       return Code;
//     case 'web development':
//       return Globe;
//     case 'healthcare':
//     case 'healthcare & hipaa':
//       return HeartPulse;
//     case 'design':
//       return PenTool;
//     case 'strategy':
//       return Lightbulb;
//     case 'business':
//       return Briefcase;
//     case 'infrastructure':
//       return Cloud;
//     case 'fintech':
//     case 'fintech & ledgers':
//       return Landmark;
//     case 'logistics':
//     case 'logistics & fleet':
//       return Truck;
//     default:
//       return Compass;
//   }
// };

// const caseStudiesItems = caseStudiesData['All'];
// const insightsItems = insightsData['All'];
// const mobileServicesItems = servicesItems.slice(0, 6);
// const mobileIndustriesItems = industriesItems.slice(0, 6);
// const mobileCaseStudiesItems = caseStudiesItems.slice(0, 4);
// const mobileInsightsItems = insightsItems.slice(0, 4);

// const IndianFlag = () => (
//   <span className="animate-waving-flag flex items-center shrink-0">
//     <svg
//       className="w-4 h-3 rounded-[2px] shadow-sm overflow-hidden"
//       viewBox="0 0 225 150"
//       xmlns="http://www.w3.org/2000/svg"
//       role="img"
//       aria-label="Indian Flag"
//     >
//       <rect width="225" height="50" fill="#FF9933" />
//       <rect y="50" width="225" height="50" fill="#FFFFFF" />
//       <rect y="100" width="225" height="50" fill="#138808" />
//       <circle cx="112.5" cy="75" r="20" fill="none" stroke="#000080" strokeWidth="2.5" />
//       <circle cx="112.5" cy="75" r="4" fill="#000080" />
//       {Array.from({ length: 24 }).map((_, i) => {
//         const angle = (i * 15 * Math.PI) / 180;
//         const x2 = 112.5 + 20 * Math.sin(angle);
//         const y2 = 75 - 20 * Math.cos(angle);
//         return (
//           <line
//             key={i}
//             x1="112.5"
//             y1="75"
//             x2={x2}
//             y2={y2}
//             stroke="#000080"
//             strokeWidth="1.2"
//           />
//         );
//       })}
//     </svg>
//   </span>
// );

// const Navbar = () => {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [activeCaseStudyFilter, setActiveCaseStudyFilter] = useState(caseStudyCategories[0]);
//   const [activeBlogFilter, setActiveBlogFilter] = useState(blogCategories[0]);

//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <header className="fixed top-0 left-0 right-0 z-50">
//       {/* Top Utility Announcement Bar */}
//       <div
//         className={`w-full border-b transition-colors duration-300 ${isScrolled
//           ? 'bg-slate-900/95 text-slate-200 border-blue-900/40 shadow-sm backdrop-blur-md'
//           : 'bg-slate-950/85 text-slate-200 border-white/10 backdrop-blur-md'
//           }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between text-xs gap-3 sm:gap-4">
//           <div className="flex items-center gap-2 min-w-0 shrink">
//             <IndianFlag />
//             <p className="text-[11px] md:text-xs font-medium text-slate-300 truncate">
//               <span className="hidden sm:inline">AI Automation &amp; Software Development Services in India</span>
//               <span className="sm:hidden">AI &amp; Software • India</span>
//             </p>
//           </div>

//           <div className="flex items-center gap-3 sm:gap-4 ml-auto shrink-0">
//             <a
//               href="tel:+917044399907"
//               className="flex items-center gap-1.5 font-bold text-accent hover:text-accent-light transition-colors whitespace-nowrap"
//               aria-label="Call Slingverse"
//             >
//               <Phone className="w-3 h-3 text-accent shrink-0" />
//               <span>+91 70443 99907</span>
//             </a>
//             <span className="text-slate-600 hidden lg:inline-block">|</span>
//             <span className="hidden lg:inline-block text-[11px] text-slate-300 whitespace-nowrap">
//               Monday – Saturday, 10:00 AM – 7:00 PM IST
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Main Navbar */}
//       <nav
//         className={`w-full transition-all duration-300 ${isScrolled ? 'bg-white border-b border-blue-200 shadow-md py-3.5' : 'bg-transparent py-4'
//           }`}
//       >
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="flex items-center justify-between">
//             <Link href="/" className="flex items-center w-64 gap-2 z-50 relative">
//               <Image
//                 src="/logo.svg"
//                 alt="SlingVerse home"
//                 width={160}
//                 height={40}
//                 priority
//                 className="h-10 w-auto object-contain hover:scale-105 transition-transform drop-shadow-md"
//               />
//               <span className="text-3xl font-bold text-accent tracking-tight">Slingverse</span>
//             </Link>

//             {/* Desktop Nav - Centered */}
//             <div className="hidden xl:flex items-center justify-center gap-2 flex-1">
//               {/* AI Spotlight button */}
//               <div className="relative h-12 flex items-center group">
//                 <Link className="transition-colors duration-200" href="/glossary">
//                   <div className="relative inline-flex group items-center">
//                     <div className="absolute -top-1.5 -left-1.5 z-10 bg-white rounded-full p-px text-blue-600 shadow-sm">
//                       <span className="inline-block text-blue-500 text-base mx-1 self-center leading-none animate-rock">✦</span>
//                     </div>
//                     <div className="relative rounded-xl p-[2px] overflow-hidden isolate shadow-sm">
//                       <div className="absolute -inset-full bg-[conic-gradient(#ef4444,#eab308,#22c55e,#3b82f6,#ef4444)] animate-[spin_4s_linear_infinite] z-[-1]"></div>
//                       <div className="relative bg-white rounded-[10px] px-3 py-0.5 flex items-center justify-center">
//                         <span className="font-semibold text-black">AI</span>
//                       </div>
//                     </div>
//                   </div>
//                 </Link>
//               </div>

//               {/* Case Studies Link + Dropdown */}
//               <div className="relative h-12 flex items-center group">
//                 <Link
//                   className="px-4 py-2 text-sm font-bold text-blue-800 hover:text-blue-700 transition-colors relative flex items-center gap-1 overflow-hidden"
//                   href="/case-studies"
//                 >
//                   <span className="relative z-10">Case Studies</span>
//                   <ChevronDown className="w-3 h-3 transition-transform duration-300 opacity-50 group-hover:rotate-180" />
//                   <span className="absolute inset-0 bg-blue-100/30 rounded-lg transform origin-bottom transition-transform duration-300 scale-y-0 group-hover:scale-y-100"></span>
//                 </Link>
//                 {/* Hover Bridge to prevent dropdown from vanishing */}
//                 <div className="absolute top-full left-0 right-0 h-8 bg-transparent pointer-events-none group-hover:pointer-events-auto" />

//                 {/* Case Studies Mega Menu */}
//                 <div className={`fixed left-0 w-full bg-white border-b border-blue-200 shadow-xl overflow-hidden transition-all duration-300 origin-top opacity-0 translate-y-2 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto z-50 flex ${isScrolled ? 'top-[94px]' : 'top-[106px]'}`}>
//                   <div className="max-w-7xl mx-auto flex w-full">

//                     {/* Left Column - Filters */}
//                     <div className="w-1/4 p-6 md:p-8 border-r border-blue-100 bg-blue-50/20">
//                       <h3 className="text-sm font-bold text-blue-950 mb-4">Categories</h3>
//                       <div className="flex flex-col gap-2">
//                         {caseStudyCategories.slice(0, 7).map((cat) => {
//                           const CatIcon = getCategoryIcon(cat);
//                           return (
//                             <button
//                               key={cat}
//                               onMouseEnter={() => setActiveCaseStudyFilter(cat)}
//                               aria-label={`Show ${cat} case studies`}
//                               className={`text-left px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${activeCaseStudyFilter === cat ? 'bg-blue-100 text-blue-900 font-bold' : 'text-blue-700 hover:text-blue-900 hover:bg-blue-50'}`}
//                             >
//                               <CatIcon className="w-4 h-4 text-blue-700/80" />
//                               {cat}
//                             </button>
//                           );
//                         })}
//                         {caseStudyCategories.length > 7 && (
//                           <Link
//                             href="/case-studies"
//                             className="text-left px-4 py-2 rounded-lg text-sm text-accent hover:text-accent-dark hover:bg-blue-50 font-semibold flex items-center gap-1 mt-1"
//                           >
//                             Explore More...
//                           </Link>
//                         )}
//                       </div>
//                     </div>

//                     {/* Middle Column - Articles */}
//                     <div className="w-5/12 p-6 md:p-8">
//                       <div className="mb-6 flex items-center justify-between border-b border-blue-100 pb-4">
//                         <h3 className="text-xl font-bold text-blue-950">Case Studies</h3>
//                         <Link href="/case-studies" className="text-sm text-accent hover:underline flex items-center gap-1">
//                           View all <ArrowRight className="w-4 h-4" />
//                         </Link>
//                       </div>
//                       <div className="grid grid-cols-1 gap-4">
//                         {caseStudiesData[activeCaseStudyFilter]?.slice(0, 3).map((item: any) => (
//                           <Link
//                             key={item.name}
//                             href={item.href}
//                             className="p-4 rounded-xl bg-white hover:bg-blue-50/50 border border-blue-100 hover:border-blue-200 transition-all group/item"
//                           >
//                             <span className="block text-sm font-bold text-blue-950 group-hover/item:text-accent transition-colors mb-1">
//                               {item.name}
//                             </span>
//                             <span className="block text-[11px] text-blue-700 leading-relaxed">
//                               {item.desc}
//                             </span>
//                           </Link>
//                         ))}
//                         {caseStudiesData[activeCaseStudyFilter]?.length > 3 && (
//                           <Link
//                             href="/case-studies"
//                             className="text-sm text-accent hover:text-accent-dark hover:underline flex items-center gap-1 font-bold mt-2 pl-2"
//                           >
//                             Explore more <ArrowRight className="w-4 h-4" />
//                           </Link>
//                         )}
//                       </div>
//                     </div>

//                     {/* Right Panel - Engagement Models */}
//                     <div className="w-1/3 bg-blue-50/20 p-6 md:p-8 border-l border-blue-100">
//                       <h3 className="text-sm font-bold text-blue-950 mb-3">Engagement Models</h3>
//                       <p className="text-[11px] text-blue-700 mb-6 leading-relaxed">Flexible partnerships. Predictable outcomes.</p>
//                       <div className="space-y-4">
//                         <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
//                           <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Staff Augmentation</h4>
//                           <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">Access top-tier talent on demand. Dedicated, hourly, or flexible.</p>
//                         </Link>
//                         <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
//                           <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Project-Based Delivery</h4>
//                           <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">End-to-end ownership of outcomes with full-cycle delivery.</p>
//                         </Link>
//                         <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
//                           <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Consulting Partner</h4>
//                           <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">Strategic advisory, architecture review, and roadmap design.</p>
//                         </Link>
//                       </div>
//                     </div>

//                   </div>
//                 </div>
//               </div>

//               {/* Services Link + Dropdown */}
//               <div className="relative h-12 flex items-center group">
//                 <Link
//                   className="px-4 py-2 text-sm font-bold text-blue-800 hover:text-blue-700 transition-colors relative flex items-center gap-1 overflow-hidden"
//                   href="/services"
//                 >
//                   <span className="relative z-10">Services</span>
//                   <ChevronDown className="w-3 h-3 transition-transform duration-300 opacity-50 group-hover:rotate-180" />
//                   <span className="absolute inset-0 bg-blue-100/30 rounded-lg transform origin-bottom transition-transform duration-300 scale-y-0 group-hover:scale-y-100"></span>
//                 </Link>
//                 {/* Hover Bridge to prevent dropdown from vanishing */}
//                 <div className="absolute top-full left-0 right-0 h-8 bg-transparent pointer-events-none group-hover:pointer-events-auto" />

//                 {/* Services Mega Menu */}
//                 <div className={`fixed left-0 w-full bg-white border-b border-blue-200 shadow-xl overflow-hidden transition-all duration-300 origin-top opacity-0 translate-y-2 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto z-50 flex ${isScrolled ? 'top-[94px]' : 'top-[106px]'}`}>
//                   <div className="max-w-7xl mx-auto flex w-full">
//                     <div className="w-2/3 p-6 md:p-8">
//                       <div className="mb-6 flex items-center justify-between border-b border-blue-100 pb-4">
//                         <h3 className="text-xl font-bold text-blue-950">Our Services</h3>
//                         <Link href="/services" className="text-sm text-accent hover:underline flex items-center gap-1">
//                           View all <ArrowRight className="w-4 h-4" />
//                         </Link>
//                       </div>
//                       <div className="grid grid-cols-3 gap-x-6 gap-y-4">
//                         {servicesItems.map((item) => {
//                           const Icon = item.icon;
//                           return (
//                             <Link
//                               key={item.name}
//                               href={item.href}
//                               className="p-3 rounded-xl hover:bg-blue-50 flex items-center gap-3 transition-colors group/item"
//                             >
//                               <div className="bg-blue-50 p-2 rounded-lg text-accent group-hover/item:bg-accent group-hover/item:text-white transition-colors flex-shrink-0">
//                                 <Icon className="w-5 h-5" />
//                               </div>
//                               <span className="text-sm font-bold text-blue-900 group-hover/item:text-blue-700 transition-colors">
//                                 {item.name}
//                               </span>
//                             </Link>
//                           );
//                         })}
//                       </div>
//                     </div>
//                     {/* Right Panel */}
//                     <div className="w-1/3 bg-blue-50/20 p-6 md:p-8 border-l border-blue-100">
//                       <h3 className="text-sm font-bold text-blue-950 mb-3">Engagement Models</h3>
//                       <p className="text-[11px] text-blue-700 mb-6 leading-relaxed">Flexible partnerships. Predictable outcomes.</p>
//                       <div className="space-y-4">
//                         <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
//                           <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Staff Augmentation</h4>
//                           <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">Access top-tier talent on demand. Dedicated, hourly, or flexible.</p>
//                         </Link>
//                         <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
//                           <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Project-Based Delivery</h4>
//                           <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">End-to-end ownership of outcomes with full-cycle delivery.</p>
//                         </Link>
//                         <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
//                           <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Consulting Partner</h4>
//                           <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">Strategic advisory, architecture review, and roadmap design.</p>
//                         </Link>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Industries Link + Dropdown */}
//               <div className="relative h-12 flex items-center group">
//                 <Link
//                   className="px-4 py-2 text-sm font-bold text-blue-800 hover:text-blue-700 transition-colors relative flex items-center gap-1 overflow-hidden"
//                   href="/industries"
//                 >
//                   <span className="relative z-10">Industries</span>
//                   <ChevronDown className="w-3 h-3 transition-transform duration-300 opacity-50 group-hover:rotate-180" />
//                   <span className="absolute inset-0 bg-blue-100/30 rounded-lg transform origin-bottom transition-transform duration-300 scale-y-0 group-hover:scale-y-100"></span>
//                 </Link>
//                 {/* Hover Bridge to prevent dropdown from vanishing */}
//                 <div className="absolute top-full left-0 right-0 h-8 bg-transparent pointer-events-none group-hover:pointer-events-auto" />

//                 {/* Industries Mega Menu */}
//                 <div className={`fixed left-0 w-full bg-white border-b border-blue-200 shadow-xl overflow-hidden transition-all duration-300 origin-top opacity-0 translate-y-2 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto z-50 flex ${isScrolled ? 'top-[94px]' : 'top-[106px]'}`}>
//                   <div className="max-w-7xl mx-auto flex w-full">
//                     <div className="w-full p-6 md:p-8">
//                       <div className="mb-6 flex items-center justify-between border-b border-blue-100 pb-4">
//                         <h3 className="text-xl font-bold text-blue-950">Industries We Serve</h3>
//                         <Link href="/industries" className="text-sm text-accent hover:underline flex items-center gap-1">
//                           View all <ArrowRight className="w-4 h-4" />
//                         </Link>
//                       </div>
//                       <div className="grid grid-cols-4 gap-x-6 gap-y-4">
//                         {industriesItems.map((item) => {
//                           const Icon = item.icon;
//                           return (
//                             <Link
//                               key={item.name}
//                               href={item.href}
//                               className="p-3 rounded-xl hover:bg-blue-50 flex items-center gap-3 transition-colors group/item"
//                             >
//                               <div className="bg-blue-50 p-2 rounded-lg text-accent group-hover/item:bg-accent group-hover/item:text-white transition-colors flex-shrink-0">
//                                 <Icon className="w-5 h-5" />
//                               </div>
//                               <span className="text-sm font-bold text-blue-900 group-hover/item:text-blue-700 transition-colors">
//                                 {item.name}
//                               </span>
//                             </Link>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Insights Link + Dropdown */}
//               <div className="relative h-12 flex items-center group">
//                 <Link
//                   className="px-4 py-2 text-sm font-bold text-blue-800 hover:text-blue-700 transition-colors relative flex items-center gap-1 overflow-hidden"
//                   href="/blog"
//                 >
//                   <span className="relative z-10">Insights</span>
//                   <ChevronDown className="w-3 h-3 transition-transform duration-300 opacity-50 group-hover:rotate-180" />
//                   <span className="absolute inset-0 bg-blue-100/30 rounded-lg transform origin-bottom transition-transform duration-300 scale-y-0 group-hover:scale-y-100"></span>
//                 </Link>
//                 {/* Hover Bridge to prevent dropdown from vanishing */}
//                 <div className="absolute top-full left-0 right-0 h-8 bg-transparent pointer-events-none group-hover:pointer-events-auto" />

//                 {/* Insights Mega Menu */}
//                 <div className={`fixed left-0 w-full bg-white border-b border-blue-200 shadow-xl overflow-hidden transition-all duration-300 origin-top opacity-0 translate-y-2 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto z-50 flex ${isScrolled ? 'top-[94px]' : 'top-[106px]'}`}>
//                   <div className="max-w-7xl mx-auto flex w-full">

//                     {/* Left Column - Filters */}
//                     <div className="w-1/4 p-6 md:p-8 border-r border-blue-100 bg-blue-50/20">
//                       <h3 className="text-sm font-bold text-blue-950 mb-4">Categories</h3>
//                       <div className="flex flex-col gap-2">
//                         {blogCategories.slice(0, 7).map((cat) => {
//                           const CatIcon = getCategoryIcon(cat);
//                           return (
//                             <button
//                               key={cat}
//                               onMouseEnter={() => setActiveBlogFilter(cat)}
//                               aria-label={`Show ${cat} insights`}
//                               className={`text-left px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${activeBlogFilter === cat ? 'bg-blue-100 text-blue-900 font-bold' : 'text-blue-700 hover:text-blue-900 hover:bg-blue-50'}`}
//                             >
//                               <CatIcon className="w-4 h-4 text-blue-700/80" />
//                               {cat}
//                             </button>
//                           );
//                         })}
//                         {blogCategories.length > 7 && (
//                           <Link
//                             href="/blog"
//                             className="text-left px-4 py-2 rounded-lg text-sm text-accent hover:text-accent-dark hover:bg-blue-50 font-semibold flex items-center gap-1 mt-1"
//                           >
//                             Explore More...
//                           </Link>
//                         )}
//                       </div>
//                     </div>

//                     {/* Middle Column - Articles */}
//                     <div className="w-5/12 p-6 md:p-8">
//                       <div className="mb-6 flex items-center justify-between border-b border-blue-100 pb-4">
//                         <h3 className="text-xl font-bold text-blue-950">Latest Insights</h3>
//                         <Link href="/blog" className="text-sm text-accent hover:underline flex items-center gap-1">
//                           View all <ArrowRight className="w-4 h-4" />
//                         </Link>
//                       </div>
//                       <div className="grid grid-cols-1 gap-4">
//                         {insightsData[activeBlogFilter]?.slice(0, 3).map((item: any) => {
//                           const Icon = item.icon;
//                           return (
//                             <Link
//                               key={item.name}
//                               href={item.href}
//                               className="p-4 rounded-xl bg-white hover:bg-blue-50/50 border border-blue-100 hover:border-blue-200 transition-all group/item flex items-start gap-3"
//                             >
//                               <div className="bg-blue-50 p-2 rounded-lg text-accent mt-0.5 border border-blue-100 group-hover/item:border-blue-200 transition-colors">
//                                 <Icon className="w-4 h-4" />
//                               </div>
//                               <div>
//                                 <span className="block text-sm font-bold text-blue-950 group-hover/item:text-accent transition-colors mb-1">
//                                   {item.name}
//                                 </span>
//                                 <span className="block text-[11px] text-blue-700 leading-relaxed">
//                                   {item.desc}
//                                 </span>
//                               </div>
//                             </Link>
//                           );
//                         })}
//                         {insightsData[activeBlogFilter]?.length > 3 && (
//                           <Link
//                             href="/blog"
//                             className="text-sm text-accent hover:text-accent-dark hover:underline flex items-center gap-1 font-bold mt-2 pl-2"
//                           >
//                             Explore more <ArrowRight className="w-4 h-4" />
//                           </Link>
//                         )}
//                       </div>
//                     </div>

//                     {/* Right Panel - Engagement Models */}
//                     <div className="w-1/3 bg-blue-50/20 p-6 md:p-8 border-l border-blue-100">
//                       <h3 className="text-sm font-bold text-blue-950 mb-3">Engagement Models</h3>
//                       <p className="text-[11px] text-blue-700 mb-6 leading-relaxed">Flexible partnerships. Predictable outcomes.</p>
//                       <div className="space-y-4">
//                         <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
//                           <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Staff Augmentation</h4>
//                           <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">Access top-tier talent on demand. Dedicated, hourly, or flexible.</p>
//                         </Link>
//                         <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
//                           <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Project-Based Delivery</h4>
//                           <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">End-to-end ownership of outcomes with full-cycle delivery.</p>
//                         </Link>
//                         <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
//                           <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Consulting Partner</h4>
//                           <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">Strategic advisory, architecture review, and roadmap design.</p>
//                         </Link>
//                       </div>
//                     </div>

//                   </div>
//                 </div>
//               </div>

//               {/* Company Link */}
//               <div className="relative h-12 flex items-center group">
//                 <Link
//                   className="px-4 py-2 text-sm font-bold text-blue-800 hover:text-blue-700 transition-colors relative flex items-center overflow-hidden"
//                   href="/about"
//                 >
//                   <span className="relative z-10">Company</span>
//                   <span className="absolute inset-0 bg-blue-100/30 rounded-lg transform origin-bottom transition-transform duration-300 scale-y-0 group-hover:scale-y-100"></span>
//                 </Link>
//               </div>
//             </div>

//             {/* Right Actions (Phone + CTA) */}
//             <div className="hidden xl:flex items-center justify-end gap-4 z-50 relative">
//               <Link href="/contact" className="inline-block">
//                 <Button
//                   variant="primary"
//                   className="rounded-full shadow-lg shadow-accent-blue/20"
//                 >
//                   Get a Quote
//                 </Button>
//               </Link>
//             </div>

//             {/* Mobile Toggle */}
//             <Button
//               variant="ghost"
//               size="sm"
//               className="xl:hidden text-blue-950 hover:text-accent hover:bg-transparent px-2 z-50 relative"
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
//               aria-expanded={isMobileMenuOpen}
//               aria-controls="mobile-navigation"
//             >
//               {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//             </Button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <AnimatePresence>
//           {isMobileMenuOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               id="mobile-navigation"
//               className="absolute top-full left-0 right-0 bg-white border-b border-blue-200 p-6 xl:hidden backdrop-blur-lg max-h-[85vh] overflow-y-auto"
//             >
//               <div className="flex flex-col gap-4">
//                 {/* Home link */}
//                 <Link
//                   href="/"
//                   className="text-base font-bold text-blue-900 hover:text-accent"
//                   onClick={() => setIsMobileMenuOpen(false)}
//                 >
//                   Home
//                 </Link>

//                 {/* Services Section */}
//                 <div className="flex flex-col gap-1">
//                   <span className="text-xs font-bold uppercase tracking-widest text-blue-700 mt-2">Services</span>
//                   <div className="grid grid-cols-2 gap-2 pl-2 border-l border-blue-100">
//                     {mobileServicesItems.map(item => (
//                       <Link
//                         key={item.name}
//                         href={item.href}
//                         className="text-xs font-semibold text-blue-800 hover:text-accent py-1"
//                         onClick={() => setIsMobileMenuOpen(false)}
//                       >
//                         {item.name}
//                       </Link>
//                     ))}
//                     <Link
//                       href="/services"
//                       className="text-xs font-bold text-accent hover:text-accent-dark py-1"
//                       onClick={() => setIsMobileMenuOpen(false)}
//                     >
//                       View all services
//                     </Link>
//                   </div>
//                 </div>

//                 {/* Industries Section */}
//                 <div className="flex flex-col gap-1">
//                   <span className="text-xs font-bold uppercase tracking-widest text-blue-700 mt-2">Industries</span>
//                   <div className="grid grid-cols-2 gap-2 pl-2 border-l border-blue-100">
//                     {mobileIndustriesItems.map(item => (
//                       <Link
//                         key={item.name}
//                         href={item.href}
//                         className="text-xs font-semibold text-blue-800 hover:text-accent py-1"
//                         onClick={() => setIsMobileMenuOpen(false)}
//                       >
//                         {item.name}
//                       </Link>
//                     ))}
//                     <Link
//                       href="/industries"
//                       className="text-xs font-bold text-accent hover:text-accent-dark py-1"
//                       onClick={() => setIsMobileMenuOpen(false)}
//                     >
//                       View all industries
//                     </Link>
//                   </div>
//                 </div>

//                 {/* Case Studies Section */}
//                 <div className="flex flex-col gap-1">
//                   <span className="text-xs font-bold uppercase tracking-widest text-blue-700 mt-2">Case Studies</span>
//                   <div className="flex flex-col gap-1.5 pl-2 border-l border-blue-100">
//                     {mobileCaseStudiesItems.map(item => (
//                       <Link
//                         key={item.name}
//                         href={item.href}
//                         className="text-xs font-semibold text-blue-800 hover:text-accent py-1"
//                         onClick={() => setIsMobileMenuOpen(false)}
//                       >
//                         {item.name}
//                       </Link>
//                     ))}
//                     <Link
//                       href="/case-studies"
//                       className="text-xs font-bold text-accent hover:text-accent-dark py-1"
//                       onClick={() => setIsMobileMenuOpen(false)}
//                     >
//                       View all case studies
//                     </Link>
//                   </div>
//                 </div>

//                 {/* Insights (Blog) Section */}
//                 <div className="flex flex-col gap-1">
//                   <span className="text-xs font-bold uppercase tracking-widest text-blue-700 mt-2">Insights</span>
//                   <div className="flex flex-col gap-1.5 pl-2 border-l border-blue-100">
//                     {mobileInsightsItems.map(item => (
//                       <Link
//                         key={item.name}
//                         href={item.href}
//                         className="text-xs font-semibold text-blue-800 hover:text-accent py-1"
//                         onClick={() => setIsMobileMenuOpen(false)}
//                       >
//                         {item.name}
//                       </Link>
//                     ))}
//                     <Link
//                       href="/blog"
//                       className="text-xs font-bold text-accent hover:text-accent-dark py-1"
//                       onClick={() => setIsMobileMenuOpen(false)}
//                     >
//                       View all insights
//                     </Link>
//                   </div>
//                 </div>

//                 {/* Company Link */}
//                 <Link
//                   href="/about"
//                   className="text-base font-bold text-blue-900 hover:text-accent mt-2"
//                   onClick={() => setIsMobileMenuOpen(false)}
//                 >
//                   Company
//                 </Link>

//                 {/* Contact Button */}
//                 <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
//                   <Button variant="primary" className="w-full">
//                     Get a Quote
//                   </Button>
//                 </Link>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;



"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X, Menu, ChevronDown, ArrowRight, Phone,
  Bot, Code, Globe, Smartphone, LineChart, Database,
  Building2, HeartPulse, Landmark, Truck, Factory, GraduationCap,
  BookOpen, Lightbulb, PenTool, Layout,
  ShoppingCart, Compass, MonitorPlay, Wifi, Scale, Leaf,
  MapPin, Rocket, Cloud, Cpu, Shield, Terminal, Layers, Network, Search, Coins, Target,
  Code2, Settings, Plane, CreditCard, PlayCircle, Home, Car, Droplets, Utensils, Trophy, Briefcase
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '../ui/Button';
import { caseStudies } from '../../data/content/caseStudiesPage';
import { blogPosts } from '../../data/content/blogPosts';
import { services } from '../../data/content/services';
import { industries } from '../../data/content/industries';
import { getCaseStudyHref } from '@/lib/caseStudyUrls';

const iconMap: Record<string, any> = {
  Bot, Code, Globe, Smartphone, LineChart, Database,
  Building2, HeartPulse, Landmark, Truck, Factory, GraduationCap,
  BookOpen, Lightbulb, PenTool, Layout,
  ShoppingCart, Compass, MonitorPlay, Wifi, Scale, Leaf,
  MapPin, Rocket, Cloud, Cpu, Shield, Terminal, Layers, Network, Search, Coins, Target,
  Code2, Settings, Plane, CreditCard, PlayCircle, Home, Car, Droplets, Utensils, Trophy, Briefcase
};

const servicesItems = services.list.map(s => ({
  name: s.title,
  href: s.href || '/services',
  desc: s.desc,
  icon: iconMap[s.iconName] || Bot
}));

const industriesItems = industries.list.map(ind => ({
  name: ind.title,
  href: '/industries',
  desc: ind.desc || (ind.items ? ind.items.slice(0, 2).join(' & ') : ''),
  icon: iconMap[ind.iconName] || Building2
}));

// Dynamically generate Case Studies categories and data
const caseStudyCategories = ['All', ...Array.from(new Set(caseStudies.map(cs => cs.category || cs.industry).filter(Boolean)))];

const caseStudiesData: Record<string, any[]> = {
  'All': caseStudies.map(cs => ({
    name: cs.shortTitle || cs.title,
    href: getCaseStudyHref(cs),
    desc: cs.subtitle || cs.shortChallenge || cs.challenge
  }))
};

caseStudies.forEach(cs => {
  const cat = cs.category || cs.industry;
  if (cat) {
    if (!caseStudiesData[cat]) {
      caseStudiesData[cat] = [];
    }
    caseStudiesData[cat].push({
      name: cs.shortTitle || cs.title,
      href: getCaseStudyHref(cs),
      desc: cs.subtitle || cs.shortChallenge || cs.challenge
    });
  }
});

// Dynamically generate Blog (Insights) categories and data
const blogCategories = ['All', ...Array.from(new Set(blogPosts.map(post => post.category).filter(Boolean)))];

const insightsData: Record<string, any[]> = {
  'All': blogPosts.map(post => ({
    name: post.title,
    href: `/blog/${post.slug}`,
    desc: post.excerpt,
    icon: iconMap[post.iconName] || Bot
  }))
};

blogPosts.forEach(post => {
  const cat = post.category;
  if (cat) {
    if (!insightsData[cat]) {
      insightsData[cat] = [];
    }
    insightsData[cat].push({
      name: post.title,
      href: `/blog/${post.slug}`,
      desc: post.excerpt,
      icon: iconMap[post.iconName] || Bot
    });
  }
});

const getCategoryIcon = (cat: string) => {
  switch (cat.toLowerCase()) {
    case 'all': return Layers;
    case 'automation':
    case 'ai automation':
      return Bot;
    case 'custom software development':
    case 'custom software':
    case 'engineering':
      return Code;
    case 'web development':
      return Globe;
    case 'healthcare':
    case 'healthcare & hipaa':
      return HeartPulse;
    case 'design':
      return PenTool;
    case 'strategy':
      return Lightbulb;
    case 'business':
      return Briefcase;
    case 'infrastructure':
      return Cloud;
    case 'fintech':
    case 'fintech & ledgers':
      return Landmark;
    case 'logistics':
    case 'logistics & fleet':
      return Truck;
    default:
      return Compass;
  }
};

const caseStudiesItems = caseStudiesData['All'];
const insightsItems = insightsData['All'];
const mobileServicesItems = servicesItems.slice(0, 6);
const mobileIndustriesItems = industriesItems.slice(0, 6);
const mobileCaseStudiesItems = caseStudiesItems.slice(0, 4);
const mobileInsightsItems = insightsItems.slice(0, 4);

const IndianFlag = () => (
  <span className="animate-waving-flag flex items-center shrink-0">
    <svg
      className="w-4 h-3 rounded-[2px] shadow-sm overflow-hidden"
      viewBox="0 0 225 150"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Indian Flag"
    >
      <rect width="225" height="50" fill="#FF9933" />
      <rect y="50" width="225" height="50" fill="#FFFFFF" />
      <rect y="100" width="225" height="50" fill="#138808" />
      <circle cx="112.5" cy="75" r="20" fill="none" stroke="#000080" strokeWidth="2.5" />
      <circle cx="112.5" cy="75" r="4" fill="#000080" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180;
        const x2 = 112.5 + 20 * Math.sin(angle);
        const y2 = 75 - 20 * Math.cos(angle);
        return (
          <line
            key={i}
            x1="112.5"
            y1="75"
            x2={x2}
            y2={y2}
            stroke="#000080"
            strokeWidth="1.2"
          />
        );
      })}
    </svg>
  </span>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCaseStudyFilter, setActiveCaseStudyFilter] = useState(caseStudyCategories[0]);
  const [activeBlogFilter, setActiveBlogFilter] = useState(blogCategories[0]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Utility Announcement Bar */}
      <div
        className={`w-full border-b transition-colors duration-300 ${isScrolled
          ? 'bg-slate-900/95 text-slate-200 border-blue-900/40 shadow-sm backdrop-blur-md'
          : 'bg-slate-950/85 text-slate-200 border-white/10 backdrop-blur-md'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between text-xs gap-3 sm:gap-4">
          <div className="flex items-center gap-2 min-w-0 shrink">
            <IndianFlag />
            <p className="text-[11px] md:text-xs font-medium text-slate-300 truncate">
              <span className="hidden sm:inline">AI Automation &amp; Software Development Services in India</span>
              <span className="sm:hidden">AI &amp; Software • India</span>
            </p>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto shrink-0">
            <a
              href="tel:+917044399907"
              className="flex items-center gap-1.5 font-bold text-accent hover:text-accent-light transition-colors whitespace-nowrap"
              aria-label="Call Slingverse"
            >
              <Phone className="w-3 h-3 text-accent shrink-0" />
              <span>+91 70443 99907</span>
            </a>
            <span className="text-slate-600 hidden lg:inline-block">|</span>
            <span className="hidden lg:inline-block text-[11px] text-slate-300 whitespace-nowrap">
              Monday – Saturday, 10:00 AM – 7:00 PM IST
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${isScrolled ? 'bg-white border-b border-blue-200 shadow-md py-3.5' : 'bg-transparent py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center w-64 gap-2 z-50 relative">
              <Image
                src="/logo.svg"
                alt="SlingVerse home"
                width={160}
                height={40}
                priority
                className="h-10 w-auto object-contain hover:scale-105 transition-transform drop-shadow-md"
              />
              <span className="text-3xl font-bold text-accent tracking-tight">Slingverse</span>
            </Link>

            {/* Desktop Nav - Centered */}
            <div className="hidden xl:flex items-center justify-center gap-2 flex-1">
              {/* AI Spotlight button */}
              <div className="relative h-12 flex items-center group">
                <Link className="transition-colors duration-200" href="/glossary">
                  <div className="relative inline-flex group items-center">
                    <div className="absolute -top-1.5 -left-1.5 z-10 bg-white rounded-full p-px text-blue-600 shadow-sm">
                      <span className="inline-block text-blue-500 text-base mx-1 self-center leading-none animate-rock">✦</span>
                    </div>
                    <div className="relative rounded-xl p-[2px] overflow-hidden isolate shadow-sm">
                      <div className="absolute -inset-full bg-[conic-gradient(#ef4444,#eab308,#22c55e,#3b82f6,#ef4444)] animate-[spin_4s_linear_infinite] z-[-1]"></div>
                      <div className="relative bg-white rounded-[10px] px-3 py-0.5 flex items-center justify-center">
                        <span className="font-semibold text-black">AI</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Case Studies Link + Dropdown */}
              <div className="relative h-12 flex items-center group">
                <Link
                  className="px-4 py-2 text-sm font-bold text-blue-800 hover:text-blue-700 transition-colors relative flex items-center gap-1 overflow-hidden"
                  href="/case-studies"
                >
                  <span className="relative z-10">Case Studies</span>
                  <ChevronDown className="w-3 h-3 transition-transform duration-300 opacity-50 group-hover:rotate-180" />
                  <span className="absolute inset-0 bg-blue-100/30 rounded-lg transform origin-bottom transition-transform duration-300 scale-y-0 group-hover:scale-y-100"></span>
                </Link>
                {/* Hover Bridge to prevent dropdown from vanishing */}
                <div className="absolute top-full left-0 right-0 h-8 bg-transparent pointer-events-none group-hover:pointer-events-auto" />

                {/* Case Studies Mega Menu */}
                <div className={`fixed left-0 w-full bg-white border-b border-blue-200 shadow-xl overflow-hidden transition-all duration-300 origin-top opacity-0 translate-y-2 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto z-50 flex ${isScrolled ? 'top-[94px]' : 'top-[106px]'}`}>
                  <div className="max-w-7xl mx-auto flex w-full">

                    {/* Left Column - Filters */}
                    <div className="w-1/4 p-6 md:p-8 border-r border-blue-100 bg-blue-50/20">
                      <h3 className="text-sm font-bold text-blue-950 mb-4">Categories</h3>
                      <div className="flex flex-col gap-2">
                        {caseStudyCategories.slice(0, 7).map((cat) => {
                          const CatIcon = getCategoryIcon(cat);
                          return (
                            <button
                              key={cat}
                              onMouseEnter={() => setActiveCaseStudyFilter(cat)}
                              aria-label={`Show ${cat} case studies`}
                              className={`text-left px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${activeCaseStudyFilter === cat ? 'bg-blue-100 text-blue-900 font-bold' : 'text-blue-700 hover:text-blue-900 hover:bg-blue-50'}`}
                            >
                              <CatIcon className="w-4 h-4 text-blue-700/80" />
                              {cat}
                            </button>
                          );
                        })}
                        {caseStudyCategories.length > 7 && (
                          <Link
                            href="/case-studies"
                            className="text-left px-4 py-2 rounded-lg text-sm text-accent hover:text-accent-dark hover:bg-blue-50 font-semibold flex items-center gap-1 mt-1"
                          >
                            Explore More...
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Middle Column - Articles */}
                    <div className="w-5/12 p-6 md:p-8">
                      <div className="mb-6 flex items-center justify-between border-b border-blue-100 pb-4">
                        <h3 className="text-xl font-bold text-blue-950">Case Studies</h3>
                        <Link href="/case-studies" className="text-sm text-accent hover:underline flex items-center gap-1">
                          View all <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        {caseStudiesData[activeCaseStudyFilter]?.slice(0, 3).map((item: any) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="p-4 rounded-xl bg-white hover:bg-blue-50/50 border border-blue-100 hover:border-blue-200 transition-all group/item"
                          >
                            <span className="block text-sm font-bold text-blue-950 group-hover/item:text-accent transition-colors mb-1">
                              {item.name}
                            </span>
                            <span className="block text-[11px] text-blue-700 leading-relaxed">
                              {item.desc}
                            </span>
                          </Link>
                        ))}
                        {caseStudiesData[activeCaseStudyFilter]?.length > 3 && (
                          <Link
                            href="/case-studies"
                            className="text-sm text-accent hover:text-accent-dark hover:underline flex items-center gap-1 font-bold mt-2 pl-2"
                          >
                            Explore more <ArrowRight className="w-4 h-4" />
                          </Link>
                        )}
                      </div>
                    </div>


                  </div>
                </div>
              </div>

              {/* Services Link + Dropdown */}
              <div className="relative h-12 flex items-center group">
                <Link
                  className="px-4 py-2 text-sm font-bold text-blue-800 hover:text-blue-700 transition-colors relative flex items-center gap-1 overflow-hidden"
                  href="/services"
                >
                  <span className="relative z-10">Services</span>
                  <ChevronDown className="w-3 h-3 transition-transform duration-300 opacity-50 group-hover:rotate-180" />
                  <span className="absolute inset-0 bg-blue-100/30 rounded-lg transform origin-bottom transition-transform duration-300 scale-y-0 group-hover:scale-y-100"></span>
                </Link>
                {/* Hover Bridge to prevent dropdown from vanishing */}
                <div className="absolute top-full left-0 right-0 h-8 bg-transparent pointer-events-none group-hover:pointer-events-auto" />

                {/* Services Mega Menu */}
                <div className={`fixed left-0 w-full bg-white border-b border-blue-200 shadow-xl overflow-hidden transition-all duration-300 origin-top opacity-0 translate-y-2 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto z-50 flex ${isScrolled ? 'top-[94px]' : 'top-[106px]'}`}>
                  <div className="max-w-7xl mx-auto flex w-full">
                    <div className="w-2/3 p-6 md:p-8">
                      <div className="mb-6 flex items-center justify-between border-b border-blue-100 pb-4">
                        <h3 className="text-xl font-bold text-blue-950">Our Services</h3>
                        <Link href="/services" className="text-sm text-accent hover:underline flex items-center gap-1">
                          View all <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-3 gap-x-6 gap-y-4">
                        {servicesItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="p-3 rounded-xl hover:bg-blue-50 flex items-center gap-3 transition-colors group/item"
                            >
                              <div className="bg-blue-50 p-2 rounded-lg text-accent group-hover/item:bg-accent group-hover/item:text-white transition-colors flex-shrink-0">
                                <Icon className="w-5 h-5" />
                              </div>
                              <span className="text-sm font-bold text-blue-900 group-hover/item:text-blue-700 transition-colors">
                                {item.name}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                    {/* Right Panel */}
                    <div className="w-1/3 bg-blue-50/20 p-6 md:p-8 border-l border-blue-100">
                      <h3 className="text-sm font-bold text-blue-950 mb-3">Engagement Models</h3>
                      <p className="text-[11px] text-blue-700 mb-6 leading-relaxed">Flexible partnerships. Predictable outcomes.</p>
                      <div className="space-y-4">
                        <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
                          <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Staff Augmentation</h4>
                          <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">Access top-tier talent on demand. Dedicated, hourly, or flexible.</p>
                        </Link>
                        <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
                          <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Project-Based Delivery</h4>
                          <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">End-to-end ownership of outcomes with full-cycle delivery.</p>
                        </Link>
                        <Link href="/services" className="block bg-white p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-colors group/em">
                          <h4 className="text-sm font-bold text-accent mb-1 group-hover/em:text-blue-800 transition-colors">Consulting Partner</h4>
                          <p className="text-[11px] text-blue-700 leading-relaxed group-hover/em:text-blue-900 transition-colors">Strategic advisory, architecture review, and roadmap design.</p>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Industries Link + Dropdown */}
              <div className="relative h-12 flex items-center group">
                <Link
                  className="px-4 py-2 text-sm font-bold text-blue-800 hover:text-blue-700 transition-colors relative flex items-center gap-1 overflow-hidden"
                  href="/industries"
                >
                  <span className="relative z-10">Industries</span>
                  <ChevronDown className="w-3 h-3 transition-transform duration-300 opacity-50 group-hover:rotate-180" />
                  <span className="absolute inset-0 bg-blue-100/30 rounded-lg transform origin-bottom transition-transform duration-300 scale-y-0 group-hover:scale-y-100"></span>
                </Link>
                {/* Hover Bridge to prevent dropdown from vanishing */}
                <div className="absolute top-full left-0 right-0 h-8 bg-transparent pointer-events-none group-hover:pointer-events-auto" />

                {/* Industries Mega Menu */}
                <div className={`fixed left-0 w-full bg-white border-b border-blue-200 shadow-xl overflow-hidden transition-all duration-300 origin-top opacity-0 translate-y-2 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto z-50 flex ${isScrolled ? 'top-[94px]' : 'top-[106px]'}`}>
                  <div className="max-w-7xl mx-auto flex w-full">
                    <div className="w-full p-6 md:p-8">
                      <div className="mb-6 flex items-center justify-between border-b border-blue-100 pb-4">
                        <h3 className="text-xl font-bold text-blue-950">Industries We Serve</h3>
                        <Link href="/industries" className="text-sm text-accent hover:underline flex items-center gap-1">
                          View all <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-4 gap-x-6 gap-y-4">
                        {industriesItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="p-3 rounded-xl hover:bg-blue-50 flex items-center gap-3 transition-colors group/item"
                            >
                              <div className="bg-blue-50 p-2 rounded-lg text-accent group-hover/item:bg-accent group-hover/item:text-white transition-colors flex-shrink-0">
                                <Icon className="w-5 h-5" />
                              </div>
                              <span className="text-sm font-bold text-blue-900 group-hover/item:text-blue-700 transition-colors">
                                {item.name}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Insights Link + Dropdown */}
              <div className="relative h-12 flex items-center group">
                <Link
                  className="px-4 py-2 text-sm font-bold text-blue-800 hover:text-blue-700 transition-colors relative flex items-center gap-1 overflow-hidden"
                  href="/blog"
                >
                  <span className="relative z-10">Insights</span>
                  <ChevronDown className="w-3 h-3 transition-transform duration-300 opacity-50 group-hover:rotate-180" />
                  <span className="absolute inset-0 bg-blue-100/30 rounded-lg transform origin-bottom transition-transform duration-300 scale-y-0 group-hover:scale-y-100"></span>
                </Link>
                {/* Hover Bridge to prevent dropdown from vanishing */}
                <div className="absolute top-full left-0 right-0 h-8 bg-transparent pointer-events-none group-hover:pointer-events-auto" />

                {/* Insights Mega Menu */}
                <div className={`fixed left-0 w-full bg-white border-b border-blue-200 shadow-xl overflow-hidden transition-all duration-300 origin-top opacity-0 translate-y-2 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto z-50 flex ${isScrolled ? 'top-[94px]' : 'top-[106px]'}`}>
                  <div className="max-w-7xl mx-auto flex w-full">

                    {/* Left Column - Filters */}
                    <div className="w-1/4 p-6 md:p-8 border-r border-blue-100 bg-blue-50/20">
                      <h3 className="text-sm font-bold text-blue-950 mb-4">Categories</h3>
                      <div className="flex flex-col gap-2">
                        {blogCategories.slice(0, 7).map((cat) => {
                          const CatIcon = getCategoryIcon(cat);
                          return (
                            <button
                              key={cat}
                              onMouseEnter={() => setActiveBlogFilter(cat)}
                              aria-label={`Show ${cat} insights`}
                              className={`text-left px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${activeBlogFilter === cat ? 'bg-blue-100 text-blue-900 font-bold' : 'text-blue-700 hover:text-blue-900 hover:bg-blue-50'}`}
                            >
                              <CatIcon className="w-4 h-4 text-blue-700/80" />
                              {cat}
                            </button>
                          );
                        })}
                        {blogCategories.length > 7 && (
                          <Link
                            href="/blog"
                            className="text-left px-4 py-2 rounded-lg text-sm text-accent hover:text-accent-dark hover:bg-blue-50 font-semibold flex items-center gap-1 mt-1"
                          >
                            Explore More...
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Middle Column - Articles */}
                    <div className="w-5/12 p-6 md:p-8">
                      <div className="mb-6 flex items-center justify-between border-b border-blue-100 pb-4">
                        <h3 className="text-xl font-bold text-blue-950">Latest Insights</h3>
                        <Link href="/blog" className="text-sm text-accent hover:underline flex items-center gap-1">
                          View all <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        {insightsData[activeBlogFilter]?.slice(0, 3).map((item: any) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="p-4 rounded-xl bg-white hover:bg-blue-50/50 border border-blue-100 hover:border-blue-200 transition-all group/item flex items-start gap-3"
                            >
                              <div className="bg-blue-50 p-2 rounded-lg text-accent mt-0.5 border border-blue-100 group-hover/item:border-blue-200 transition-colors">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="block text-sm font-bold text-blue-950 group-hover/item:text-accent transition-colors mb-1">
                                  {item.name}
                                </span>
                                <span className="block text-[11px] text-blue-700 leading-relaxed">
                                  {item.desc}
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                        {insightsData[activeBlogFilter]?.length > 3 && (
                          <Link
                            href="/blog"
                            className="text-sm text-accent hover:text-accent-dark hover:underline flex items-center gap-1 font-bold mt-2 pl-2"
                          >
                            Explore more <ArrowRight className="w-4 h-4" />
                          </Link>
                        )}
                      </div>
                    </div>


                  </div>
                </div>
              </div>

              {/* Company Link */}
              <div className="relative h-12 flex items-center group">
                <Link
                  className="px-4 py-2 text-sm font-bold text-blue-800 hover:text-blue-700 transition-colors relative flex items-center overflow-hidden"
                  href="/about"
                >
                  <span className="relative z-10">Company</span>
                  <span className="absolute inset-0 bg-blue-100/30 rounded-lg transform origin-bottom transition-transform duration-300 scale-y-0 group-hover:scale-y-100"></span>
                </Link>
              </div>
            </div>

            {/* Right Actions (Phone + CTA) */}
            <div className="hidden xl:flex items-center justify-end gap-4 z-50 relative">
              <Link href="/contact" className="inline-block">
                <Button
                  variant="primary"
                  className="rounded-full shadow-lg shadow-accent-blue/20"
                >
                  Get a Quote
                </Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="xl:hidden text-blue-950 hover:text-accent hover:bg-transparent px-2 z-50 relative"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              id="mobile-navigation"
              className="absolute top-full left-0 right-0 bg-white border-b border-blue-200 p-6 xl:hidden backdrop-blur-lg max-h-[85vh] overflow-y-auto"
            >
              <div className="flex flex-col gap-4">
                {/* Home link */}
                <Link
                  href="/"
                  className="text-base font-bold text-blue-900 hover:text-accent"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>

                {/* Services Section */}
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-700 mt-2">Services</span>
                  <div className="grid grid-cols-2 gap-2 pl-2 border-l border-blue-100">
                    {mobileServicesItems.map(item => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-xs font-semibold text-blue-800 hover:text-accent py-1"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      className="text-xs font-bold text-accent hover:text-accent-dark py-1"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      View all services
                    </Link>
                  </div>
                </div>

                {/* Industries Section */}
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-700 mt-2">Industries</span>
                  <div className="grid grid-cols-2 gap-2 pl-2 border-l border-blue-100">
                    {mobileIndustriesItems.map(item => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-xs font-semibold text-blue-800 hover:text-accent py-1"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      href="/industries"
                      className="text-xs font-bold text-accent hover:text-accent-dark py-1"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      View all industries
                    </Link>
                  </div>
                </div>

                {/* Case Studies Section */}
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-700 mt-2">Case Studies</span>
                  <div className="flex flex-col gap-1.5 pl-2 border-l border-blue-100">
                    {mobileCaseStudiesItems.map(item => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-xs font-semibold text-blue-800 hover:text-accent py-1"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      href="/case-studies"
                      className="text-xs font-bold text-accent hover:text-accent-dark py-1"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      View all case studies
                    </Link>
                  </div>
                </div>

                {/* Insights (Blog) Section */}
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-700 mt-2">Insights</span>
                  <div className="flex flex-col gap-1.5 pl-2 border-l border-blue-100">
                    {mobileInsightsItems.map(item => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-xs font-semibold text-blue-800 hover:text-accent py-1"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      href="/blog"
                      className="text-xs font-bold text-accent hover:text-accent-dark py-1"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      View all insights
                    </Link>
                  </div>
                </div>

                {/* Company Link */}
                <Link
                  href="/about"
                  className="text-base font-bold text-blue-900 hover:text-accent mt-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Company
                </Link>

                {/* Contact Button */}
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="primary" className="w-full">
                    Get a Quote
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;