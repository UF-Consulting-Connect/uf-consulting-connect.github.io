/**
 * Loads and checks every file in /content.
 *
 * If someone makes a mistake while editing (a missing title, a bad date, a
 * broken link), the build stops with a plain-language message and the live
 * website keeps its last working version.
 */
import { parse } from 'yaml';
import { z } from 'astro/zod';
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<string>('/content/*.yaml', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const images = import.meta.glob<{ default: ImageMetadata }>(
  '/content/images/*.{jpg,jpeg,png,webp,svg}',
  { eager: true },
);

/* ---------- Reusable field types ---------- */

const required = z.string({ error: 'is missing or is not text' }).trim().min(1, 'cannot be empty');
/** May be left as "" until known; pages then show "To be updated". */
const optional = z.string().nullish().transform((value) => value?.trim() ?? '');
const isLink = (value: string) => value === '' || /^(https?:\/\/\S+|\/(?!\/)\S*)$/.test(value);
const optionalLink = optional.refine(isLink, 'must be "" or start with https:// or /');
const path = z.string().regex(/^\/([a-z0-9-]+\/)*$/, 'must look like /page-name/');
const contact = z.object({
  name: optional,
  email: optional.refine((v) => v === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'is not a valid email address'),
});
const image = z
  .string()
  .refine((name) => `/content/images/${name}` in images, 'does not match any file in content/images/')
  .transform((name) => images[`/content/images/${name}`].default);
const optionalImage = z.union([z.literal('').transform(() => undefined), image]);

const date = z
  .string({ error: 'must be a date like 2027-01-31' })
  .refine((value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
  }, 'must be a real date written as YEAR-MONTH-DAY, like 2027-01-31');

/* ---------- Loader ---------- */

function load<T extends z.ZodType>(name: string, schema: T): z.output<T> {
  let data: unknown;
  try {
    data = parse(files[`/content/${name}`]);
  } catch (error) {
    throw new Error(`\n\nContent problem in content/${name}\n${(error as Error).message}\n`);
  }
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  const problems = result.error.issues.map((issue) => {
    const where = issue.path
      .map((part) => (typeof part === 'number' ? `entry ${part + 1}` : String(part)))
      .join(' > ');
    return `  - ${where}: ${issue.message}`;
  });
  throw new Error(`\n\nContent problem in content/${name}\n${problems.join('\n')}\n`);
}

/* ---------- Content files ---------- */

export const site = load('site.yaml', z.object({
  name: required,
  tagline: required,
  description: required,
  headerLogo: optionalImage,
  headerLogoAlt: optional,
  bannerImage: image,
  casebook: z.object({ title: required, producedBy: optional, buttonLabel: required, link: optionalLink }),
  hireWarrington: z.object({ buttonLabel: required, link: optionalLink }),
  navigation: z.array(z.object({ label: required, path })),
}));

export const home = load('home.yaml', z.object({
  bannerTitle: required,
  heading: required,
  intro: required,
  heroImage: image,
  heroImageAlt: required,
  cardsHeading: required,
  cards: z.array(z.object({ title: required, description: required, path })),
}));

export const consulting101 = load('consulting-101.yaml', z.object({
  title: required,
  summary: required,
  whatIsConsulting: z.object({ heading: required, paragraphs: z.array(required) }),
  firmTypes: z.object({
    heading: required,
    intro: required,
    items: z.array(z.object({ name: required, description: required, examples: z.array(required) })),
  }),
}));

export const faqs = load('faqs.yaml', z.object({
  heading: required,
  items: z.array(z.object({ question: required, answer: required })),
  closing: required,
}));

export const consultingAtUf = load('consulting-at-uf.yaml', z.object({
  title: required,
  introHeading: required,
  summary: required,
}));

export const organizations = load('organizations.yaml', z.object({
  heading: required,
  items: z.array(z.object({
    name: required,
    logo: optionalImage,
    logoBackground: z.string().regex(/^#[0-9a-f]{6}$/i, 'must be a color like "#ffffff"').default('#ffffff'),
    description: optional,
    applicationFormat: optional,
    applicationTimeline: optional,
    contact,
    website: optionalLink,
    instagram: optionalLink,
  })),
}));

export const opportunities = load('opportunities.yaml', z.object({
  heading: required,
  items: z.array(z.object({
    name: required,
    description: optional,
    application: optional,
    contact,
    website: optionalLink,
  })),
}));

export const events = load('events.yaml', z.object({
  heading: required,
  emptyMessage: required,
  types: z.array(required),
  items: z.array(z.object({
    date,
    title: required,
    type: required,
    description: required,
    registrationLink: optionalLink,
  })).nullish().transform((items) => (items ?? []).sort((a, b) => a.date.localeCompare(b.date))),
}).superRefine((value, ctx) => {
  value.items.forEach((event, index) => {
    if (!value.types.includes(event.type)) {
      ctx.addIssue({
        code: 'custom',
        path: [event.title || index, 'type'],
        message: `"${event.type}" is not one of the types listed in this file`,
      });
    }
  });
}));

export const prepare = load('prepare.yaml', z.object({
  title: required,
  summary: required,
  intro: z.object({ heading: required, paragraphs: z.array(required) }),
  selfStudy: z.object({ heading: required, intro: required }),
  resourceSections: z.array(z.object({
    heading: required,
    intro: optional,
    items: z.array(z.object({ name: required, description: optional, link: optionalLink })),
  })),
}));

const choices = z.array(required).min(1);
export const portal = load('portal.yaml', z.object({
  title: required,
  summary: required,
  signIn: z.object({ heading: required, text: required, buttonLabel: required, unavailableMessage: required }),
}));

/** Sample data for the unpublished portal prototype in src/portal/. */
export const portalPrototype = load('portal-prototype.yaml', z.object({
  notice: z.object({ heading: required, text: required }),
  options: z.object({ experience: choices, timeline: choices, availability: choices, format: choices }),
  fictionalProfiles: z.array(z.object({
    name: required,
    graduationYear: z.number(),
    major: required,
    experience: required,
    timeline: required,
    availability: choices,
    format: choices,
  })),
}));
