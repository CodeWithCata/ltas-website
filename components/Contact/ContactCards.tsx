import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import FadeUp from "@/components/animations/FadeUp";
import { contactDetails, departments } from "@/lib/data/contact/details";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MapPin,
  Phone,
  Mail,
  Clock,
};

export default function ContactCards() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
          {contactDetails.map((detail: typeof contactDetails[number], index: number) => {
            const Icon = iconMap[detail.icon];

            return (
              <FadeUp key={detail.id} delay={index * 0.08} y={20}>
                {detail.href ? (
                  <a
                    href={detail.href}
                    className="group block bg-background rounded-2xl border border-border p-5 sm:p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      {Icon && <Icon className="w-6 h-6 text-primary" />}
                    </div>
                    <p className="text-sm text-text-secondary mb-1">{detail.label}</p>
                    <p className="font-semibold text-text-primary group-hover:text-primary transition-colors break-words">
                      {detail.value}
                    </p>
                  </a>
                ) : (
                  <div className="group block bg-background rounded-2xl border border-border p-5 sm:p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      {Icon && <Icon className="w-6 h-6 text-primary" />}
                    </div>
                    <p className="text-sm text-text-secondary mb-1">{detail.label}</p>
                    <p className="font-semibold text-text-primary break-words">
                      {detail.value}
                    </p>
                  </div>
                )}
              </FadeUp>
            );
          })}
        </div>

        {/* Departments */}
        <FadeUp delay={0.3}>
          <div className="bg-background rounded-2xl border border-border p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-text-primary mb-6">Contacte departamente</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {departments.map((dept: typeof departments[number]) => (
                <div
                  key={dept.id}
                  className="bg-white rounded-xl border border-border p-5 hover:shadow-sm transition-shadow duration-300"
                >
                  <h3 className="font-semibold text-text-primary mb-3">{dept.department}</h3>
                  <div className="space-y-2 text-sm">
                    <p className="text-text-secondary">
                      <span className="font-medium text-text-primary">{dept.person}</span>
                    </p>
                    <a
                      href={`mailto:${dept.email}`}
                      className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {dept.email}
                    </a>
                    <a
                      href={`tel:${dept.phone}`}
                      className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {dept.phone}
                    </a>
                    <p className="flex items-center gap-2 text-text-secondary">
                      <Clock className="w-3.5 h-3.5" />
                      {dept.schedule}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}