function createValidationError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  error.code = "VALIDATION_ERROR";
  return error;
}

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function normalizeTechnologies(raw) {
  let items;

  if (Array.isArray(raw)) {
    items = raw;
  } else if (typeof raw === "string") {
    items = raw.split(",");
  } else {
    throw createValidationError(
      "Field 'technologies' must be an array of strings or a comma-separated string."
    );
  }

  const unique = [];
  const seen = new Set();

  for (const item of items) {
    if (typeof item !== "string") {
      throw createValidationError("Each technology entry must be a string.");
    }
    const trimmed = item.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      unique.push(trimmed);
    }
  }

  return unique;
}

function parseWorkDate(raw) {
  if (raw instanceof Date) {
    if (Number.isNaN(raw.getTime())) {
      throw createValidationError("Field 'date' is not a valid date.");
    }
    return raw;
  }

  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) {
      throw createValidationError("Field 'date' cannot be empty.");
    }

    const parsed = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
      ? new Date(`${trimmed}T12:00:00.000Z`)
      : new Date(trimmed);

    if (Number.isNaN(parsed.getTime())) {
      throw createValidationError("Field 'date' is not a valid date.");
    }
    return parsed;
  }

  if (typeof raw === "number") {
    const parsed = new Date(raw);
    if (Number.isNaN(parsed.getTime())) {
      throw createValidationError("Field 'date' is not a valid date.");
    }
    return parsed;
  }

  throw createValidationError("Field 'date' must be a valid date string or Date.");
}

function serializeDateValue(value) {
  if (!value) {
    return null;
  }

  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
}

export function serializeWorkDocument(doc) {
  if (!doc || typeof doc !== "object") {
    return null;
  }

  const id =
    doc._id !== undefined && doc._id !== null
      ? String(doc._id)
      : doc.id !== undefined && doc.id !== null
        ? String(doc.id)
        : "";

  const serialized = {
    id,
    titleesp: typeof doc.titleesp === "string" ? doc.titleesp : "",
    titleeng: typeof doc.titleeng === "string" ? doc.titleeng : "",
    messageesp: typeof doc.messageesp === "string" ? doc.messageesp : "",
    messageeng: typeof doc.messageeng === "string" ? doc.messageeng : "",
    uploadimg: typeof doc.uploadimg === "string" ? doc.uploadimg : "",
    gitlink: typeof doc.gitlink === "string" ? doc.gitlink : "",
    date: serializeDateValue(doc.date),
  };

  if (Array.isArray(doc.technologies)) {
    serialized.technologies = doc.technologies
      .map((item) => String(item).trim())
      .filter(Boolean);
  }

  return serialized;
}

export function validateWorkPayload(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw createValidationError("Request body must be a JSON object.");
  }

  const validated = {};

  if (!partial || "titleesp" in body) {
    if (typeof body.titleesp !== "string" || body.titleesp.trim().length === 0) {
      throw createValidationError(
        "Field 'titleesp' is required and must be a non-empty string."
      );
    }
    validated.titleesp = body.titleesp.trim();
  }

  if (!partial || "messageesp" in body) {
    if (
      typeof body.messageesp !== "string" ||
      body.messageesp.trim().length === 0
    ) {
      throw createValidationError(
        "Field 'messageesp' is required and must be a non-empty string."
      );
    }
    validated.messageesp = body.messageesp.trim();
  }

  if ("titleeng" in body) {
    if (body.titleeng !== undefined && typeof body.titleeng !== "string") {
      throw createValidationError("Field 'titleeng' must be a string.");
    }
    validated.titleeng = (body.titleeng ?? "").trim();
  } else if (!partial) {
    validated.titleeng = "";
  }

  if ("messageeng" in body) {
    if (body.messageeng !== undefined && typeof body.messageeng !== "string") {
      throw createValidationError("Field 'messageeng' must be a string.");
    }
    validated.messageeng = (body.messageeng ?? "").trim();
  } else if (!partial) {
    validated.messageeng = "";
  }

  if (!partial || "uploadimg" in body) {
    if (typeof body.uploadimg !== "string") {
      throw createValidationError(
        "Field 'uploadimg' is required and must be a valid HTTP(S) URL."
      );
    }
    const trimmedUrl = body.uploadimg.trim();
    if (!trimmedUrl || !isValidHttpUrl(trimmedUrl)) {
      throw createValidationError(
        "Field 'uploadimg' must be a valid http:// or https:// URL."
      );
    }
    validated.uploadimg = trimmedUrl;
  }

  if ("gitlink" in body) {
    if (body.gitlink !== undefined && typeof body.gitlink !== "string") {
      throw createValidationError("Field 'gitlink' must be a string.");
    }
    const trimmedLink = (body.gitlink ?? "").trim();
    if (trimmedLink && !isValidHttpUrl(trimmedLink)) {
      throw createValidationError(
        "Field 'gitlink' must start with http:// or https://."
      );
    }
    validated.gitlink = trimmedLink;
  } else if (!partial) {
    validated.gitlink = "";
  }

  if ("date" in body && body.date !== undefined && body.date !== null && body.date !== "") {
    validated.date = parseWorkDate(body.date);
  } else if (!partial) {
    validated.date = new Date();
  }

  if ("technologies" in body && body.technologies !== undefined && body.technologies !== null) {
    validated.technologies = normalizeTechnologies(body.technologies);
  } else if (!partial) {
    validated.technologies = [];
  }

  if (partial && Object.keys(validated).length === 0) {
    throw createValidationError("At least one valid field is required to update.");
  }

  return validated;
}
