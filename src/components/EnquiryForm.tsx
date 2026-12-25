"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, CircleCheck, Send } from "lucide-react";
import { enquiryServiceOptions } from "@/config/services";
import { enquiryMessage, whatsappLink, type Enquiry } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

type Errors = Partial<Record<keyof Enquiry, string>>;

const empty: Enquiry = { name: "", phone: "", email: "", service: "", details: "" };

function validate(v: Enquiry): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  const digits = v.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) e.phone = "Please enter a valid phone number.";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.service) e.service = "Please choose a service.";
  if (v.details.trim().length < 10) e.details = "Please describe your project in a few words.";
  return e;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-1.5 text-xs font-medium text-red-700"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

const fieldBase =
  "w-full rounded-xl border bg-white px-4 py-3.5 text-[15px] text-ink-950 placeholder:text-ink-400 transition-[border-color,box-shadow] duration-300 outline-none hover:border-ink-900/25 focus:border-brass-500 focus:ring-4 focus:ring-brass-400/20";

export function EnquiryForm() {
  const uid = useId();
  const [values, setValues] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const set = (key: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(`${uid}-${firstInvalid}`)?.focus();
      return;
    }
    // Opens WhatsApp with the enquiry pre-filled. The visitor still has to press Send.
    window.open(whatsappLink(enquiryMessage(values)), "_blank", "noopener,noreferrer");
    setOpened(true);
  };

  const field = (key: keyof Enquiry) => ({
    id: `${uid}-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-error` : undefined,
    className: cn(fieldBase, errors[key] ? "border-red-600/70" : "border-ink-900/12"),
  });

  const label = "mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-600";

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={`${uid}-title`} className="space-y-5">
      <div>
        <h3 id={`${uid}-title`} className="font-display text-[28px] font-semibold tracking-[-0.03em] text-ink-950">
          Send an enquiry
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
          Fill in your details and we&apos;ll open WhatsApp with your enquiry ready to send.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>Full Name</label>
          <input {...field("name")} type="text" autoComplete="name" placeholder="Your full name" required />
          <FieldError id={`${uid}-name-error`} message={errors.name} />
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={label}>Phone Number</label>
          <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" required />
          <FieldError id={`${uid}-phone-error`} message={errors.phone} />
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>
            Email Address <span className="font-sans normal-case tracking-normal text-ink-400">(optional)</span>
          </label>
          <input {...field("email")} type="email" autoComplete="email" placeholder="you@example.com" />
          <FieldError id={`${uid}-email-error`} message={errors.email} />
        </div>
        <div>
          <label htmlFor={`${uid}-service`} className={label}>Service Required</label>
          <div className="relative">
            <select {...field("service")} required className={cn(field("service").className, "appearance-none pr-10", !values.service && "text-ink-400")}>
              <option value="" disabled>Select a service</option>
              {enquiryServiceOptions.map((o) => (
                <option key={o} value={o} className="text-ink-950">
                  {o}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-500" aria-hidden="true" />
          </div>
          <FieldError id={`${uid}-service-error`} message={errors.service} />
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-details`} className={label}>Project Description</label>
        <textarea
          {...field("details")}
          rows={5}
          placeholder="Briefly describe your project idea, requirements or timeline…"
          required
          className={cn(field("details").className, "resize-y")}
        />
        <FieldError id={`${uid}-details-error`} message={errors.details} />
      </div>

      <button
        type="submit"
        className="group inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-ink-950 px-6 text-[15px] font-medium text-white transition-[background-color,transform] duration-300 ease-premium hover:bg-ink-800 active:scale-[0.99]"
      >
        Send enquiry via WhatsApp
        <Send className="size-4 text-brass-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </button>

      <div aria-live="polite">
        <AnimatePresence>
          {opened && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-2 rounded-xl border border-emerald-700/20 bg-emerald-50 p-3.5 text-sm text-emerald-900"
            >
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
              WhatsApp has opened with your enquiry pre-filled. Please press Send in WhatsApp to share it with us.
            </motion.p>
          )}
        </AnimatePresence>
        {!opened && (
          <p className="text-center text-xs leading-relaxed text-ink-500">
            Your details are not stored on this website — they go straight into a WhatsApp message you send yourself.
          </p>
        )}
      </div>
    </form>
  );
}
