import { PortableTextBlock } from "sanity";

export interface Post {
  _id: string;
  title: string;
  slug: { current: string; _type: "slug" };
  excerpt: string;
  coverImage?: {
    asset: { _ref: string; _type: "reference" };
    alt?: string;
    _type: "image";
  };
  publishedAt: string;
  tags?: string[];
  content: PortableTextBlock[];
}

export const mockPosts: Post[] = [
  {
    _id: "1",
    title: "Designing Conversion-Focused Landing Pages for Fintech",
    slug: { _type: "slug", current: "conversion-landing-page-fintech" },
    excerpt:
      "What I learned designing landing pages for fintech and prop-trading brands: trust signals, clarity, and one clear action per screen.",
    publishedAt: "2025-11-10T08:00:00.000Z",
    tags: ["UI Design", "Landing Page", "Fintech"],
    content: [
      {
        _type: "block",
        _key: "intro",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "a",
            text: "Fintech landing pages live or die on trust. Users arrive with skepticism, so every element must reduce friction and reinforce credibility.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "h2-1",
        style: "h2",
        children: [
          { _type: "span", _key: "b", text: "Start with the value proposition", marks: [] },
        ],
      },
      {
        _type: "block",
        _key: "p2",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "c",
            text: "Above the fold should answer three questions in three seconds: what is it, why should I care, and what do I do next? Avoid clever headlines; clarity wins.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "h2-2",
        style: "h2",
        children: [
          { _type: "span", _key: "d", text: "Trust signals above aesthetics", marks: [] },
        ],
      },
      {
        _type: "block",
        _key: "p3",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "e",
            text: "Regulatory badges, user counts, testimonials, and transparent risk disclaimers outperform decorative illustrations. Use them early and consistently.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "h2-3",
        style: "h2",
        children: [
          { _type: "span", _key: "f", text: "One CTA per section", marks: [] },
        ],
      },
      {
        _type: "block",
        _key: "p4",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "g",
            text: "Every scroll section should end with a decision. Repeat the primary action but vary the surrounding context so the page never feels repetitive.",
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _id: "2",
    title: "Building Scalable Design Systems in Small Teams",
    slug: { _type: "slug", current: "scalable-design-systems-small-teams" },
    excerpt:
      "You don't need a dedicated design-ops team to build a system that scales. Here's a pragmatic approach I use on agency and freelance projects.",
    publishedAt: "2025-09-22T08:00:00.000Z",
    tags: ["Design System", "Workflow", "Freelance"],
    content: [
      {
        _type: "block",
        _key: "intro",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "a",
            text: "A design system is not a Figma file. It is a shared contract between design and engineering that reduces decision fatigue.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "h2-1",
        style: "h2",
        children: [
          { _type: "span", _key: "b", text: "Tokens first, components second", marks: [] },
        ],
      },
      {
        _type: "block",
        _key: "p2",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "c",
            text: "Define colors, typography, spacing, and radii before building buttons. Tokens make global changes trivial and keep the UI coherent as it grows.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "h2-2",
        style: "h2",
        children: [
          { _type: "span", _key: "d", text: "Document decisions, not just specs", marks: [] },
        ],
      },
      {
        _type: "block",
        _key: "p3",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "e",
            text: "Write why a component exists and when to use it. Without context, developers recreate variations and designers drift from the system.",
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _id: "3",
    title: "From Brief to Dashboard: Translating Complexity into UI",
    slug: { _type: "slug", current: "brief-to-dashboard-ui" },
    excerpt:
      "A practical workflow for turning dense business requirements into clean, usable dashboard interfaces without losing stakeholder intent.",
    publishedAt: "2025-07-15T08:00:00.000Z",
    tags: ["Dashboard", "UX Process", "Enterprise"],
    content: [
      {
        _type: "block",
        _key: "intro",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "a",
            text: "Dashboards fail when every metric gets equal priority. The job of the designer is to decide what deserves attention and what hides until needed.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "h2-1",
        style: "h2",
        children: [
          { _type: "span", _key: "b", text: "Map jobs, not screens", marks: [] },
        ],
      },
      {
        _type: "block",
        _key: "p2",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "c",
            text: "List the decisions users need to make. Group data around those decisions. A screen that answers one job well beats a screen that shows everything.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "h2-2",
        style: "h2",
        children: [
          { _type: "span", _key: "d", text: "Progressive disclosure", marks: [] },
        ],
      },
      {
        _type: "block",
        _key: "p3",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "e",
            text: "Show summaries by default, details on demand. Filters, drill-downs, and expandable rows keep the default view scannable while preserving depth.",
            marks: [],
          },
        ],
      },
    ],
  },
];
