import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Our Painting Services — The Clean Canvas | Murfreesboro, TN",
  description:
    "Interior painting, exterior painting, cabinet refinishing, and color consultation. The Clean Canvas serves homeowners and businesses in Murfreesboro, TN.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
