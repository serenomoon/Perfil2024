import { safeDecodeURIComponent } from "../../../shared/lib/url";

/**
 * Validates the API payload boundary and normalizes `payload.works` into a frozen array.
 */
export function normalizeWorks(payload) {
  if (!payload || typeof payload !== "object") {
    throw new TypeError("Invalid works payload: expected an object.");
  }

  const { works } = payload;

  if (Array.isArray(works)) {
    return Object.freeze([...works]);
  }

  if (works && typeof works === "object") {
    return Object.freeze(Object.values(works));
  }

  throw new TypeError(
    "Invalid works payload: expected 'works' to be an array or object."
  );
}

/**
 * Returns a new frozen array ordered from newest to oldest without mutating input.
 */
export function sortWorksNewestFirst(works) {
  if (!Array.isArray(works)) {
    return Object.freeze([]);
  }

  return Object.freeze([...works].reverse());
}

export function decodeWorkSlug(rawSlug) {
  return safeDecodeURIComponent(rawSlug);
}

export function findWorkBySlug(works, decodedSlug) {
  if (!Array.isArray(works) || !decodedSlug) {
    return null;
  }

  return works.find((work) => work?.titleesp === decodedSlug) ?? null;
}

/**
 * Truncates text to `maxLength` characters and appends "..." only when truncated.
 */
export function truncateDescription(text, maxLength = 100) {
  if (typeof text !== "string" || text.length === 0) {
    return "";
  }

  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength)}...`;
}

export function buildWorkPath(work) {
  return `/${encodeURIComponent(work?.titleesp ?? "")}`;
}

export function getLocalizedWorkTitle(work, lang) {
  if (!work) return "";
  return lang === "en"
    ? work.titleeng || work.titleesp || ""
    : work.titleesp || work.titleeng || "";
}

export function getLocalizedWorkMessage(work, lang) {
  if (!work) return "";
  return lang === "en"
    ? work.messageeng || work.messageesp || ""
    : work.messageesp || work.messageeng || "";
}

const KNOWN_TECH_MATCHERS = Object.freeze([
  { label: "Next.js", pattern: /\bnext\.?\s*js\b/i },
  { label: "React Native", pattern: /\breact\s*native\b/i },
  { label: "React", pattern: /\breact(?:\.?\s*js)?\b(?!\s*native)/i },
  { label: "Angular", pattern: /\bangular\b/i },
  { label: "TypeScript", pattern: /\btypescript\b/i },
  { label: "JavaScript", pattern: /\bjavascript\b|\bjs\b/i },
  { label: "MERN", pattern: /\bmern\b/i },
  { label: "Redux", pattern: /\bredux\b/i },
  { label: "Node.js", pattern: /\bnode\.?\s*js\b/i },
  { label: "NestJS", pattern: /\bnest\.?\s*js\b/i },
  { label: "Express", pattern: /\bexpress(?:\.?\s*js)?\b/i },
  { label: "MongoDB", pattern: /\bmongo\s*db\b|\bmongoose\b/i },
  { label: "MySQL", pattern: /\bmysql\b/i },
  { label: "PostgreSQL", pattern: /\bpostgres(?:ql)?\b/i },
  { label: "Firebase", pattern: /\bfirebase\b/i },
  { label: "Cloudinary", pattern: /\bcloudinary\b/i },
  { label: "Tailwind CSS", pattern: /\btailwind(?:\s*css)?\b/i },
  { label: "Bootstrap", pattern: /\bbootstrap\b/i },
  { label: "CSS", pattern: /\bcss3?\b/i },
  { label: "HTML", pattern: /\bhtml5?\b/i },
  { label: "Python", pattern: /\bpython\b/i },
  { label: "Django", pattern: /\bdjango\b/i },
  { label: "API Riot Games", pattern: /\briot\s*games\b/i },
  { label: "API REST", pattern: /\bapi\s*rest\b|\brest\s*api\b/i },
  { label: "JWT", pattern: /\bjwt\b/i },
  { label: "Vite", pattern: /\bvite\b/i },
]);

/**
 * Pure helper that returns the technologies used in a work item.
 * Prefers explicit API arrays (`technologies` / `tags`) when present and falls back
 * to extracting known technologies mentioned in the project's description.
 */
export function extractWorkTechnologies(work) {
  if (!work || typeof work !== "object") {
    return Object.freeze([]);
  }

  const explicit = work.technologies ?? work.tags;
  if (Array.isArray(explicit) && explicit.length > 0) {
    return Object.freeze(
      explicit
        .map((item) => String(item).trim())
        .filter(Boolean)
    );
  }

  const text = `${work.titleesp ?? ""} ${work.messageesp ?? ""} ${work.titleeng ?? ""} ${work.messageeng ?? ""}`;
  if (!text.trim()) {
    return Object.freeze([]);
  }

  const matched = KNOWN_TECH_MATCHERS.filter(({ pattern }) =>
    pattern.test(text)
  ).map(({ label }) => label);

  return Object.freeze(matched);
}
