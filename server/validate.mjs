// Server-side validation. The browser already validates these forms, but the
// API is public so every rule is enforced again here.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[0-9+()\-\s]{7,20}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// field: [required, maxLength, kind]
const SCHEMAS = {
  contact: {
    name: [true, 120, "text"],
    email: [true, 200, "email"],
    phone: [true, 20, "phone"],
    company: [true, 160, "text"],
    website: [false, 300, "url"],
    servicesNeeded: [true, 160, "text"],
    budget: [false, 80, "text"],
    message: [true, 5000, "text"],
  },
  audit: {
    fullName: [true, 120, "text"],
    businessName: [true, 160, "text"],
    email: [true, 200, "email"],
    whatsapp: [true, 20, "phone"],
    websiteUrl: [false, 300, "url"],
    businessType: [true, 120, "text"],
    monthlyBudget: [true, 80, "text"],
    biggestChallenge: [true, 5000, "text"],
  },
  booking: {
    service: [true, 160, "text"],
    date: [true, 10, "date"],
    time: [true, 20, "text"],
    name: [true, 120, "text"],
    email: [true, 200, "email"],
    phone: [true, 20, "phone"],
    notes: [false, 5000, "text"],
  },
};

export const SUBMISSION_TYPES = Object.keys(SCHEMAS);

function checkKind(kind, value) {
  switch (kind) {
    case "email":
      return EMAIL.test(value) || "must be a valid email address";
    case "phone":
      return PHONE.test(value) || "must be a valid phone number";
    case "date":
      if (!ISO_DATE.test(value)) return "must be a valid date";
      return Number.isNaN(Date.parse(value)) ? "must be a valid date" : true;
    case "url":
      try {
        new URL(value.startsWith("http") ? value : `https://${value}`);
        return true;
      } catch {
        return "must be a valid URL";
      }
    default:
      return true;
  }
}

/**
 * @returns {{ok: true, value: object} | {ok: false, errors: Record<string,string>}}
 */
export function validateSubmission(type, body) {
  const schema = SCHEMAS[type];
  if (!schema) return { ok: false, errors: { type: "unknown submission type" } };

  // A hidden field real users never fill in; bots usually do.
  if (typeof body._hp === "string" && body._hp.trim()) {
    return { ok: false, errors: { _hp: "rejected" }, spam: true };
  }

  const errors = {};
  const value = {};

  for (const [field, [required, maxLength, kind]] of Object.entries(schema)) {
    const raw = body[field];

    if (raw === undefined || raw === null || raw === "") {
      if (required) errors[field] = "is required";
      else value[field] = "";
      continue;
    }

    if (typeof raw !== "string") {
      errors[field] = "must be text";
      continue;
    }

    const trimmed = raw.trim();
    if (required && !trimmed) {
      errors[field] = "is required";
      continue;
    }
    if (trimmed.length > maxLength) {
      errors[field] = `must be ${maxLength} characters or fewer`;
      continue;
    }

    const kindResult = checkKind(kind, trimmed);
    if (kindResult !== true) {
      errors[field] = kindResult;
      continue;
    }

    value[field] = trimmed;
  }

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value };
}

/** Pulls the columns we index on out of a type-specific payload. */
export function extractLead(type, value) {
  if (type === "audit") {
    return {
      name: value.fullName,
      email: value.email,
      phone: value.whatsapp,
      company: value.businessName,
    };
  }
  return {
    name: value.name,
    email: value.email,
    phone: value.phone ?? "",
    company: value.company ?? "",
  };
}
