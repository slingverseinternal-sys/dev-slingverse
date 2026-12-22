
"use client";

import { useEffect, useState } from "react";

const DEFAULT_VIDEO_URL =
  "https://www.youtube-nocookie.com/embed/342EUtA0p_I";

export function AboutVideoSection() {
  const [videoUrl, setVideoUrl] = useState(DEFAULT_VIDEO_URL);

  useEffect(() => {
    fetch("/api/about-video")
      .then((res) => {
        if (!res.ok) throw new Error("Unable to load video");
        return res.json();
      })
      .then((data) => {
        if (data.videoUrl) {
          setVideoUrl(data.videoUrl);
        }
      })
      .catch(() => {
        console.error("Unable to load About SlingVerse video.");
      });
  }, []);

  return (
    <section
      id="about-slingverse"
      className="relative overflow-hidden border-b border-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute left-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-accent/5 blur-[100px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-80 w-80 rounded-full bg-accent-blue/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            Discover SlingVerse
          </p>

          <h2 className="text-balance font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
            About <span className="text-accent">SlingVerse</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-7 text-slate-300">
            Get to know SlingVerse, our vision, and how we bring technology
            and innovation together to create meaningful digital solutions.
          </p>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="glow-border overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-2 shadow-2xl shadow-black/50 sm:p-3">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-900">
              <iframe
                key={videoUrl}
                className="absolute inset-0 h-full w-full"
                src={videoUrl}
                title="About SlingVerse - Company Introduction"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
