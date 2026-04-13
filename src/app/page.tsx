"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

const services = [
  {
    title: "Interior Painting",
    description:
      "Walls, ceilings, trim, and accent features — finished with precision and zero mess.",
    icon: (
      <svg
        className="w-8 h-8 text-primary"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z"
        />
      </svg>
    ),
  },
  {
    title: "Exterior Painting",
    description:
      "Boost your curb appeal with durable exterior coatings that hold up against Tennessee weather.",
    icon: (
      <svg
        className="w-8 h-8 text-primary"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    title: "Cabinet Refinishing",
    description:
      "Give your kitchen a fresh new look without the cost of a full renovation.",
    icon: (
      <svg
        className="w-8 h-8 text-primary"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2z"
        />
      </svg>
    ),
  },
  {
    title: "Color Consultation",
    description:
      "Not sure what colors to go with? We help you pick the perfect palette for your space.",
    icon: (
      <svg
        className="w-8 h-8 text-primary"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
        />
      </svg>
    ),
  },
];

const steps = [
  {
    num: "01",
    title: "Get a Free Estimate",
    description:
      "Call us or fill out our contact form. We'll set up a time to look at your project — no pressure, no obligations.",
  },
  {
    num: "02",
    title: "We Prep & Protect",
    description:
      "Before a single brush stroke, we mask, tape, and cover everything. Your floors, furniture, and fixtures stay spotless.",
  },
  {
    num: "03",
    title: "Flawless Finish",
    description:
      "We paint with care, clean up after ourselves, and do a final walkthrough with you to make sure every detail is right.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-bg/95 to-dark-bg" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary text-sm md:text-base font-medium tracking-widest uppercase mb-4"
          >
            Professional Painting in Murfreesboro, TN
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-off-white leading-tight mb-6"
          >
            Every Wall Tells
            <br />
            <span className="text-primary">a Story</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-text text-base md:text-lg max-w-2xl mx-auto mb-8"
          >
            Flawless interior and exterior painting for homes and businesses
            across Murfreesboro and Middle Tennessee. Clean work, honest
            pricing, and results you can see.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button href="/contact">Get a Free Quote</Button>
            <Button href="/services" variant="secondary">
              View Our Services
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <SectionWrapper>
        <div className="text-center mb-10">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">
            What We Do
          </p>
          <h2 className="font-display text-2xl md:text-4xl text-off-white">
            Painting Done Right
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-dark-card border border-white/5 rounded-xl p-6 hover:border-primary/30 transition-all duration-300"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="font-display text-xl text-off-white mb-2">
                {service.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* How It Works */}
      <SectionWrapper className="bg-dark-card/50 rounded-2xl">
        <div className="text-center mb-10">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">
            How It Works
          </p>
          <h2 className="font-display text-2xl md:text-4xl text-off-white">
            Simple From Start to Finish
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center"
            >
              <span className="text-primary font-display text-4xl md:text-5xl opacity-40">
                {step.num}
              </span>
              <h3 className="font-display text-lg text-off-white mt-2 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Testimonial */}
      <SectionWrapper>
        <div className="bg-dark-card border border-white/5 rounded-xl p-8 md:p-12 text-center">
          <svg
            className="w-10 h-10 text-primary/40 mx-auto mb-4"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
          </svg>
          <p className="text-off-white text-lg md:text-xl leading-relaxed mb-6 max-w-3xl mx-auto font-display">
            &ldquo;The paint looks flawless and completely transformed our
            space.&rdquo;
          </p>
          <p className="text-primary text-sm font-medium">
            — Verified Google Review
          </p>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="text-center">
          <h2 className="font-display text-2xl md:text-4xl text-off-white mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-gray-text max-w-xl mx-auto mb-8">
            Get a free, no-pressure estimate. We&apos;ll walk through your
            project, answer your questions, and give you an honest quote.
          </p>
          <Button href="/contact">Get Your Free Estimate</Button>
        </div>
      </SectionWrapper>
    </main>
  );
}
