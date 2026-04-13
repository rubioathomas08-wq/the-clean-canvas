"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

const services = [
  {
    title: "Interior Painting",
    description:
      "Whether it's a single accent wall or every room in the house, we deliver smooth, even coats with clean lines and zero mess. We move and cover furniture, tape edges with precision, and leave your space spotless when we're done.",
    features: [
      "Walls, ceilings, and trim",
      "Accent walls and feature surfaces",
      "Drywall repair and patching",
      "Furniture and floor protection",
    ],
  },
  {
    title: "Exterior Painting",
    description:
      "Your home's exterior takes a beating from Tennessee heat, rain, and humidity. We use premium exterior paints designed to last, applied with proper prep — power washing, scraping, priming — so the finish holds up for years.",
    features: [
      "Siding, brick, and stucco",
      "Doors, shutters, and trim",
      "Deck and fence staining",
      "Full power wash and surface prep",
    ],
  },
  {
    title: "Cabinet Refinishing",
    description:
      "A full kitchen remodel can cost tens of thousands. Cabinet refinishing gives you a brand-new kitchen look at a fraction of the price. We sand, prime, and paint your existing cabinets for a factory-smooth finish.",
    features: [
      "Kitchen and bathroom cabinets",
      "Sand, prime, and multi-coat finish",
      "Hardware removal and reinstall",
      "Color matching and custom colors",
    ],
  },
  {
    title: "Color Consultation",
    description:
      "Picking the right color can feel overwhelming. We help you narrow down options based on your lighting, furniture, and personal style. We bring samples, test swatches on your walls, and make sure you love it before we start.",
    features: [
      "In-home color assessment",
      "Curated palette recommendations",
      "Sample swatches on your walls",
      "Coordination with existing decor",
    ],
  },
];

const faqs = [
  {
    q: "How long does a typical paint job take?",
    a: "Most interior rooms take 1-2 days. A full exterior can take 3-5 days depending on size and prep work needed. We'll give you an exact timeline before we start.",
  },
  {
    q: "Do I need to move my furniture?",
    a: "Nope — we handle that. We move furniture to the center of the room and cover everything with drop cloths. When we're done, we put it all back.",
  },
  {
    q: "What kind of paint do you use?",
    a: "We use premium paints from trusted brands like Sherwin-Williams and Benjamin Moore. We'll recommend the best option based on your surface and budget.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Absolutely. We'll come out, look at the project, and give you an honest quote — no hidden fees, no pressure.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. We carry full liability insurance so you're protected on every project.",
  },
  {
    q: "Do you serve areas outside Murfreesboro?",
    a: "Yes! We serve all of Middle Tennessee including Smyrna, La Vergne, Lebanon, Franklin, and Nashville.",
  },
];

export default function ServicesContent() {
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
            Our Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl text-off-white mb-4"
          >
            What We Can Do for You
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-text max-w-2xl mx-auto"
          >
            From a single room to a full property makeover, we bring the same
            level of care and craftsmanship to every project.
          </motion.p>
        </div>
      </SectionWrapper>

      {/* Service Cards */}
      <SectionWrapper>
        <div className="space-y-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-dark-card border border-white/5 rounded-xl p-6 md:p-8 hover:border-primary/20 transition-all duration-300"
            >
              <h2 className="font-display text-xl md:text-2xl text-off-white mb-3">
                {service.title}
              </h2>
              <p className="text-gray-text text-sm leading-relaxed mb-5">
                {service.description}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-off-white/80"
                  >
                    <svg
                      className="w-4 h-4 text-primary flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <SectionWrapper>
        <div className="text-center mb-10">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">
            Common Questions
          </p>
          <h2 className="font-display text-2xl md:text-4xl text-off-white">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-dark-card border border-white/5 rounded-xl p-6"
            >
              <h3 className="font-display text-base text-off-white mb-2">
                {faq.q}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                {faq.a}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="text-center">
          <h2 className="font-display text-2xl md:text-4xl text-off-white mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-gray-text max-w-xl mx-auto mb-8">
            Tell us what you&apos;re looking for and we&apos;ll get back to you
            with a free estimate — usually within 24 hours.
          </p>
          <Button href="/contact">Get a Free Quote</Button>
        </div>
      </SectionWrapper>
    </main>
  );
}
