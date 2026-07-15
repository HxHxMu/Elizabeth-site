"use client";

import React, { useState } from "react";
import styles from "./FAQ.module.css";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: "therapy",
    question: "Is Aura Reset therapy?",
    answer: "No. Aura Reset is a Kundalini Yoga and meditation practice container. It is not therapy, medical care, diagnosis, treatment, or crisis support."
  },
  {
    id: "experience",
    question: "Do I need Kundalini experience?",
    answer: "No. Prior practice can help, but the more important question is whether you can commit to the container."
  },
  {
    id: "application",
    question: "Why is there an application?",
    answer: "Elizabeth only works with two private clients per month. The application helps protect her time and make sure the container is aligned before anyone pays."
  },
  {
    id: "installments",
    question: "Can I pay in installments?",
    answer: "No. Aura Reset is paid in full."
  },
  {
    id: "missed",
    question: "What if I miss sessions?",
    answer: "All sessions must be completed within 60 calendar days. Unused sessions expire after that window."
  },
  {
    id: "after-apply",
    question: "What happens after I apply?",
    answer: "Elizabeth reviews the application. If it appears aligned, you will receive next steps for an approval call."
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    therapy: true
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="section faq" id="faq">
      <div className="container">
        <div className={`copy-stack ${styles.faqHeadingStack}`}>
          <p className="eyebrow">FAQ</p>
          <h2>Clear before you apply.</h2>
        </div>
        
        <div className={styles.faqGrid}>
          {FAQ_DATA.map((item) => {
            const isOpen = !!openItems[item.id];
            return (
              <article 
                key={item.id}
                className={`${styles.faqItem} ${isOpen ? styles.isOpen : ""}`}
              >
                <button 
                  className={styles.faqTrigger} 
                  type="button" 
                  aria-expanded={isOpen} 
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">+</span>
                </button>
                {isOpen && (
                  <p 
                    className={styles.faqPanel} 
                    id={`faq-panel-${item.id}`}
                  >
                    {item.answer}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
