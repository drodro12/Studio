const CONTACT_EMAIL = "daniildrozdov443@gmail.com";
const MAX_BODY_BYTES = 12_000;

const SERVICE_OPTIONS = {
  "new-website": { es: "Sitio web nuevo", en: "New website" },
  redesign: { es: "Rediseño web", en: "Website redesign" },
  "landing-page": { es: "Landing page", en: "Landing page" },
  "restaurant-hotel": { es: "Web para restaurante u hotel", en: "Restaurant / hotel website" },
  "business-presentation": { es: "Web de presentación", en: "Business presentation website" },
  other: { es: "Otro / Aún no lo sé", en: "Other / Not sure yet" },
};

const BUDGET_OPTIONS = {
  "under-100": { es: "Menos de 100 €", en: "Under €100" },
  "100-200": { es: "100–200 €", en: "€100–200" },
  "200-500": { es: "200–500 €", en: "€200–500" },
  "500-plus": { es: "500 € o más", en: "€500+" },
  unsure: { es: "Aún no lo sé", en: "Not sure yet" },
};

const TIMELINE_OPTIONS = {
  asap: { es: "Lo antes posible", en: "As soon as possible" },
  "within-month": { es: "Dentro de un mes", en: "Within one month" },
  "2-3-months": { es: "Dentro de 2–3 meses", en: "Within 2–3 months" },
  flexible: { es: "Flexible", en: "Flexible" },
};

const LANGUAGE_OPTIONS = {
  spanish: { es: "Español", en: "Spanish" },
  english: { es: "Inglés", en: "English" },
  both: { es: "Español e inglés", en: "Spanish and English" },
  other: { es: "Otro", en: "Other" },
};

const FEATURE_OPTIONS = {
  "contact-form": { es: "Formulario de contacto", en: "Contact form" },
  booking: { es: "Reservas o citas", en: "Booking / appointment requests" },
  gallery: { es: "Galería de imágenes", en: "Image gallery" },
  "services-products": { es: "Presentación de servicios o productos", en: "Services or product presentation" },
  "other-unsure": { es: "Otro / Aún no lo sé", en: "Other / Not sure yet" },
};

const FIELD_LABELS = {
  es: {
    name: "Nombre",
    email: "Email",
    service: "Tipo de servicio",
    businessName: "Nombre del negocio",
    industry: "Tipo de negocio o sector",
    budget: "Presupuesto aproximado",
    timeline: "Plazo deseado",
    language: "Idioma del sitio",
    features: "Funcionalidades",
    message: "Descripción del proyecto",
    subject: "Nueva consulta sobre un proyecto web",
  },
  en: {
    name: "Name",
    email: "Email",
    service: "Type of service",
    businessName: "Business name",
    industry: "Business type / industry",
    budget: "Approximate budget",
    timeline: "Desired timeline",
    language: "Website language",
    features: "Additional functionality",
    message: "Project description",
    subject: "New website project enquiry",
  },
};

const FIELD_LIMITS = {
  name: 120,
  email: 254,
  businessName: 120,
  industry: 120,
  message: 3_000,
};

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

function jsonResponse(body, status = 200, additionalHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...JSON_HEADERS, ...additionalHeaders },
  });
}

function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function isEmail(value) {
  return value.length <= FIELD_LIMITS.email
    && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value);
}

async function readBoundedJson(request) {
  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > MAX_BODY_BYTES) return { error: "too_large" };
  if (!request.body) return { error: "invalid_json" };

  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      return { error: "too_large" };
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const value = JSON.parse(new TextDecoder().decode(bytes));
    return value && typeof value === "object" && !Array.isArray(value)
      ? { value }
      : { error: "invalid_json" };
  } catch {
    return { error: "invalid_json" };
  }
}

function validOptionalOption(value, options) {
  return value === "" || Object.hasOwn(options, value);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function formatEmail(data, language) {
  const locale = language === "es" ? "es" : "en";
  const labels = FIELD_LABELS[locale];
  const lineBreaks = value => escapeHtml(value).replace(/\r?\n/g, "<br>");
  const selected = (options, key) => key ? options[key][locale] : "";
  const featureNames = data.features.map(key => FEATURE_OPTIONS[key][locale]).join(", ");
  const fields = [
    [labels.name, data.name],
    [labels.email, data.email],
    [labels.service, selected(SERVICE_OPTIONS, data.service)],
    [labels.businessName, data.businessName],
    [labels.industry, data.industry],
    [labels.budget, selected(BUDGET_OPTIONS, data.budget)],
    [labels.timeline, selected(TIMELINE_OPTIONS, data.timeline)],
    [labels.language, selected(LANGUAGE_OPTIONS, data.language)],
    [labels.features, featureNames],
    [labels.message, data.message],
  ].filter(([, value]) => value);

  const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  const html = `<table role="presentation" cellpadding="8" cellspacing="0" style="border-collapse:collapse">${fields.map(([label, value]) => `<tr><th align="left" valign="top">${escapeHtml(label)}</th><td>${lineBreaks(value)}</td></tr>`).join("")}</table>`;

  return { subject: labels.subject, text, html };
}

function hasAllowedValues(values, options) {
  return Array.isArray(values)
    && values.length <= Object.keys(options).length
    && new Set(values).size === values.length
    && values.every(value => typeof value === "string" && Object.hasOwn(options, value));
}

async function rateLimitKey(ip) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`studio-contact:${ip}`),
  );
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function handleContact(request, env) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "method_not_allowed" }, 405, { Allow: "POST" });
  }

  const url = new URL(request.url);
  if (request.headers.get("Origin") !== url.origin) {
    return jsonResponse({ error: "origin_not_allowed" }, 403);
  }

  const contentType = request.headers.get("Content-Type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    return jsonResponse({ error: "unsupported_media_type" }, 415);
  }

  const body = await readBoundedJson(request);
  if (body.error === "too_large") return jsonResponse({ error: "request_too_large" }, 413);
  if (body.error) return jsonResponse({ error: "invalid_submission" }, 400);

  const input = body.value;
  if (typeof input.website === "string" && input.website.trim()) {
    // Honeypot: silently accept bot submissions without sending an email.
    return jsonResponse({ ok: true });
  }

  const ip = request.headers.get("CF-Connecting-IP");
  if (!ip || !env.CONTACT_LIMITER) {
    return jsonResponse({ error: "service_not_configured" }, 503);
  }

  try {
    const { success } = await env.CONTACT_LIMITER.limit({ key: await rateLimitKey(ip) });
    if (!success) return jsonResponse({ error: "rate_limited" }, 429);
  } catch {
    return jsonResponse({ error: "service_not_configured" }, 503);
  }

  const data = {
    name: cleanText(input.name, FIELD_LIMITS.name),
    email: cleanText(input.email, FIELD_LIMITS.email),
    service: cleanText(input.service, 40),
    businessName: cleanText(input.business, FIELD_LIMITS.businessName),
    industry: cleanText(input.industry, FIELD_LIMITS.industry),
    budget: cleanText(input.budget, 40),
    timeline: cleanText(input.timeline, 40),
    language: cleanText(input.language, 20),
    uiLanguage: input.uiLanguage === "en" ? "en" : "es",
    features: input.features === undefined ? [] : input.features,
    message: cleanText(input.message, FIELD_LIMITS.message),
  };

  const invalidFields = [];
  if (!data.name) invalidFields.push("name");
  if (!isEmail(data.email)) invalidFields.push("email");
  if (!Object.hasOwn(SERVICE_OPTIONS, data.service)) invalidFields.push("service");
  if (!validOptionalOption(data.budget, BUDGET_OPTIONS)) invalidFields.push("budget");
  if (!validOptionalOption(data.timeline, TIMELINE_OPTIONS)) invalidFields.push("timeline");
  if (!validOptionalOption(data.language, LANGUAGE_OPTIONS)) invalidFields.push("language");
  if (!hasAllowedValues(data.features, FEATURE_OPTIONS)) invalidFields.push("features");
  if (invalidFields.length) {
    return jsonResponse({ error: "invalid_submission", fields: invalidFields }, 400);
  }

  const sender = typeof env.FORM_FROM === "string" ? env.FORM_FROM.trim() : "";
  if (!sender || !isEmail(sender) || !env.EMAIL) {
    return jsonResponse({ error: "email_not_configured" }, 503);
  }

  const language = data.uiLanguage;
  const message = formatEmail(data, language);
  try {
    await env.EMAIL.send({
      to: CONTACT_EMAIL,
      from: { email: sender, name: "Studio. Website" },
      replyTo: { email: data.email, name: data.name },
      subject: message.subject,
      text: message.text,
      html: message.html,
    });
  } catch {
    console.error(JSON.stringify({ message: "contact email send failed" }));
    return jsonResponse({ error: "email_send_failed" }, 502);
  }

  return jsonResponse({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") return handleContact(request, env);
    if (url.pathname.startsWith("/api/")) return jsonResponse({ error: "not_found" }, 404);
    return env.ASSETS.fetch(request);
  },
};
