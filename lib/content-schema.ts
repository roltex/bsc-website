import { z } from "zod";

export const localeBlockSchema = z.object({
  ka: z.string(),
  en: z.string(),
  ru: z.string(),
});

export type LocaleBlock = z.infer<typeof localeBlockSchema>;

const emptyLocaleBlock = (): LocaleBlock => ({ ka: "", en: "", ru: "" });

export const pageWidgetSchema = z.discriminatedUnion("type", [
  z.object({
    id: z.string(),
    type: z.literal("richtext"),
    title: localeBlockSchema.optional(),
    body: localeBlockSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal("callout"),
    variant: z.enum(["info", "warning", "success"]).default("info"),
    body: localeBlockSchema,
  }),
  z.object({
    id: z.string(),
    type: z.literal("spacer"),
    height: z.number().min(16).max(400).default(48),
  }),
]);

export type PageWidget = z.infer<typeof pageWidgetSchema>;

export const siteContentSchema = z.object({
  meta: z.object({
    siteName: localeBlockSchema,
    siteDescription: localeBlockSchema,
  }),
  nav: z.object({
    home: localeBlockSchema,
    services: localeBlockSchema,
    solutions: localeBlockSchema,
    industries: localeBlockSchema,
    contact: localeBlockSchema,
    admin: localeBlockSchema,
  }),
  hero: z.object({
    badge: localeBlockSchema,
    title: localeBlockSchema,
    subtitle: localeBlockSchema,
    ctaPrimary: localeBlockSchema,
    ctaSecondary: localeBlockSchema,
  }),
  partners: z
    .object({
      label: localeBlockSchema.default(emptyLocaleBlock),
      items: z
        .array(
          z.object({
            name: z.string(),
            tagline: localeBlockSchema,
          }),
        )
        .default([]),
    })
    .default({ label: emptyLocaleBlock(), items: [] }),
  about: z.object({
    heading: localeBlockSchema,
    label: localeBlockSchema,
    paragraphs: z.array(localeBlockSchema),
    stats: z.array(
      z.object({
        value: z.string(),
        label: localeBlockSchema,
      }),
    ),
  }),
  offer: z.object({
    heading: localeBlockSchema,
    subheading: localeBlockSchema,
    items: z.array(
      z.object({
        title: localeBlockSchema,
        description: localeBlockSchema,
      }),
    ),
  }),
  process: z
    .object({
      label: localeBlockSchema.default(emptyLocaleBlock),
      heading: localeBlockSchema.default(emptyLocaleBlock),
      subheading: localeBlockSchema.default(emptyLocaleBlock),
      steps: z
        .array(
          z.object({
            title: localeBlockSchema,
            description: localeBlockSchema,
          }),
        )
        .default([]),
    })
    .default({
      label: emptyLocaleBlock(),
      heading: emptyLocaleBlock(),
      subheading: emptyLocaleBlock(),
      steps: [],
    }),
  solutions: z.object({
    heading: localeBlockSchema,
    subheading: localeBlockSchema,
    items: z.array(
      z.object({
        title: localeBlockSchema,
        description: localeBlockSchema,
        bullets: z.array(localeBlockSchema).optional(),
      }),
    ),
  }),
  whyUs: z
    .object({
      label: localeBlockSchema.default(emptyLocaleBlock),
      heading: localeBlockSchema.default(emptyLocaleBlock),
      subheading: localeBlockSchema.default(emptyLocaleBlock),
      items: z
        .array(
          z.object({
            title: localeBlockSchema,
            description: localeBlockSchema,
          }),
        )
        .default([]),
    })
    .default({
      label: emptyLocaleBlock(),
      heading: emptyLocaleBlock(),
      subheading: emptyLocaleBlock(),
      items: [],
    }),
  industries: z.object({
    heading: localeBlockSchema,
    subheading: localeBlockSchema,
    items: z.array(localeBlockSchema),
  }),
  contact: z.object({
    heading: localeBlockSchema,
    subheading: localeBlockSchema,
    email: z.string(),
    phone: z.string().default(""),
    hours: localeBlockSchema.default(emptyLocaleBlock),
    address: localeBlockSchema,
    formName: localeBlockSchema,
    formEmail: localeBlockSchema,
    formMessage: localeBlockSchema,
    formSubmit: localeBlockSchema,
  }),
  footer: z.object({
    tagline: localeBlockSchema,
    rights: localeBlockSchema,
    exactAlt: localeBlockSchema,
    microsoftAlt: localeBlockSchema,
    linksLabel: localeBlockSchema.default(emptyLocaleBlock),
    contactLabel: localeBlockSchema.default(emptyLocaleBlock),
    socialLabel: localeBlockSchema.default(emptyLocaleBlock),
  }),
  pageWidgets: z.array(pageWidgetSchema).default([]),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
