import type { Metadata } from "next";
import HeroSection from "@/components/Contact/HeroSection";
import ContactCards from "@/components/Contact/ContactCards";
import ContactForm from "@/components/Contact/ContactForm";
import MapEmbed from "@/components/Contact/MapEmbed";

export const metadata: Metadata = {
  title: "Contact - Liceul Teoretic Anghel Saligny",
  description:
    "Contactează Liceul Teoretic Anghel Saligny din Cernavodă. Telefon, email, adresă și formular de contact.",
};

export default function ContactPage() {
  return (
    <main>
      <HeroSection />
      <ContactCards />
      <ContactForm />
      <MapEmbed />
    </main>
  );
}