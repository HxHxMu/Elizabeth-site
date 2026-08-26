"use client";

import React, { useState } from "react";
import styles from "./FAQ.module.css";

interface FAQItem { id: string; question: string; answer: string; }
const FAQ_DATA: FAQItem[] = [
  { id: "experience", question: "Do I need experience with Kundalini Yoga?", answer: "No. You only need willingness, curiosity, and the ability to listen to your body. Guidance is provided clearly for all experience levels." },
  { id: "direct", question: "Can high-intent clients apply for Aura Reset without taking the 11-day free course?", answer: "Yes. The 11-day meditation is an optional entry point, but you may submit a direct application for the 40-Day Aura Reset container at any time." },
  { id: "location", question: "Where are private in-person sessions held?", answer: "In-person concierge guidance is offered across Palm Beach County (in-home or private venue) and at Atha Yoga Shala in Delray Beach." },
  { id: "free", question: "What is the free 11-day meditation?", answer: "It is a gentle email-based journey with a short guided meditation, simple breath or mantra focus, and a note from Elizabeth each day." },
  { id: "therapy", question: "Is Aura Reset therapy?", answer: "No. Aura Reset is a Kundalini Yoga and meditation practice container. It is not therapy, medical care, diagnosis, treatment, or crisis support." },
  { id: "how", question: "How does Aura Reset work?", answer: "Aura Reset is a private 40-day practice container with personal guidance, private sessions, a custom practice recording, and limited support between sessions." },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setOpenItems((p) => ({ ...p, [id]: !p[id] }));
  return (
    <section className={`section ${styles.faqSection}`} id="faq">
      <div className="container">
        <div className={styles.headingStack}>
          <p className="eyebrow">Questions</p>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className={styles.faqGrid}>
          {FAQ_DATA.map((item) => {
            const isOpen = !!openItems[item.id];
            return (
              <article key={item.id} className={`${styles.faqItem} ${isOpen ? styles.isOpen : ""}`}>
                <button className={styles.faqTrigger} type="button" aria-expanded={isOpen} aria-controls={`faq-panel-${item.id}`} onClick={() => toggle(item.id)}>
                  <span>{item.question}</span><span aria-hidden="true">+</span>
                </button>
                {isOpen && <p className={styles.faqPanel} id={`faq-panel-${item.id}`}>{item.answer}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
