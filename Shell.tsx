 "use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import DigitalBackdrop from "./DigitalBackdrop";

export default function Shell() {
  const header = useRef<HTMLElement>(null);
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = [header.current, intro.current].filter(Boolean);
    const ctx = gsap.context(() => {
      gsap.from(items, { y: 18, opacity: 0, duration: .8, stagger: .12, ease: "power3.out" });
    });
    return () => ctx.revert();
  }, []);

  return <main className="shell relative min-h-screen overflow-hidden px-3 pb-8 sm:px-6">
    <DigitalBackdrop />
    <header ref={header} className="relative z-10 mx-auto flex max-w-7xl items-center justify-between py-5">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl border border-emerald-300/30 bg-emerald-300/10 text-xl text-emerald-200">◆</div>
        <div><div className="font-bold tracking-wide">درع المجتمع</div><div className="text-[10px] uppercase tracking-[.22em] text-emerald-200/60">Community Shield</div></div>
      </div>
      <a href="#platform" className="rounded-xl border border-emerald-200/20 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-100 transition hover:bg-emerald-300/20">فتح المنصة</a>
    </header>

    <section ref={intro} className="relative z-10 mx-auto max-w-7xl pb-6 pt-8 sm:pt-14">
      <div className="glass rounded-3xl p-5 sm:p-8">
        <div className="mb-3 inline-flex rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">تطوير تدريجي مع الحفاظ على النسخة الأصلية</div>
        <h1 className="text-3xl font-black leading-tight sm:text-5xl">درع المجتمع<span className="text-emerald-300">.</span></h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-emerald-50/70 sm:text-base">واجهة تشغيل حديثة بطابع أخضر بترولي. تم الاحتفاظ بتطبيق V4.5 الأصلي كما هو داخل المشروع حتى لا تضيع وظائفه الحالية أثناء نقلها واختبارها تدريجيًا.</p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs text-emerald-100/70">
          <span className="rounded-lg bg-white/5 px-3 py-2">Next.js + TypeScript</span>
          <span className="rounded-lg bg-white/5 px-3 py-2">GSAP</span>
          <span className="rounded-lg bg-white/5 px-3 py-2">Three.js / WebGL</span>
          <span className="rounded-lg bg-white/5 px-3 py-2">Tailwind CSS</span>
        </div>
      </div>
    </section>

    <section id="platform" className="relative z-10 mx-auto max-w-7xl">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">المنصة الحالية — V4.5</h2>
        <a className="text-xs text-emerald-200 underline underline-offset-4" href="/legacy/index.html" target="_blank" rel="noreferrer">فتح النسخة الأصلية في صفحة مستقلة</a>
      </div>
      <div className="glass overflow-hidden rounded-2xl p-2 sm:p-3">
        <iframe title="منصة درع المجتمع الأصلية V4.5" className="legacy-frame" src="/legacy/index.html" />
      </div>
      <p className="mt-3 text-xs leading-6 text-emerald-100/50">ملاحظة: المحتوى والوظائف داخل الإطار هي ملف V4.5 الأصلي المحفوظ دون تعديل. الخلفية ثلاثية الأبعاد هنا تجميلية فقط وليست خريطة أجهزة أو نظام كشف تهديدات حقيقي.</p>
    </section>
  </main>;
}
