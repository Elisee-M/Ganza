"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { categories } from "@/lib/data/categories";
import { whatsappLink } from "@/lib/config/site";

interface FormValues {
  name: string;
  contact: string;
  subject: string;
  message: string;
}

const initialValues: FormValues = {
  name: "",
  contact: "",
  subject: "",
  message: "",
};

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "opened" | "unconfigured";

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  const contact = values.contact.trim();
  if (!contact) {
    errors.contact = "Add a phone number or an email address.";
  } else if (contact.includes("@")) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      errors.contact = "That email address does not look complete.";
    }
  } else if (contact.replace(/\D/g, "").length < 7) {
    errors.contact = "That phone number looks too short.";
  }

  if (!values.subject) {
    errors.subject = "Choose what the enquiry is about.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please write a little more, at least 10 characters.";
  }

  return errors;
}

export function EnquiryForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("idle");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(`enquiry-${firstError}`)?.focus();
      return;
    }

    const composed = [
      `Hello Ganza Electronics,`,
      "",
      `Name: ${values.name.trim()}`,
      `Contact: ${values.contact.trim()}`,
      `About: ${values.subject}`,
      "",
      values.message.trim(),
    ].join("\n");

    const href = whatsappLink(composed);
    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
      setStatus("opened");
    } else {
      setStatus("unconfigured");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          id="enquiry-name"
          name="name"
          label="Your name"
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
          error={errors.name}
          autoComplete="name"
          required
        />
        <Input
          id="enquiry-contact"
          name="contact"
          label="Phone or email"
          hint="Whichever is easier for you."
          value={values.contact}
          onChange={(event) => update("contact", event.target.value)}
          error={errors.contact}
          autoComplete="email"
          required
        />
      </div>

      <Select
        id="enquiry-subject"
        name="subject"
        label="What is it about?"
        value={values.subject}
        onChange={(event) => update("subject", event.target.value)}
        aria-invalid={errors.subject ? true : undefined}
        aria-describedby={errors.subject ? "enquiry-subject-error" : undefined}
        required
      >
        <option value="">Choose a topic</option>
        {categories.map((category) => (
          <option key={category.id} value={category.name}>
            {category.name}
          </option>
        ))}
        <option value="Order question">Order question</option>
        <option value="After-sales support">After-sales support</option>
        <option value="General enquiry">General enquiry</option>
      </Select>
      {errors.subject ? (
        <p id="enquiry-subject-error" className="-mt-3 text-sm text-danger">
          {errors.subject}
        </p>
      ) : null}

      <div>
        <label
          htmlFor="enquiry-message"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Message
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "enquiry-message-error" : "enquiry-message-hint"
          }
          required
          className="w-full rounded-field border border-line bg-paper px-3.5 py-3 text-sm leading-relaxed text-ink placeholder:text-muted/70 transition-colors hover:border-plum/30 focus:border-plum focus:outline-none"
          placeholder="What are you looking for? Include the model you have if it matters."
        />
        {errors.message ? (
          <p id="enquiry-message-error" className="mt-1.5 text-sm text-danger">
            {errors.message}
          </p>
        ) : (
          <p id="enquiry-message-hint" className="mt-1.5 text-sm text-muted">
            Tell us what you need it for, and any budget in mind.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg">
          <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Prepare WhatsApp message
        </Button>
        <p className="max-w-xs text-xs leading-relaxed text-muted">
          This form does not send anything by itself. It prepares a message you
          can send from your own WhatsApp.
        </p>
      </div>

      <div role="status" aria-live="polite">
        {status === "opened" ? (
          <p className="rounded-field border border-success/30 bg-success/5 px-4 py-3 text-sm text-success">
            WhatsApp should open in a new tab with your enquiry filled in. Press
            send there to reach the shop. Nothing was sent automatically.
          </p>
        ) : status === "unconfigured" ? (
          <p className="rounded-field border border-yellow-deep/40 bg-yellow-soft/50 px-4 py-3 text-sm text-ink">
            Nothing was sent. The shop&apos;s WhatsApp number has not been
            confirmed yet, so this form is not connected. Please use the contact
            details on this page once they are available.
          </p>
        ) : null}
      </div>
    </form>
  );
}
