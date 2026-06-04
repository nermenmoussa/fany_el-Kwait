"use client";
import { useEffect, useRef, useState } from "react";
const stats = [
  { value: 100, suffix: "%", label: "ضمان الخدمة", color: "#1a6fb5" },
  { value: 500, suffix: "+", label: "عميل سعيد", color: "#059669" },
  { value: 15, suffix: "+", label: "فريق الخبراء", color: "#d97706" },
  { value: 700, suffix: "+", label: "مشروع مكتمل", color: "#7c3aed" },
];
function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let v = 0; const step = target / 60;
        const t = setInterval(() => {
          v += step;
          if (v >= target) { setCount(target); clearInterval(t); }
          else setCount(Math.floor(v));
        }, 20);
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}
export default function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-grid">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-number" style={{color: s.color}}>
              <CountUp target={s.value} suffix={s.suffix} />
            </div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
