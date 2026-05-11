import React from "react";
import { Navigation } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import Button from "@/components/ui/Button";

export default function MapEmbed() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Unde ne găsești"
          subtitle="Situați în inima orașului Cernavodă, într-o clădire modernă și accesibilă"
          alignment="center"
          accent="gold"
          className="mb-12"
        />

        <FadeUp>
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Google Maps */}
            <div className="lg:col-span-2 bg-background rounded-2xl border border-border overflow-hidden shadow-sm min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d504.48698936268886!2d28.03769243982521!3d44.33442199986806!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40ba9d3c2006762d%3A0xfe9b1d7d7f0c002e!2sAnghel%20Saligny%20High%20School!5e0!3m2!1sen!2sus!4v1778521331089!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Hartă Liceul Teoretic Anghel Saligny - Cernavodă"
              />
            </div>

            {/* Directions Card */}
            <div className="bg-background rounded-2xl border border-border p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Navigation className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-lg font-bold text-text-primary mb-3">
                  Cum ajungi la noi
                </h3>

                <div className="space-y-4 text-sm text-text-secondary leading-relaxed">
                  <p>
                    Liceul Teoretic Anghel Saligny este situat central,
                    ușor accesibil cu transportul public și auto.
                  </p>

                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">
                      Cu autobuzul
                    </h4>
                    <p>
                      Liniile 1, 2 și 3 — stația
                      &quot;Liceul Anghel Saligny&quot;
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">
                      Cu trenul
                    </h4>
                    <p>Gara Cernavodă — 10 minute de mers pe jos</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">
                      Cu mașina
                    </h4>
                    <p>
                      Parcare disponibilă în curtea liceului și pe
                      străzile adiacente
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <Button
                  href="https://www.google.com/maps?q=Strada+Anghel+Saligny+24+Liceul+Teoretic+Anghel+Saligny,+905200+Cernavodă,+Romania"
                  variant="secondary"
                  size="sm"
                  external
                  icon={<Navigation className="w-4 h-4" />}
                  iconPosition="right"
                  className="w-full"
                >
                  Deschide în Google Maps
                </Button>
              </div>
            </div>

          </div>
        </FadeUp>
      </div>
    </section>
  );
}