import React from "react";
import Image from "next/image";
import { Calendar, Clock, MapPin, Tag } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { upcomingEvents, type Event } from "@/lib/data/activities/events";

const categoryStyles: Record<string, { bg: string; text: string }> = {
  Cultural: { bg: "bg-purple-100", text: "text-purple-700" },
  Sportiv: { bg: "bg-emerald-100", text: "text-emerald-700" },
  Academic: { bg: "bg-blue-100", text: "text-blue-700" },
  Social: { bg: "bg-amber-100", text: "text-amber-700" },
};

export default function Events() {
  return (
    <section id="events" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Evenimente"
          subtitle="Rămâi la curent cu activitățile și evenimentele organizate în cadrul liceului"
          alignment="center"
          accent="gold"
          className="mb-16"
        />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {upcomingEvents.map((event: typeof upcomingEvents[number], index: number) => {
            const categoryStyle = categoryStyles[event.category];

            return (
              <FadeUp key={event.id} delay={index * 0.1}>
                <div className="bg-background rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group flex flex-col sm:flex-row">
                  {/* Image */}
                  <div className="relative sm:w-2/5 aspect-[16/10] sm:aspect-auto overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6 sm:w-3/5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className={cn("text-xs font-semibold px-3 py-1 rounded-full", categoryStyle.bg, categoryStyle.text)}>
                          {event.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
                        {event.description}
                      </p>
                    </div>

                    <div className="space-y-2 text-xs text-text-secondary pt-4 border-t border-border">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{new Date(event.date).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}