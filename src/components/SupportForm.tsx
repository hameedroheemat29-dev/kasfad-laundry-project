"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/schemas";
import { useApp } from "@/lib/store";

const topics = [
  "Flight booking",
  "Tour enquiry",
  "Visa assistance",
  "Package reservation",
  "Existing booking support",
  "Group & corporate travel",
  "Other",
];

/**
 * Customer-support message form. Used in the landing-page contact section
 * and inside the account dashboard. Messages are stored locally (demo).
 */
export function SupportForm({ defaultTopic }: { defaultTopic?: string }) {
  const { user, sendMessage, notify } = useApp();
  const [sentTo, setSentTo] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: user?.name ?? "",
      email: user?.email ?? "",
      topic: defaultTopic ?? "",
      message: "",
    },
  });

  async function onSubmit(values: ContactValues) {
    // Simulated send — frontend demo, no backend.
    await new Promise((resolve) => setTimeout(resolve, 700));
    sendMessage({
      name: values.fullName,
      email: values.email,
      topic: values.topic,
      message: values.message,
    });
    setSentTo(values.email);
    notify("success", "Message sent!", "Our support team replies within 24 hours.");
  }

  if (sentTo) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <CheckCircle2 className="size-14 text-emerald-500" aria-hidden />
        <h3 className="mt-4 font-display text-xl font-extrabold text-ink-950">Message sent!</h3>
        <p className="mt-2 max-w-sm text-[0.88rem] leading-relaxed text-ink-700/75">
          Thank you for reaching out. Our support team will reply to{" "}
          <strong className="text-ink-950">{sentTo}</strong> within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSentTo(null);
            reset({ fullName: user?.name ?? "", email: user?.email ?? "", topic: "", message: "" });
          }}
          className="btn btn-outline mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">Your name</span>
          <input
            type="text"
            className="field"
            placeholder="e.g. Aisha Bello"
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <span className="field-error block">{errors.fullName.message}</span>
          ) : null}
        </label>
        <label className="block">
          <span className="field-label">Email address</span>
          <input
            type="email"
            className="field"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email ? <span className="field-error block">{errors.email.message}</span> : null}
        </label>
        <label className="block sm:col-span-2">
          <span className="field-label">How can we help?</span>
          <select className="field" aria-invalid={!!errors.topic} {...register("topic")}>
            <option value="" disabled>
              Choose a topic…
            </option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
          {errors.topic ? <span className="field-error block">{errors.topic.message}</span> : null}
        </label>
        <label className="block sm:col-span-2">
          <span className="field-label">Message</span>
          <textarea
            rows={5}
            className="field resize-none"
            placeholder="Tell us about your trip, dates, budget or the booking you need help with…"
            aria-invalid={!!errors.message}
            {...register("message")}
          />
          {errors.message ? (
            <span className="field-error block">{errors.message.message}</span>
          ) : null}
        </label>
      </div>
      <button type="submit" disabled={isSubmitting} className="btn btn-brand mt-5 w-full sm:w-auto">
        <Send className="size-4" aria-hidden />
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
      <p className="field-hint mt-3">
        We reply within 24 hours — usually much faster during work hours.
      </p>
    </form>
  );
}
