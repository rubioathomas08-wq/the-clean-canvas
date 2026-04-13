import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us — The Clean Canvas | Murfreesboro, TN",
  description:
    "Get a free painting estimate from The Clean Canvas. Call (615) 796-6627 or fill out our contact form. Serving Murfreesboro, TN and Middle Tennessee.",
};

export default function ContactPage() {
  return <ContactContent />;
}
