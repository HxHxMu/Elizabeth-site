"use client";

import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Quote from "../components/Quote";
import Intro from "../components/Intro";
import Philosophy from "../components/Philosophy";
import FreeMeditation from "../components/FreeMeditation";
// Testimonial hidden per brand audit — placeholder quotes removed, component preserved for future real testimonials (see NOTE below)
import FitSection from "../components/FitSection";
import AuraReset from "../components/AuraReset";
import Events from "../components/Events";
import FeaturedPost from "../components/FeaturedPost";
import Sounds from "../components/Sounds";
import FAQ from "../components/FAQ";
import FinalCTA from "../components/FinalCTA";
import Footer from "../components/Footer";
import StickyMobileCTA from "../components/StickyMobileCTA";
import Modal from "../components/Modal";
import AuraApplicationForm from "../components/AuraApplicationForm";
import EventRequestForm from "../components/EventRequestForm";

export default function Home() {
  const [isAuraOpen, setIsAuraOpen] = useState(false);
  const [isEventOpen, setIsEventOpen] = useState(false);

  useEffect(() => {
    const items = document.querySelectorAll(".scroll-reveal-item");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );
    items.forEach((el, i) => {
      el.classList.add("scroll-reveal");
      (el as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(i % 4, 3) * 70}ms`);
      io.observe(el);
    });
    return () => items.forEach((el) => io.unobserve(el));
  }, []);

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Quote />
        <div className="scroll-reveal-item"><Intro /></div>
        <div className="scroll-reveal-item"><Philosophy /></div>
        <div className="scroll-reveal-item"><FreeMeditation /></div>
        {/* NOTE: Testimonial hidden — placeholder quotes removed to avoid invented social proof. Re-enable when real testimonials with permission are available: <Testimonial /> */}
        <div className="scroll-reveal-item"><AuraReset /></div>
        <div className="scroll-reveal-item"><FitSection /></div>
        <div className="scroll-reveal-item"><Events /></div>
        <div className="scroll-reveal-item"><FAQ /></div>
        <FinalCTA />
        <div className="scroll-reveal-item"><FeaturedPost /></div>
        <div className="scroll-reveal-item"><Sounds /></div>
      </main>
      <Footer />
      <StickyMobileCTA />
      <Modal isOpen={isAuraOpen} onClose={() => setIsAuraOpen(false)}>
        <AuraApplicationForm onCancel={() => setIsAuraOpen(false)} />
      </Modal>
      <Modal isOpen={isEventOpen} onClose={() => setIsEventOpen(false)}>
        <EventRequestForm onCancel={() => setIsEventOpen(false)} />
      </Modal>
    </>
  );
}
