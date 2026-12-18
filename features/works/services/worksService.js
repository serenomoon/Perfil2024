import {
  decodeWorkSlug,
  findWorkBySlug,
  normalizeWorks,
  sortWorksNewestFirst,
} from "../lib/workHelpers";
import { WORKS_ERROR_CODES, WorksServiceError } from "./worksError";

const CACHE_TTL_MS = 60_000;

let cachedWorks = null;
let cachedAt = 0;
let inFlightRequest = null;

function createAbortError() {
  if (typeof DOMException !== "undefined") {
    return new DOMException("The operation was aborted.", "AbortError");
  }
  const error = new Error("The operation was aborted.");
  error.name = "AbortError";
  return error;
}

function withAbortSignal(promise, signal) {
  if (!signal) {
    return promise;
  }

  if (signal.aborted) {
    return Promise.reject(createAbortError());
  }

  return new Promise((resolve, reject) => {
    const onAbort = () => reject(createAbortError());
    signal.addEventListener("abort", onAbort, { once: true });

    promise.then(
      (value) => {
        signal.removeEventListener("abort", onAbort);
        resolve(value);
      },
      (error) => {
        signal.removeEventListener("abort", onAbort);
        reject(error);
      }
    );
  });
}

function getApiBaseUrl() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (!apiUrl) {
    throw new WorksServiceError(
      WORKS_ERROR_CODES.MISSING_API_URL,
      "NEXT_PUBLIC_API_URL is not configured."
    );
  }

  return apiUrl.replace(/\/+$/, "");
}

function logServiceError(error) {
  console.error("[worksService] Failed to fetch works", {
    code: error.code,
    status: error.status,
    message: error.message,
    cause: error.cause,
  });
}

async function requestWorksFromApi() {
  const endpoint = `${getApiBaseUrl()}/works`;

  let response;
  try {
    response = await fetch(endpoint, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });
  } catch (cause) {
    throw new WorksServiceError(
      WORKS_ERROR_CODES.NETWORK_ERROR,
      "Network request to works API failed.",
      { context: { endpoint }, cause }
    );
  }

  if (!response.ok) {
    throw new WorksServiceError(
      WORKS_ERROR_CODES.HTTP_ERROR,
      `Works API responded with HTTP ${response.status}.`,
      { status: response.status, context: { endpoint } }
    );
  }

  let payload;
  try {
    payload = await response.json();
  } catch (cause) {
    throw new WorksServiceError(
      WORKS_ERROR_CODES.INVALID_RESPONSE,
      "Works API returned invalid JSON.",
      { status: response.status, context: { endpoint }, cause }
    );
  }

  try {
    const normalized = normalizeWorks(payload);
    return sortWorksNewestFirst(normalized);
  } catch (cause) {
    throw new WorksServiceError(
      WORKS_ERROR_CODES.INVALID_RESPONSE,
      cause.message || "Works API returned an unexpected payload shape.",
      { status: response.status, context: { endpoint }, cause }
    );
  }
}

/**
 * Returns the cached works list synchronously when the in-memory TTL cache is warm, or null.
 */
export function getCachedWorks() {
  if (cachedWorks !== null && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedWorks;
  }
  return null;
}

/**
 * Fetches all works ordered newest-first, using in-flight deduplication and a 60s TTL cache.
 */
export async function fetchWorks({ signal, forceRefresh = false } = {}) {
  if (signal?.aborted) {
    throw createAbortError();
  }

  const isCacheValid =
    !forceRefresh && cachedWorks !== null && Date.now() - cachedAt < CACHE_TTL_MS;

  if (isCacheValid) {
    return cachedWorks;
  }

  if (!inFlightRequest || forceRefresh) {
    const requestPromise = requestWorksFromApi()
      .then((works) => {
        cachedWorks = works;
        cachedAt = Date.now();
        return works;
      })
      .catch((error) => {
        const serviceError =
          error instanceof WorksServiceError
            ? error
            : new WorksServiceError(
                WORKS_ERROR_CODES.NETWORK_ERROR,
                "Unexpected error while fetching works.",
                { cause: error }
              );
        logServiceError(serviceError);
        throw serviceError;
      })
      .finally(() => {
        if (inFlightRequest === requestPromise) {
          inFlightRequest = null;
        }
      });

    inFlightRequest = requestPromise;
  }

  return withAbortSignal(inFlightRequest, signal);
}

/**
 * Resolves a single work item by its URL slug.
 *
 * External API constraint: the backend currently exposes only `GET /works`
 * without a dedicated `/works/:slug` endpoint. Keeping slug resolution behind
 * this function provides a single seam for future server-side predicate pushdown
 * while reusing the cached/deduplicated `fetchWorks` call today.
 */
export async function fetchWorkBySlug(rawSlug, { signal, forceRefresh = false } = {}) {
  const decodedSlug = decodeWorkSlug(rawSlug);
  if (!decodedSlug) {
    return null;
  }

  const works = await fetchWorks({ signal, forceRefresh });
  return findWorkBySlug(works, decodedSlug);
}
