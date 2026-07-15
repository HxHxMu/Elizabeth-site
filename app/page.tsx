"use client";

import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Invitation from "../components/Invitation";
import About from "../components/About";
import Testimonial from "../components/Testimonial";
import FreeMeditation from "../components/FreeMeditation";
import AuraReset from "../components/AuraReset";
import FitSection from "../components/FitSection";
import Events from "../components/Events";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import StickyMobileCTA from "../components/StickyMobileCTA";
import Modal from "../components/Modal";
import AuraApplicationForm from "../components/AuraApplicationForm";
import EventRequestForm from "../components/EventRequestForm";

export default function Home() {
  const [isAuraOpen, setIsAuraOpen] = useState(false);
  const [isEventOpen, setIsEventOpen] = useState(false);

  // Scroll reveal IntersectionObserver logic
  useEffect(() => {
    const revealItems = document.querySelectorAll(".scroll-reveal-item");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.14,
      }
    );

    revealItems.forEach((item, index) => {
      // Add standard scroll-reveal class for styling
      item.classList.add("scroll-reveal");
      // Set incremental delay
      (item as HTMLElement).style.setProperty(
        "--reveal-delay",
        `${Math.min(index % 4, 3) * 70}ms`
      );
      observer.observe(item);
    });

    return () => {
      revealItems.forEach((item) => observer.unobserve(item));
    };
  }, []);

  return (
    <>
      <Header />
      
      <main id="top">
        {/* Hero section loads immediately without scroll reveal */}
        <Hero onApplyClick={() => setIsAuraOpen(true)} />
        
        {/* Remaining sections fade/slide in on scroll */}
        <div className="scroll-reveal-item">
          <Invitation />
        </div>
        
        <div className="scroll-reveal-item">
          <About />
        </div>
        
        <div className="scroll-reveal-item">
          <Testimonial />
        </div>
        
        <div className="scroll-reveal-item">
          <FreeMeditation />
        </div>
        
        <div className="scroll-reveal-item">
          <AuraReset onApplyClick={() => setIsAuraOpen(true)} />
        </div>
        
        <div className="scroll-reveal-item">
          <FitSection />
        </div>
        
        <div className="scroll-reveal-item">
          <Events onEventClick={() => setIsEventOpen(true)} />
        </div>
        
        <div className="scroll-reveal-item">
          <FAQ />
        </div>
      </main>

      <div className="scroll-reveal-item">
        <Footer />
      </div>

      <StickyMobileCTA />

      {/* Modal 1: Aura Reset Application */}
      <Modal isOpen={isAuraOpen} onClose={() => setIsAuraOpen(false)}>
        <AuraApplicationForm onCancel={() => setIsAuraOpen(false)} />
      </Modal>

      {/* Modal 2: Event Request */}
      <Modal isOpen={isEventOpen} onClose={() => setIsEventOpen(false)}>
        <EventRequestForm onCancel={() => setIsEventOpen(false)} />
      </Modal>
    </>
  );
}
