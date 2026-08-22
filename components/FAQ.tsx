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
    answer: "No experience is necessary. What matters most is curiosity, willingness to practice, and a rhythm you can return to. Just come as you are."
  },
  {
    id: "application",
    question: "Why is there an application?",
    answer: "Aura Reset is a small, carefully held container. The conversation before we begin helps us both listen for whether the timing, intention, and format feel aligned."
  },
  {
    id: "installments",
    question: "Can I pay in installments?",
    answer: "Aura Reset is paid in full before we begin. This helps honor the clear beginning and ending of the container."
  },
  {
    id: "missed",
    question: "What if I miss sessions?",
    answer: "Sessions are held within 60 calendar days from payment. This window helps keep the rhythm consistent and supportive."
  },
  {
    id: "after-apply",
    question: "What happens after I apply?",
    answer: "Elizabeth reads each application with care. If it feels aligned, you’ll be invited to a conversation to explore next steps together."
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
          <p className="eyebrow">Questions</p>
          <h2>A few gentle questions.</h2>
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
