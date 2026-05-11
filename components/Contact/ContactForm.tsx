"use client";

import React, { useState, useEffect } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import Button from "@/components/ui/Button";
import { checkRateLimit, recordSubmission } from "@/lib/rate-limit";
import {
  contactFormFields,
  contactFormInitialValues,
  contactFormValidation,
  type ContactFormData,
} from "@/lib/data/contact/form";

interface FormErrors {
  [key: string]: string;
}

const MAX_SUBMISSIONS = 5;

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(contactFormInitialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error" | "rate-limited">("idle");
  const [remaining, setRemaining] = useState(MAX_SUBMISSIONS);

  useEffect(() => {
    const { remaining: left } = checkRateLimit();
    setRemaining(left);
  }, []);

  const validateField = (name: string, value: string | boolean) => {
    const rules = contactFormValidation[name as keyof typeof contactFormValidation];
    if (!rules) return "";

    if ("required" in rules && rules.required && !value) {
      return rules.required;
    }

    if (typeof value === "string") {
      if ("minLength" in rules && rules.minLength && value.length < rules.minLength.value) {
        return rules.minLength.message;
      }
      if ("pattern" in rules && rules.pattern && !rules.pattern.value.test(value)) {
        return rules.pattern.message;
      }
    }

    if (name === "consent" && !value && "required" in rules) {
      return rules.required;
    }

    return "";
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const newValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => ({ ...prev, [name]: newValue }));
    
    const error = validateField(name, newValue);
    setErrors((prev) => {
      const newErrors = { ...prev };
      if (error) {
        newErrors[name] = error;
      } else {
        delete newErrors[name];
      }
      return newErrors;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("idle");

    // Validate all fields
    const newErrors: FormErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      const error = validateField(key, value);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // Rate limit check
    const { allowed, remaining: left } = checkRateLimit();

    if (!allowed) {
      setSubmitStatus("rate-limited");
      setRemaining(0);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to send");

      recordSubmission();
      setRemaining(left - 1);
      setSubmitStatus("success");
      setFormData(contactFormInitialValues);
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Trimite-ne un mesaj"
          subtitle="Completează formularul și îți vom răspunde în cel mai scurt timp posibil"
          alignment="center"
          accent="gold"
          className="mb-12"
        />

        <FadeUp>
          <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 lg:p-10 shadow-sm">
            {/* Success Message */}
            {submitStatus === "success" && (
              <div className="flex items-start gap-3 bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-8">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-emerald-700 mb-1">Mesaj trimis cu succes!</p>
                  <p className="text-sm text-emerald-600">
                    Îți mulțumim pentru mesaj. Îți vom răspunde în cel mai scurt timp.
                  </p>
                  {remaining <= 2 && remaining > 0 && (
                    <p className="text-xs text-emerald-500 mt-2">
                      Mai ai {remaining} mesaj{remaining === 1 ? "" : "e"} disponibil{remaining === 1 ? "" : "e"} astăzi.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Error Message */}
            {submitStatus === "error" && (
              <div className="flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-xl p-5 mb-8">
                <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-primary mb-1">Eroare la trimitere</p>
                  <p className="text-sm text-text-secondary">
                    A apărut o problemă. Te rugăm să încerci din nou sau să ne contactezi direct.
                  </p>
                </div>
              </div>
            )}

            {/* Rate Limit Message */}
            {submitStatus === "rate-limited" && (
              <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-700 mb-1">Limită atinsă</p>
                  <p className="text-sm text-amber-600">
                    Ai trimis deja {MAX_SUBMISSIONS} mesaje astăzi. Te rugăm să revii mâine sau să ne contactezi direct la telefon sau email.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Remaining submissions hint */}
              <div className="flex items-center justify-between text-xs text-text-secondary">
                <span className="text-xs text-text-secondary">
                  Toate câmpurile marcate cu <span className="text-primary">*</span> sunt obligatorii
                </span>
              </div>

              {/* Name Fields */}
              <div className="grid sm:grid-cols-2 gap-6">
                {contactFormFields.slice(0, 2).map((field) => (
                  <div key={field.id}>
                    <label
                      htmlFor={field.id}
                      className="block text-sm font-medium text-text-primary mb-2"
                    >
                      {field.label}
                      {field.required && <span className="text-primary ml-1">*</span>}
                    </label>
                    <input
                      type={field.type}
                      id={field.id}
                      name={field.name}
                      value={formData[field.name as keyof ContactFormData] as string}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className={cn(
                        "w-full px-4 py-3 bg-background border rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all",
                        errors[field.name] ? "border-primary/60" : "border-border"
                      )}
                      aria-invalid={!!errors[field.name]}
                      aria-describedby={errors[field.name] ? `${field.id}-error` : undefined}
                    />
                    {errors[field.name] && (
                      <p id={`${field.id}-error`} className="text-xs text-primary mt-1.5">
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Email <span className="text-primary ml-1">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="exemplu@email.com"
                  className={cn(
                    "w-full px-4 py-3 bg-background border rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all",
                    errors.email ? "border-primary/60" : "border-border"
                  )}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="text-xs text-primary mt-1.5">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Telefon
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="07XX XXX XXX"
                  className={cn(
                    "w-full px-4 py-3 bg-background border rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all",
                    errors.phone ? "border-primary/60" : "border-border"
                  )}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                />
                {errors.phone && (
                  <p id="phone-error" className="text-xs text-primary mt-1.5">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Subiect <span className="text-primary ml-1">*</span>
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={cn(
                    "w-full px-4 py-3 bg-background border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all appearance-none",
                    errors.subject ? "border-primary/60" : "border-border"
                  )}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                >
                  <option value="">Selectați un subiect</option>
                  {contactFormFields
                    .find((f) => f.name === "subject")
                    ?.options?.map((opt: { value: string; label: string }) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                </select>
                {errors.subject && (
                  <p id="subject-error" className="text-xs text-primary mt-1.5">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Mesaj <span className="text-primary ml-1">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Scrieți mesajul dumneavoastră..."
                  className={cn(
                    "w-full px-4 py-3 bg-background border rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all resize-none",
                    errors.message ? "border-primary/60" : "border-border"
                  )}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="text-xs text-primary mt-1.5">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Consent */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 rounded border-border text-primary focus:ring-primary/20 cursor-pointer"
                  aria-invalid={!!errors.consent}
                  aria-describedby={errors.consent ? "consent-error" : undefined}
                />
                <label htmlFor="consent" className="text-sm text-text-secondary cursor-pointer">
                  Sunt de acord cu{" "}
                  <a href="/privacy" className="text-primary hover:underline">
                    politica de confidențialitate
                  </a>{" "}
                  și prelucrarea datelor personale.
                  <span className="text-primary ml-1">*</span>
                </label>
              </div>
              {errors.consent && (
                <p id="consent-error" className="text-xs text-primary -mt-4 ml-7">
                  {errors.consent}
                </p>
              )}

              {/* Submit */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting || remaining === 0}
                icon={isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                iconPosition="right"
                className="w-full sm:w-auto"
              >
                {remaining === 0
                  ? "Limită atinsă"
                  : isSubmitting
                  ? "Se trimite..."
                  : "Trimite mesajul"}
              </Button>
            </form>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}