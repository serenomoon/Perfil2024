/**
 * Safely decodes a URI component without throwing on malformed percent-encoding.
 */
export function safeDecodeURIComponent(value) {
  if (typeof value !== "string") {
    return "";
  }

  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
