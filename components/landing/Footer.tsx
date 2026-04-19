"use client";

import { EditableText } from "@/components/editor/EditableText";
import { useContent } from "@/components/providers/content-provider";
import { Link } from "@/i18n/navigation";
import { AtSign, Briefcase, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const navIds = ["home", "services", "solutions", "industries", "contact"] as const;
const navAnchors: Record<(typeof navIds)[number], string> = {
  home: "#top",
  services: "#services",
  solutions: "#solutions",
  industries: "#industries",
  contact: "#contact",
};

export function Footer() {
  const { content, displayLocale, getString } = useContent();
  const email = getString("contact.email") ?? "office@bsc.ge";
  const phone = getString("contact.phone") ?? "";

  return (
    <footer className="border-t border-border/60 bg-card/40 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr_0.9fr_0.9fr]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-foreground text-sm font-bold text-background shadow-md dark:bg-accent dark:text-foreground">
                BSC
              </span>
              <div>
                <p className="font-bold text-foreground">BSC LLC</p>
                <p className="text-xs text-muted">Business Software Consulting</p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              <EditableText path="footer.tagline" as="span" />
            </p>
            <div className="mt-5 flex gap-2">
              <SocialLink
                href="https://www.linkedin.com/"
                label="LinkedIn"
                icon={<Briefcase className="h-4 w-4" />}
              />
              <SocialLink
                href="https://www.facebook.com/"
                label="Facebook"
                icon={<MessageCircle className="h-4 w-4" />}
              />
              <SocialLink
                href={`mailto:${email}`}
                label="Email"
                icon={<AtSign className="h-4 w-4" />}
              />
            </div>
          </div>

          <FooterColumn label={<EditableText path="footer.linksLabel" as="span" />}>
            {navIds.map((key) => (
              <a
                key={key}
                href={navAnchors[key]}
                className="block py-1 text-sm text-muted transition-colors hover:text-foreground"
              >
                {content.nav[key][displayLocale]}
              </a>
            ))}
          </FooterColumn>

          <FooterColumn
            label={<EditableText path="footer.contactLabel" as="span" />}
          >
            <a
              href={`mailto:${email}`}
              className="flex items-start gap-2 py-1 text-sm text-muted transition-colors hover:text-foreground"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0" />
              <span className="break-all">{email}</span>
            </a>
            {phone ? (
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="flex items-start gap-2 py-1 text-sm text-muted transition-colors hover:text-foreground"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{phone}</span>
              </a>
            ) : null}
            <div className="flex items-start gap-2 py-1 text-sm text-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                <EditableText path="contact.address" as="span" />
              </span>
            </div>
          </FooterColumn>

          <FooterColumn label="Partners">
            <a
              href="https://www.exact.com/"
              target="_blank"
              rel="noreferrer"
              className="block py-1 text-sm text-muted transition-colors hover:text-foreground"
            >
              <EditableText path="footer.exactAlt" as="span" />
            </a>
            <a
              href="https://www.microsoft.com/"
              target="_blank"
              rel="noreferrer"
              className="block py-1 text-sm text-muted transition-colors hover:text-foreground"
            >
              <EditableText path="footer.microsoftAlt" as="span" />
            </a>
            <a
              href="https://dynamics.microsoft.com/"
              target="_blank"
              rel="noreferrer"
              className="block py-1 text-sm text-muted transition-colors hover:text-foreground"
            >
              Dynamics 365
            </a>
            <a
              href="https://www.microsoft.com/microsoft-365"
              target="_blank"
              rel="noreferrer"
              className="block py-1 text-sm text-muted transition-colors hover:text-foreground"
            >
              Microsoft 365
            </a>
          </FooterColumn>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs text-muted sm:flex-row sm:px-6 sm:text-left">
          <p>
            <EditableText path="footer.rights" as="span" />
          </p>
          <Link href="/" className="font-semibold hover:text-foreground">
            bsc.ge
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  label,
  children,
}: {
  label: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
        {label}
      </p>
      <div className="flex flex-col">{children}</div>
    </div>
  );
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background/60 text-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground"
    >
      {icon}
    </a>
  );
}
