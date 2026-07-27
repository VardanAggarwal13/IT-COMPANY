'use client';

import Image from 'next/image';

export default function HeroVisual() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
      {/* Main image */}
      <Image
        src="/images/hero/tech-dark.jpg"
        alt="Software development and technology services"
        fill
        priority
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
      />

      {/* Subtle dark overlay to blend with dark theme */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#060918]/60 via-transparent to-transparent" />

      {/* Border glow */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-primary/20" />

      {/* Floating stat — bottom left */}
      <div className="absolute bottom-5 left-5 flex items-center gap-3 px-4 py-3 rounded-xl backdrop-blur-md" style={{ background: 'rgba(6,9,24,0.75)', border: '1px solid rgba(82,102,255,0.25)' }}>
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
        <div>
          <p className="text-xs font-bold text-white leading-none mb-0.5">50+ Projects Delivered</p>
          <p className="text-[10px] text-white/50">Across 15+ countries</p>
        </div>
      </div>

      {/* Floating stat — top right */}
      <div className="absolute top-5 right-5 px-3 py-2 rounded-xl backdrop-blur-md text-center" style={{ background: 'rgba(6,9,24,0.75)', border: '1px solid rgba(34,181,222,0.25)' }}>
        <p className="text-lg font-black text-white leading-none">99%</p>
        <p className="text-[10px] text-white/50">Client Retention</p>
      </div>
    </div>
  );
}
