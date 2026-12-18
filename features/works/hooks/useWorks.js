"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchWorks, getCachedWorks } from "../services/worksService";

const MIN_REEL_LOADING_MS = 800;

export function useWorks() {
  const [state, setState] = useState(() => {
    const cached = getCachedWorks();
    if (cached) {
      return {
        status: "success",
        works: cached,
        error: null,
        fromCache: true,
      };
    }

    return {
      status: "loading",
      works: [],
      error: null,
      fromCache: false,
    };
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const forceRefresh = attempt > 0;
    const cached = !forceRefresh ? getCachedWorks() : null;

    // Skip network fetch & loading animation completely when warm cache is available
    if (cached) {
      setState({
        status: "success",
        works: cached,
        error: null,
        fromCache: true,
      });
      return;
    }

    const controller = new AbortController();
    const startedAt = performance.now();
    let delayTimerId = null;

    setState((prev) => ({
      status: "loading",
      works: prev.works,
      error: null,
      fromCache: false,
    }));

    fetchWorks({ signal: controller.signal, forceRefresh })
      .then((works) => {
        if (controller.signal.aborted) return;

        const elapsed = performance.now() - startedAt;
        const remaining = Math.max(0, MIN_REEL_LOADING_MS - elapsed);

        const applySuccess = () => {
          if (!controller.signal.aborted) {
            setState({
              status: "success",
              works,
              error: null,
              fromCache: false,
            });
          }
        };

        if (remaining > 0) {
          delayTimerId = window.setTimeout(applySuccess, remaining);
        } else {
          applySuccess();
        }
      })
      .catch((error) => {
        if (controller.signal.aborted || error?.name === "AbortError") {
          return;
        }

        setState({
          status: "error",
          works: [],
          error,
          fromCache: false,
        });
      });

    return () => {
      controller.abort();
      if (delayTimerId !== null) {
        window.clearTimeout(delayTimerId);
      }
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setAttempt((current) => current + 1);
  }, []);

  return {
    status: state.status,
    works: state.works,
    error: state.error,
    fromCache: state.fromCache,
    retry,
  };
}
