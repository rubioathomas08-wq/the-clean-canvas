import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us — The Clean Canvas | Murfreesboro, TN",
  description:
    "Learn about The Clean Canvas — a Murfreesboro-based painting company built on clean work, honest pricing, and attention to detail.",
};

export default function AboutPage() {
  return <AboutContent />;
}
