/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, MapPin, Phone, Star, ChevronRight } from "lucide-react";
import { BookingPage } from "./components/Booking";
import StaffPage from "./components/StaffPortal";

const FadeIn = ({ children, delay = 0, className = "" }: { children: ReactNode, delay?: number, className?: string, key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

function Navbar({ onBook, onDrSelam, transparent = true }: { onBook: () => void; onDrSelam: () => void; transparent?: boolean }) {
  const [aboutOpen, setAboutOpen] = React.useState(false);

  return (
    <nav
      className={`${transparent ? "absolute" : "relative"} top-0 left-0 right-0 z-20 w-full flex items-center justify-between py-6 px-6 md:px-12 lg:px-24 ${!transparent ? "bg-white border-b border-brand-text/10 shadow-sm" : ""}`}
    >
      {/* Logo */}
      <div className={`flex items-center gap-2 font-serif text-2xl md:text-3xl font-semibold tracking-wide ${transparent ? "text-white" : "text-brand-text"}`}>
        <img src="/logo.svg" alt="Finan Logo" className={`h-8 md:h-10 w-auto ${transparent ? "brightness-0 invert" : ""}`} />
        <span>FINAN</span>
      </div>

      {/* Nav links */}
      <div className="hidden md:flex items-center space-x-10 text-sm font-medium">

        {/* About dropdown */}
        <div className="relative" onMouseEnter={() => setAboutOpen(true)} onMouseLeave={() => setAboutOpen(false)}>
          <button
            className={`flex items-center gap-1 font-sans transition-colors ${transparent ? "text-white/80 hover:text-white" : "text-brand-text/80 hover:text-brand-text"}`}
          >
            About us
            <svg
              xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              className={`transition-transform duration-200 ${aboutOpen ? "rotate-180" : ""}`}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {/* Dropdown panel */}
          {aboutOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 bg-white rounded-sm shadow-[0_8px_40px_-8px_rgba(0,0,0,0.18)] py-2 border border-brand-text/5">
              {/* Active indicator bar */}
              <div className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-10 h-[3px] bg-brand-primary rounded-full" />
              <a
                href="#about"
                onClick={() => setAboutOpen(false)}
                className="block px-5 py-3 text-sm font-sans text-brand-text/80 hover:text-brand-text hover:bg-brand-bg transition-colors"
              >
                General Information
              </a>
              <button
                onClick={() => { setAboutOpen(false); onDrSelam(); }}
                className="w-full text-left px-5 py-3 text-sm font-sans text-brand-text/80 hover:text-brand-text hover:bg-brand-bg transition-colors"
              >
                Dr. Selam
              </button>
            </div>
          )}
        </div>

        <a href="#services" className={`font-sans transition-colors ${transparent ? "text-white/80 hover:text-white" : "text-brand-text/80 hover:text-brand-text"}`}>Services</a>
        <a href="#contact" className={`font-sans transition-colors ${transparent ? "text-white/80 hover:text-white" : "text-brand-text/80 hover:text-brand-text"}`}>Contact</a>
      </div>

      {/* CTA button */}
      <button
        onClick={onBook}
        className={`hidden md:block px-6 py-2.5 text-sm font-medium rounded-sm font-sans uppercase tracking-widest text-[11px] transition-colors ${transparent ? "bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white/20" : "bg-brand-accent text-white hover:bg-brand-accent/90"}`}
      >
        Book an appointment
      </button>
    </nav>
  );
}

function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden -mt-[88px]">
      {/* Full-bleed background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark cinematic overlay — left heavy so text pops */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background:
            "linear-gradient(105deg, rgba(10,12,12,0.78) 0%, rgba(10,12,12,0.55) 50%, rgba(10,12,12,0.25) 100%)",
        }}
      />

      {/* Bottom fade to blend into the next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40"
        style={{
          zIndex: 2,
          background: "linear-gradient(to bottom, transparent, var(--color-brand-bg))",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 flex flex-col items-start pt-[88px]">
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.4em" }}
          animate={{ opacity: 1, letterSpacing: "0.25em" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-sans text-[11px] uppercase tracking-[0.25em] text-brand-primary font-semibold mb-6"
        >
          Finan Specialty Dental Clinic
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.08] text-white max-w-3xl"
        >
          The art of a{" "}
          <span className="italic" style={{ color: "var(--color-brand-primary)" }}>
            perfect smile.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          className="mt-6 text-base md:text-lg text-white/70 max-w-md leading-relaxed font-light font-sans"
        >
          Experience world-class dental care in a calm, luxurious environment.
          We combine advanced technology with a gentle touch to transform your smile.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={onBook}
            className="px-8 py-4 bg-brand-accent text-white text-xs uppercase tracking-widest font-bold rounded-sm flex items-center gap-3 hover:bg-brand-accent/90 transition-all group font-sans"
          >
            Begin Your Journey
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#services"
            className="px-8 py-4 bg-transparent border border-white/40 text-white text-xs uppercase tracking-widest font-bold rounded-sm hover:bg-white/10 transition-all font-sans text-center"
          >
            Explore Services
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/40 text-[10px] uppercase tracking-widest font-sans font-bold">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <FadeIn>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-brand-text">
            Excellence in Every Detail
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-base md:text-lg text-brand-text/70 leading-relaxed font-light font-sans">
            At Finan Specialty Dental Clinic, we believe that a healthy smile is the foundation of confidence. Our clinic is designed to provide a serene, stress-free experience from the moment you walk in. With a focus on trust and professionalism, our expert team uses the latest techniques to ensure your comfort and deliver exceptional results.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Cosmetic Dentistry", desc: "Veneers, whitening, and complete smile makeovers." },
    { title: "Implantology", desc: "Permanent, natural-looking solutions for missing teeth." },
    { title: "Orthodontics", desc: "Clear aligners and modern braces for perfect alignment." },
    { title: "Restorative Care", desc: "Crowns, bridges, and advanced restorative treatments." }
  ];

  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto space-y-24">

        {/* Services List */}
        <div className="space-y-12">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brand-text/10 pb-8">
              <h2 className="font-serif text-4xl md:text-5xl text-brand-text">Our Expertise</h2>
              <p className="text-brand-text/60 max-w-sm font-light font-sans">Tailored treatments designed to meet your unique dental needs.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <FadeIn key={i} delay={i * 0.1} className="space-y-4 group cursor-pointer">
                <div className={`h-1 w-12 ${i % 2 === 0 ? 'bg-brand-primary/30 group-hover:bg-brand-primary' : 'bg-brand-accent/30 group-hover:bg-brand-accent'} transition-colors duration-500`}></div>
                <h3 className="font-serif text-xl text-brand-text">{service.title}</h3>
                <p className="text-brand-text/70 font-light text-sm leading-relaxed font-sans">{service.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Case Studies & Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <FadeIn className="space-y-8">
            <h3 className="font-serif text-3xl text-brand-text">Featured Case</h3>
            <div className="bg-white p-8 rounded-sm shadow-[0_4px_40px_-10px_rgba(0,0,0,0.05)] space-y-6 border border-brand-text/5">
              <div className="w-full h-48 bg-brand-bg flex items-center justify-center rounded-sm">
                <span className="text-brand-text/20 text-[10px] uppercase tracking-widest font-sans">Case Image</span>
              </div>
              <h4 className="font-serif text-xl">Restoring Confidence</h4>
              <p className="text-brand-text/70 font-light text-sm leading-relaxed font-sans">
                A complex full-mouth restoration involving implants and ceramic veneers. The patient achieved a natural, functional, and beautiful smile in just three visits.
              </p>
              <button className="text-brand-primary text-xs uppercase tracking-widest font-bold flex items-center gap-1 hover:gap-2 transition-all font-sans">
                Read Full Case <ChevronRight size={16} />
              </button>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="space-y-8">
            <h3 className="font-serif text-3xl text-brand-text">Patient Stories</h3>
            <div className="space-y-8">
              {[
                { quote: "The most calming dental experience I've ever had. The results exceeded my expectations.", author: "Sarah M." },
                { quote: "Professional, elegant, and truly painless. Finan Clinic changed how I view dentistry.", author: "James L." }
              ].map((testimonial, i) => (
                <div key={i} className="space-y-4 border-l-2 border-brand-accent/50 pl-6 py-2">
                  <div className="flex gap-1 text-brand-accent">
                    {[1,2,3,4,5].map(star => <Star key={star} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-lg font-serif italic text-brand-text/80">"{testimonial.quote}"</p>
                  <p className="text-xs uppercase tracking-widest font-bold text-brand-text/40 font-sans">— {testimonial.author}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  );
}

function Transformations({ onBook }: { onBook: () => void }) {
  const cases = [
    {
      title: "Real Patient Transformation",
      subtitle: "Orthodontic Treatment — Finan Specialty Dental Clinic",
      before: "/patient1-before.png",
      after: "/patient1-after.png",
    },
    {
      title: "Real Patient Transformation",
      subtitle: "Restorative Treatment — Finan Specialty Dental Clinic",
      before: "/patient2-before.png",
      after: "/patient2-after.png",
    },
  ];

  return (
    <section className="bg-white py-24 md:py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <FadeIn>
            <div>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-text leading-tight">
                Life-Changing
              </h2>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl italic text-brand-primary leading-tight">
                Transformations
              </h2>
              <p className="mt-5 text-brand-text/60 font-light font-sans text-base max-w-md leading-relaxed">
                See how our specialty dental treatments have helped real patients regain their confidence and improve their oral health.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <button
              onClick={onBook}
              className="font-sans text-sm font-semibold text-brand-text underline underline-offset-4 hover:text-brand-primary transition-colors whitespace-nowrap"
            >
              View All Cases
            </button>
          </FadeIn>
        </div>

        {/* Cases */}
        <div className="space-y-10">
          {cases.map((c, idx) => (
            <FadeIn key={idx} delay={idx * 0.15}>
              <div className="bg-[#f7f8fa] rounded-2xl p-6 md:p-8 shadow-[0_2px_24px_-4px_rgba(0,0,0,0.07)]">
                {/* Three-photo strip: Before / In Progress placeholder / After */}
                <div className="grid grid-cols-3 gap-3 md:gap-4 rounded-xl overflow-hidden mb-6">
                  {/* BEFORE */}
                  <div className="relative group overflow-hidden rounded-xl">
                    <img
                      src={c.before}
                      alt="Before treatment"
                      className="w-full h-52 md:h-72 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-brand-text/80 text-white text-[11px] font-bold font-sans uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm">
                      Before
                    </span>
                  </div>

                  {/* IN PROGRESS — center image uses after as stand-in with overlay label */}
                  <div className="relative group overflow-hidden rounded-xl">
                    <img
                      src={c.before}
                      alt="Treatment in progress"
                      className="w-full h-52 md:h-72 object-cover object-top transition-transform duration-700 group-hover:scale-105 brightness-90 contrast-105"
                      style={{ filter: "grayscale(30%) brightness(0.88)" }}
                    />
                    {/* Finan branding watermark overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-end pb-5 pointer-events-none">
                      <img src="/logo.svg" alt="Finan" className="h-8 w-8 opacity-70 brightness-0 invert mb-1" />
                      <span className="text-white text-[10px] font-bold font-sans uppercase tracking-widest opacity-80 text-center leading-tight px-2">
                        FINAN DENTAL
                      </span>
                    </div>
                    <span className="absolute top-3 left-3 bg-brand-primary text-white text-[11px] font-bold font-sans uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm">
                      In Progress
                    </span>
                  </div>

                  {/* AFTER */}
                  <div className="relative group overflow-hidden rounded-xl">
                    <img
                      src={c.after}
                      alt="After treatment"
                      className="w-full h-52 md:h-72 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-brand-accent text-white text-[11px] font-bold font-sans uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm">
                      After
                    </span>
                  </div>
                </div>

                {/* Caption */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-brand-text">{c.title}</h3>
                    <p className="font-sans text-sm text-brand-text/50 font-light mt-0.5">{c.subtitle}</p>
                  </div>
                  <button
                    onClick={onBook}
                    className="flex items-center gap-2 text-brand-primary text-xs font-bold uppercase tracking-widest font-sans hover:gap-3 transition-all"
                  >
                    Book Similar Treatment <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function DrSelamPage({ onBack, onBook }: { onBack: () => void; onBook: () => void }) {
  const days = [
    { day: "Monday",    hours: "8:30AM – 6:00PM", open: true },
    { day: "Tuesday",   hours: "8:30AM – 6:00PM", open: true },
    { day: "Wednesday", hours: "8:30AM – 6:00PM", open: true },
    { day: "Thursday",  hours: "8:30AM – 6:00PM", open: true },
    { day: "Friday",    hours: "8:30AM – 6:00PM", open: true },
    { day: "Saturday",  hours: "8:30AM – 6:00PM", open: true },
    { day: "Sunday",    hours: "Closed",           open: false },
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-brand-primary/20">

      {/* Sticky top nav — solid white on this page */}
      <Navbar onBook={onBook} onDrSelam={() => {}} transparent={false} />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-[#EDF4FA] min-h-[90vh] flex items-center">

        {/* Faint dental‑chair watermark background */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'%3E%3Ccircle cx='300' cy='300' r='280' fill='%234FB3E8' opacity='0.07'/%3E%3C/svg%3E\")",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col lg:flex-row items-center gap-12 py-20">

          {/* LEFT — text */}
          <div className="flex-1 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-sans text-brand-primary text-base md:text-lg font-medium leading-snug"
            >
              DDS Cosmetic &amp; Restorative<br />Dentistry Specialist
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl text-brand-text leading-tight"
            >
              Dr. Selam
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-[11px] uppercase tracking-[0.2em] text-brand-text/50 font-bold"
            >
              Founder &amp; Clinical Director
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-sans text-base text-brand-text/70 font-light leading-relaxed max-w-lg"
            >
              Dr. Selam is the visionary Founder and Clinical Director of Finan Specialty Dental Clinic — the premier fully digital dental center in Addis Ababa. With a deep passion for dental excellence that began in her youth, she pursued her Dental Degree and traveled extensively across Europe, the Middle East, and Asia to train under the world's leading dental specialists.
            </motion.p>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex items-center gap-3 pt-2"
            >
              {[
                { label: "Facebook",  color: "#1877F2", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { label: "Instagram", color: "#E1306C", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M7.5 20.5h9a4 4 0 0 0 4-4v-9a4 4 0 0 0-4-4h-9a4 4 0 0 0-4 4v9a4 4 0 0 0 4 4z" },
                { label: "TikTok",    color: "#010101", path: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.5a8.18 8.18 0 0 0 4.77 1.52V6.57a4.85 4.85 0 0 1-1-.12z" },
              ].map(({ label, color, path }) => (
                <a key={label} href="#" aria-label={label}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform hover:scale-110"
                  style={{ backgroundColor: color }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </motion.div>

            {/* Back link */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              onClick={onBack}
              className="flex items-center gap-2 text-brand-primary text-xs uppercase tracking-widest font-bold font-sans hover:gap-3 transition-all pt-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
              Back to Home
            </motion.button>
          </div>

          {/* RIGHT — Dr Selam photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex-1 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Soft glow ring */}
              <div className="absolute inset-0 rounded-full bg-brand-primary/10 blur-3xl scale-110" />
              <img
                src="/dr-selam.png"
                alt="Dr. Selam — Founder & Clinical Director"
                className="relative w-72 md:w-96 lg:w-[420px] h-auto object-cover rounded-2xl shadow-[0_24px_80px_-12px_rgba(79,179,232,0.25)]"
              />
              {/* Credential badge */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white rounded-xl px-6 py-3 shadow-lg flex items-center gap-3 whitespace-nowrap border border-brand-primary/10">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-accent flex-shrink-0" />
                <span className="font-sans text-[11px] uppercase tracking-widest font-bold text-brand-text">DDS — Cosmetic &amp; Restorative Dentistry</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BIO + WORKING HOURS ──────────────────────────────── */}
      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr_360px] gap-12 lg:gap-16">

          {/* Column 1 — early journey */}
          <FadeIn className="space-y-6">
            <p className="font-sans text-brand-text/75 leading-relaxed">
              Dr. Selam's journey in the field of dentistry started when she was a young girl. Growing up, she had always been fascinated by the science of dentistry and was drawn to the idea of helping people achieve healthy and beautiful smiles. After completing her undergraduate studies in dentistry, Dr. Selam travelled extensively around the world to gain exposure to different dental techniques and learn from leading dental experts.
            </p>

            {/* Secondary photo */}
            <div className="mt-6 overflow-hidden rounded-xl">
              <img
                src="/dr-selam.png"
                alt="Dr. Selam at work"
                className="w-full h-64 object-cover object-top hover:scale-105 transition-transform duration-700"
              />
            </div>
          </FadeIn>

          {/* Column 2 — career story */}
          <FadeIn delay={0.1} className="space-y-5">
            <p className="font-sans text-brand-text/75 leading-relaxed">
              Her experiences abroad opened her eyes to the possibilities of patient-centric dentistry and inspired her to create a clinic that puts patients at the forefront of everything it does. With this goal in mind, Dr. Selam founded Finan Specialty Dental Clinic with the vision of providing world-class dental care tailored to the individual needs of each patient.
            </p>
            <p className="font-sans text-brand-text/75 leading-relaxed">
              Over the years, Dr. Selam has built a reputation for being a skilled and compassionate dentist who truly cares about the well-being of her patients. She has introduced new techniques and technologies to the Ethiopian dental industry and is known for her ability to stay at the forefront of advancements in the field.
            </p>
            <p className="font-sans text-brand-text/75 leading-relaxed">
              Today, Dr. Selam is a leader in the dental community, and Finan Clinic is widely regarded as one of the top dental facilities in Ethiopia. She continues to be a driving force behind the clinic's success, and her dedication to patients and commitment to excellence serves as an inspiration to everyone who works with her.
            </p>
          </FadeIn>

          {/* Column 3 — Working Hours card */}
          <FadeIn delay={0.2}>
            <div className="border-2 border-brand-primary/30 rounded-xl p-7 space-y-6 sticky top-8">
              <div>
                <h3 className="font-serif text-2xl text-brand-primary font-semibold">Working Hours</h3>
                <p className="font-sans text-sm text-brand-text/60 font-light mt-2 leading-relaxed">
                  Book a visit with Dr. Selam now. Check her working hours and click Book to continue.
                </p>
              </div>

              <div className="space-y-1">
                {days.map(({ day, hours, open }) => (
                  <div key={day} className="flex items-center justify-between gap-3 py-2.5 border-b border-brand-text/8 last:border-0">
                    <span className="font-sans text-sm text-brand-text font-medium w-28 shrink-0">{day}</span>
                    <span className={`font-sans text-xs flex-1 ${open ? "text-brand-text/55" : "text-brand-text/40 italic"}`}>{hours}</span>
                    {open ? (
                      <button
                        onClick={onBook}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 bg-brand-primary text-white text-[11px] font-bold uppercase tracking-wider font-sans rounded-sm hover:bg-brand-primary/90 transition-colors shrink-0"
                      >
                        Book
                        <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>

              <button
                onClick={onBook}
                className="w-full py-3.5 bg-brand-accent text-white text-xs font-bold uppercase tracking-widest font-sans rounded-sm hover:bg-brand-accent/90 transition-colors flex items-center justify-center gap-2"
              >
                Book an Appointment
                <ChevronRight size={15} />
              </button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

function ContactTeam({ onBook }: { onBook: () => void }) {
  const days = [
    { day: "Monday",    hours: "8:30AM – 6:00PM" },
    { day: "Tuesday",   hours: "8:30AM – 6:00PM" },
    { day: "Wednesday", hours: "8:30AM – 6:00PM" },
    { day: "Thursday",  hours: "8:30AM – 6:00PM" },
    { day: "Friday",    hours: "8:30AM – 6:00PM" },
    { day: "Saturday",  hours: "8:30AM – 6:00PM" },
    { day: "Sunday",    hours: "8:30AM – 6:00PM" },
  ];

  return (
    <section id="contact-team" className="bg-brand-bg py-20 md:py-28">
      {/* Header */}
      <FadeIn className="text-center mb-14 px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-brand-text">
          Contact <span className="italic text-brand-primary">Our Team</span>
        </h2>
        <p className="mt-4 text-brand-text/60 font-light font-sans text-base max-w-lg mx-auto leading-relaxed">
          Please feel free to contact us for any questions or concerns. Our team is always here to help.
        </p>
      </FadeIn>

      {/* Map + Working Hours */}
      <div className="relative mx-4 md:mx-8 lg:mx-16 rounded-sm overflow-hidden" style={{ height: "520px" }}>
        {/* Google Map */}
        <iframe
          title="Finan Dental Clinic Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5483!2d38.7946!3d9.0158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85db1c7a5555%3A0xabcdef!2sAbrams+Building%2C+Cameroon+St%2C+Addis+Ababa!5e0!3m2!1sen!2set!4v1680000000000!5m2!1sen!2set"
          width="100%"
          height="100%"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Working Hours panel — overlaid on the right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="absolute top-0 right-0 h-full w-full max-w-xs md:max-w-sm flex flex-col"
          style={{ background: "#1a3a6b" }}
        >
          <div className="flex-1 overflow-y-auto p-7 md:p-9 space-y-6">
            {/* Panel title */}
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-white font-semibold">Working Hours</h3>
              <p className="mt-1.5 text-white/60 text-sm font-sans font-light leading-snug">
                Check out our office hours to plan your visit.
              </p>
            </div>

            {/* Days list */}
            <div className="space-y-3">
              {days.map(({ day, hours }, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 last:border-0 last:pb-0"
                >
                  <span className="font-sans text-sm text-white font-medium w-24 shrink-0">{day}</span>
                  <span className="font-sans text-xs text-white/60 font-light flex-1 text-center">{hours}</span>
                  <button
                    onClick={onBook}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-brand-primary text-brand-primary text-[11px] font-bold uppercase tracking-wider font-sans hover:bg-brand-primary hover:text-white transition-all shrink-0"
                  >
                    Book
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </button>
                </div>
              ))}
            </div>

            {/* Flexible Time CTA */}
            <div className="pt-2">
              <h4 className="font-serif text-xl text-white font-semibold mb-3">Need Flexible Time?</h4>
              <button
                onClick={onBook}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-sm border border-brand-primary text-brand-primary text-xs font-bold uppercase tracking-widest font-sans hover:bg-brand-primary hover:text-white transition-all group"
              >
                Book for an Appointment
                <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Info Cards — Address, Phone, Email */}
      <div className="mt-14 px-6 md:px-12 lg:px-24 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto text-center">
        {/* Address */}
        <FadeIn delay={0} className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-brand-primary/10">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4FB3E8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <div>
            <h4 className="font-serif text-xl text-brand-text font-semibold mb-1">Address</h4>
            <p className="text-brand-text/60 font-sans text-sm font-light leading-relaxed">
              Abrams Building, Cameroon St,<br />Addis Ababa, Ethiopia
            </p>
          </div>
        </FadeIn>

        {/* Phone */}
        <FadeIn delay={0.15} className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-brand-primary/10">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4FB3E8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.16 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16z"/>
            </svg>
          </div>
          <div>
            <h4 className="font-serif text-xl text-brand-text font-semibold mb-1">Book By Phone</h4>
            <p className="text-brand-text/60 font-sans text-sm font-light leading-relaxed">
              +251 948 023 831<br />+251 984 470 444
            </p>
          </div>
        </FadeIn>

        {/* Email */}
        <FadeIn delay={0.3} className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-brand-primary/10">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4FB3E8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
            </svg>
          </div>
          <div>
            <h4 className="font-serif text-xl text-brand-text font-semibold mb-1">Email Us</h4>
            <p className="text-brand-text/60 font-sans text-sm font-light leading-relaxed">
              info@finandental.com
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Contact({ onBook, onStaff }: { onBook: () => void, onStaff: () => void }) {
  return (
    <section id="contact" className="bg-brand-text text-white py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
        <FadeIn className="space-y-8 flex-1">
          <h2 className="font-serif text-4xl md:text-5xl">Ready for a change?</h2>
          <p className="text-white/70 font-light max-w-md leading-relaxed font-sans">
            Schedule your private consultation today and take the first step toward your perfect smile.
          </p>
          <button 
            onClick={onBook}
            className="px-8 py-4 bg-brand-accent text-white text-xs uppercase tracking-widest font-bold rounded-sm hover:bg-brand-accent/90 transition-colors font-sans"
          >
            Request an Appointment
          </button>
        </FadeIn>

        <FadeIn delay={0.2} className="flex-1 space-y-8 md:pl-12 md:border-l border-white/10">
          <div className="space-y-6">
            <div className="flex items-start gap-4 font-sans">
              <MapPin className="text-brand-primary shrink-0 mt-1" size={20} />
              <div>
                <h4 className="font-medium mb-1 uppercase tracking-widest text-[11px] text-white/50">Location</h4>
                <p className="text-white/80 font-light text-sm leading-relaxed">
                  Abrams Building, Cameroon St, Addis Ababa
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 font-sans">
              <Phone className="text-brand-primary shrink-0 mt-1" size={20} />
              <div>
                <h4 className="font-medium mb-1 uppercase tracking-widest text-[11px] text-white/50">Phone</h4>
                <p className="text-white/80 font-light text-sm">
                  +251 94 802 3831
                </p>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/30 uppercase tracking-widest font-bold font-sans">
            <span className="flex items-center gap-3">
              © 2026 <img src="/logo.svg" alt="Finan Logo" className="h-4 w-auto brightness-0 invert opacity-40" /> FINAN Specialty Dental Clinic
            </span>
            <div className="flex items-center gap-6">
              <button 
                onClick={onStaff}
                className="hover:text-white transition-colors"
              >
                Staff Portal
              </button>
              <span>Designed with elegance.</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default function App() {
  const [view, setView] = useState<"home" | "booking" | "staff" | "drselam">("home");

  if (view === "booking") {
    return <BookingPage onBack={() => setView("home")} />;
  }

  if (view === "staff") {
    return <StaffPage onClose={() => setView("home")} />;
  }

  if (view === "drselam") {
    return <DrSelamPage onBack={() => setView("home")} onBook={() => setView("booking")} />;
  }

  return (
    <div className="min-h-screen selection:bg-brand-primary/20 selection:text-brand-text bg-brand-bg relative">
      <Navbar onBook={() => setView("booking")} onDrSelam={() => setView("drselam")} transparent={true} />
      <main>
        <Hero onBook={() => setView("booking")} />
        <About />
        <Services />
        <Transformations onBook={() => setView("booking")} />
        <ContactTeam onBook={() => setView("booking")} />
      </main>
      <Contact onBook={() => setView("booking")} onStaff={() => setView("staff")} />
    </div>
  );
}
