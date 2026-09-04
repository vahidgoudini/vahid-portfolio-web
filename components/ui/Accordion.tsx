"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function Accordion({ items }: { items: { question: string, answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="mt-12 space-y-4">
      {items.map((item, index) => (
        <div key={index} className="rounded-xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] overflow-hidden">
          <button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="w-full flex items-center justify-between p-4 text-right">
            <span className="font-medium text-vercel-black dark:text-vercel-white">{item.question}</span>
            <ChevronDown className={`w-5 h-5 text-neutral-500 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
          </button>
          {openIndex === index && (
            <div className="p-4 pt-0 text-sm text-neutral-600 dark:text-neutral-400">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}