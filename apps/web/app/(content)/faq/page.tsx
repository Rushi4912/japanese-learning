"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const faqs = [
  {
    question: "Is Sakura Sensei suitable for complete beginners?",
    answer:
      "Yes. Start with hiragana and katakana, then move into N5 grammar and graded reading.",
  },
  {
    question: "How does the dictionary work?",
    answer:
      "Look up words by Japanese or romaji. Each entry includes readings, meanings, and example sentences.",
  },
  {
    question: "Can I study offline?",
    answer:
      "Flashcards and downloaded lessons sync when you reconnect. Offline support expands over time.",
  },
  {
    question: "What JLPT levels do you cover?",
    answer:
      "Content is organized from N5 (beginner) through N1 (advanced), with clear paths at each level.",
  },
  {
    question: "Are the study tools free?",
    answer:
      "Core dictionary, kanji, and grammar reference are free. Premium tools are optional.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="rounded border border-border bg-sand">
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center justify-between gap-4 p-4 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-sans text-16 font-medium text-ink">{question}</span>
        <span className="shrink-0 text-indigo" aria-hidden>
          {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
        </span>
      </button>
      {isOpen && (
        <div className="border-t border-border px-4 pb-4 pt-3">
          <p className="font-sans text-14 text-ink-soft">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <article>
      <h1 className="font-display text-32 font-semibold text-ink">
        Frequently asked questions
      </h1>
      <p className="mt-3 font-sans text-16 text-ink-soft">
        Common questions about learning Japanese with Sakura Sensei.
      </p>
      <div className="mt-8 space-y-3">
        {faqs.map((faq, index) => (
          <FAQItem
            key={faq.question}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </article>
  );
}
