"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

const values = [
  {
    title: "Clean Work, Every Time",
    description:
      "We protect your home like it's our own. Drop cloths, tape, careful prep — and we clean up completely when we're done.",
    icon: (
      <svg
        className="w-7 h-7 text-primary"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 13l4 4L19 7"
        />
      </svg>
    ),
  },
  {
    title: "Honest Pricing",
    description:
      "No hidden fees, no surprise charges. We quote you a price, and that's what you pay. Period.",
    icon: (
      <svg
        className="w-7 h-7 text-primary"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Detail-Obsessed",
    description:
      "We're not done until the edges are sharp, the coats are even, and you're completely satisfied with the result.",
    icon: (
      <svg
        className="w-7 h-7 text-primary"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    ),
  },
  {
    title: "Local & Reliable",
    description:
      "We live and work right here in Murfreesboro. When you call, you get us — not a call center.",
    icon: (
      <svg
        className="w-7 h-7 text-primary"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
];

export default function AboutContent() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <SectionWrapper>
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary text-sm font-medium tracking-widest uppercase mb-2"
          >
            About Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl text-off-white mb-4"
          >
            Built on Clean Work &<br />
            Honest Results
          </motion.h1>
        </div>
      </SectionWrapper>

      {/* Story */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-2xl md:text-3xl text-off-white mb-4">
              Our Story
            </h2>
            <div className="space-y-4 text-gray-text text-sm leading-relaxed">
              <p>
                The Clean Canvas was started with one simple belief: a great
                paint job should be the standard, not the exception. Too many
                painters cut corners — rushed prep, sloppy edges, paint on
                your floors. We do things differently.
              </p>
              <p>
                We&apos;re a Murfreesboro-based painting company that treats every
                project like it&apos;s our own home. From the first coat of
                primer to the final walkthrough, we focus on the details that
                make the difference between a paint job and a transformation.
              </p>
              <p>
                Whether it&apos;s a single bedroom refresh or a full exterior
                repaint, we show up on time, keep things clean, and don&apos;t
                stop until you&apos;re completely satisfied.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-dark-card border border-white/5 rounded-xl aspect-[4/3] flex items-center justify-center"
          >
            <div className="text-center px-8">
              <svg
                className="w-16 h-16 text-primary/30 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="text-gray-text text-sm">
                Photo of our team at work
              </p>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper>
        <div className="text-center mb-10">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">
            Why Choose Us
          </p>
          <h2 className="font-display text-2xl md:text-4xl text-off-white">
            What Sets Us Apart
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-dark-card border border-white/5 rounded-xl p-6 flex gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                {value.icon}
              </div>
              <div>
                <h3 className="font-display text-lg text-off-white mb-1">
                  {value.title}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="text-center">
          <h2 className="font-display text-2xl md:text-4xl text-off-white mb-4">
            Let&apos;s Get Started
          </h2>
          <p className="text-gray-text max-w-xl mx-auto mb-8">
            Ready to see what a professional paint job can do for your home or
            business? Reach out today for a free estimate.
          </p>
          <Button href="/contact">Contact Us</Button>
        </div>
      </SectionWrapper>
    </main>
  );
}
