"use client";

import React from "react";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/data/home/site-config";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";

const contactDetails = [
  {
    icon: MapPin,
    label: "Adresă",
    value: siteConfig.address,
  },
  {
    icon: Phone,
    label: "Telefon",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    label: "Program secretariat",
    value: "Luni - Vineri: 08:00 - 16:00",
  },
];

export default function ContactPreview() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

          {/* CONTACT INFO */}
          <FadeUp>
            <SectionTitle
              title="Contact"
              subtitle="Suntem aici să răspundem întrebărilor tale. Nu ezita să ne contactezi."
              alignment="left"
              accent="gold"
              className="mb-10"
            />

            <div className="space-y-6">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return detail.href ? (
                  <a
                    key={detail.label}
                    href={detail.href}
                    className="flex items-start gap-4 group p-4 rounded-xl hover:bg-white transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>

                    <div>
                      <p className="text-sm text-text-secondary mb-0.5">
                        {detail.label}
                      </p>
                      <p className="font-medium text-text-primary group-hover:text-primary transition-colors">
                        {detail.value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div
                    key={detail.label}
                    className="flex items-start gap-4 p-4 rounded-xl"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>

                    <div>
                      <p className="text-sm text-text-secondary mb-0.5">
                        {detail.label}
                      </p>
                      <p className="font-medium text-text-primary">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Button
                href="/contact"
                variant="primary"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Pagina de contact
              </Button>
            </div>
          </FadeUp>

          {/* MAP (GOOGLE MAPS IFRAME) */}
          <FadeUp delay={0.2}>
            <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden h-[400px] lg:h-full min-h-[350px]">

              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d504.48698936268886!2d28.03769243982521!3d44.33442199986806!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40ba9d3c2006762d%3A0xfe9b1d7d7f0c002e!2sAnghel%20Saligny%20High%20School!5e0!3m2!1sen!2sus!4v1778521331089!5m2!1sen!2sus"
              />

            </div>
          </FadeUp>

        </div>
      </div>
    </section>
  );
}