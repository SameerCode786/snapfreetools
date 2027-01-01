"use client";
import {useEffect, useState} from "react";

const sections = [
  ["sample-transcript", "Sample Transcript"],
  ["where-to-find", "Where to Find Totals"],
  ["degree-audit", "Degree Audit (72 vs 66)"],
  ["faqs", "FAQs & Sources"],
];

export default function GuideContents() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    let frame = 0;
    function measure() {
      frame = 0;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = targets.filter(el => el && el.getBoundingClientRect().top <= 120).pop();
      setActive(atEnd ? "faqs" : current?.id ?? null);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", schedule, {passive:true});
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <nav aria-label="On this page" className="flex flex-col gap-1">
      {sections.map(([id,label]) => (
        <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
           className="rounded-md px-2 py-2 font-medium hover:text-emerald-700 aria-[current=location]:bg-emerald-50 aria-[current=location]:font-bold aria-[current=location]:text-emerald-800">
          {label}
        </a>
      ))}
    </nav>
  );
}
