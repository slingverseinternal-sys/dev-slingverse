import Link from 'next/link';
import {
  Compass,
  Home,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness
} from 'lucide-react';

const quickLinks = [
  {
    title: 'Our Services',
    description: 'Explore our software development and technology services.',
    href: '/services',
    icon: BriefcaseBusiness
  },
  {
    title: 'Our Blog',
    description: 'Discover insights, guides and the latest technology trends.',
    href: '/blog',
    icon: BookOpen
  }
];

export default function NotFound() {
  return (
    <main className="min-h-[75vh] bg-slate-950 text-white flex items-center justify-center px-6 py-20 relative overflow-hidden">

      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-3xl w-full text-center relative z-10">

        {/* 404 Icon */}
        <div className="w-20 h-20 mx-auto mb-8 rounded-3xl bg-slate-900 border border-white/10 flex items-center justify-center">
          <Compass className="w-10 h-10 text-accent" />
        </div>

        {/* Error Heading */}
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent bg-accent/10 border border-accent/20 px-4 py-2 rounded-full mb-5">
          Error 404
        </span>

        <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-6">
          Page Not Found
        </h1>

        <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10">
          Sorry, the page you are looking for does not exist,
          may have been moved, or is no longer available.
          Let's help you find what you need.
        </p>

        {/* Homepage Link */}
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-accent text-white font-bold hover:opacity-90 transition-all mb-14"
        >
          <Home className="w-5 h-5" />
          Back to Homepage
          <ArrowRight className="w-4 h-4" />
        </Link>

        {/* Helpful Links */}
        <div className="border-t border-white/10 pt-10">

          <h2 className="text-xl md:text-2xl font-bold mb-3">
            Explore SlingVerse
          </h2>

          <p className="text-slate-400 text-sm mb-8">
            Here are some useful pages you might be looking for.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">

            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group p-6 rounded-2xl border border-blue-500 bg-blue-700 hover:bg-blue-800 hover:border-blue-400 transition-all !text-white"
                  // className="group p-6 rounded-2xl border border-blue-500 bg-blue-700 hover:bg-blue-800 hover:border-blue-400 transition-all text-white"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-7 h-7 text-white" />

                    <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-all" />
                  </div>

                  
<h3 className="text-lg font-bold mb-2 !text-white">
  {item.title}
</h3>

<p className="text-sm !text-white leading-relaxed">
  {item.description}
</p>

                </Link>
              );
            })}

          </div>
        </div>

      </div>
    </main>
  );
}
