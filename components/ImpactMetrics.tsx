"use client";
import { useEffect, useRef, useState } from "react";

const metrics = [
  { value: 600, suffix: "+", label: "Students Trained", desc: "Innovation methodologies" },
  { value: 30, suffix: "+", label: "Universities", desc: "I&E ecosystem partnerships" },
  { value: 10, suffix: "+", label: "Technical Missions", desc: "Coordinated across 4 cities" },
  { value: 9.5, suffix: "", label: "NPS Average", desc: "Program satisfaction score" },
  { value: 700, suffix: "+", label: "VCs Analyzed", desc: "Startups & investors scouted" },
  { value: 25, suffix: "%", label: "Increase in Hires", desc: "Via targeted recruitment campaigns" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const isDecimal = !Number.isInteger(target);
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
          }, 25);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function ImpactMetrics() {
  return (
    <section className="py-20 bg-navy-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase">By the Numbers</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">Impact at Scale</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {metrics.map(({ value, suffix, label, desc }) => (
            <div
              key={label}
              className="text-center p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-gold-400/30 transition-all duration-200"
            >
              <div className="text-4xl sm:text-5xl font-bold text-gold-400 mb-2">
                <Counter target={value} suffix={suffix} />
              </div>
              <div className="text-white font-semibold text-sm mb-1">{label}</div>
              <div className="text-white/50 text-xs">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
