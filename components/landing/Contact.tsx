"use client";

import { useContent } from "@/components/providers/content-provider";
import { EditableText } from "@/components/editor/EditableText";
import { EditableString } from "@/components/editor/EditableString";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useRef, useState } from "react";

export function Contact() {
  const { content, displayLocale, editable, getString } = useContent();
  const email = getString("contact.email") ?? "office@bsc.ge";
  const phone = getString("contact.phone") ?? "";
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`BSC website — ${name || "Inquiry"}`);
    const body = encodeURIComponent(`${message}\n\n—\n${name}\n${from}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          label={content.nav.contact[displayLocale]}
          title={content.contact.heading[displayLocale]}
          subtitle={content.contact.subheading[displayLocale]}
        />

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="flex flex-col gap-5">
            <InfoRow
              icon={<Mail className="h-5 w-5" />}
              labelKey="Email"
              accent
            >
              {editable ? (
                <EditableString
                  path="contact.email"
                  className="text-base font-semibold text-foreground"
                />
              ) : (
                <a
                  href={`mailto:${email}`}
                  className="text-base font-semibold text-foreground hover:text-accent"
                >
                  {email}
                </a>
              )}
            </InfoRow>

            {phone || editable ? (
              <InfoRow
                icon={<Phone className="h-5 w-5" />}
                labelKey="Phone"
                accent
              >
                {editable ? (
                  <EditableString
                    path="contact.phone"
                    className="text-base font-semibold text-foreground"
                  />
                ) : phone ? (
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="text-base font-semibold text-foreground hover:text-accent"
                  >
                    {phone}
                  </a>
                ) : null}
              </InfoRow>
            ) : null}

            <InfoRow
              icon={<MapPin className="h-5 w-5" />}
              labelKey={content.nav.contact[displayLocale]}
            >
              <span className="text-base font-semibold text-foreground">
                <EditableText path="contact.address" as="span" />
              </span>
            </InfoRow>

            <InfoRow icon={<Clock className="h-5 w-5" />} labelKey="Hours">
              <span className="text-base font-semibold text-foreground">
                <EditableText path="contact.hours" as="span" />
              </span>
            </InfoRow>

            <div className="mt-2 overflow-hidden rounded-2xl border border-border">
              <MapPanel />
            </div>
          </Card>

          <Card>
            <form ref={formRef} onSubmit={submit} className="flex flex-col gap-4">
              <Field label={<EditableText path="contact.formName" as="span" />}>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
                  required
                />
              </Field>
              <Field label={<EditableText path="contact.formEmail" as="span" />}>
                <input
                  type="email"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
                  required
                />
              </Field>
              <Field
                label={<EditableText path="contact.formMessage" as="span" />}
              >
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
                  required
                />
              </Field>
              <div
                role="button"
                tabIndex={0}
                onClick={() => formRef.current?.requestSubmit()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    formRef.current?.requestSubmit();
                  }
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-foreground py-3 text-sm font-semibold text-background shadow-lg shadow-black/10 transition-opacity hover:opacity-95 active:scale-[0.98] dark:bg-accent dark:text-foreground dark:shadow-accent/20 sm:w-auto sm:px-10"
              >
                <EditableText path="contact.formSubmit" />
              </div>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  labelKey,
  children,
  accent,
}: {
  icon: React.ReactNode;
  labelKey: string;
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <span
        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          accent
            ? "bg-accent/15 text-accent"
            : "bg-card text-muted ring-1 ring-border"
        }`}
      >
        {icon}
      </span>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          {labelKey}
        </p>
        <div>{children}</div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

function MapPanel() {
  return (
    <div className="relative h-40 w-full bg-gradient-to-br from-accent/10 via-card to-background">
      <svg
        viewBox="0 0 400 160"
        className="absolute inset-0 h-full w-full text-border"
        aria-hidden
      >
        <defs>
          <pattern
            id="grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.5"
            />
          </pattern>
        </defs>
        <rect width="400" height="160" fill="url(#grid)" />
        <path
          d="M 20 120 C 80 80, 140 110, 200 70 S 320 90, 380 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.6"
        />
      </svg>
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-accent ring-4 ring-accent/20" />
        </span>
        <span className="mt-2 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
          Tbilisi · Georgia
        </span>
      </div>
    </div>
  );
}
