import type { Metadata } from "next";
import { AtelierServicesShowcase } from "@/components/modules/AtelierServicesShowcase";

export const metadata: Metadata = {
  title: "Atelier Services & Bespoke Capabilities",
  description:
    "Explore Fadé Exclusives bespoke tailoring, private Abuja, Nigeria Atelier visits, group wedding commissions, and heirloom garment care.",
};

export default function ServicesPage() {
  return <AtelierServicesShowcase />;
}
