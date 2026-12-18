"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchWorkBySlug } from "../services/worksService";

export function useWorkBySlug(rawSlug) {
  const [state, setState] = useState({
    status: "loading",
    work: null,
    error: null,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!rawSlug) {
      setState({
        status: "not-found",
        work: null,
        error: null,
      });
      return;
    }

    const controller = new AbortController();
    const forceRefresh = attempt > 0;

    setState({
      status: "loading",
      work: null,
      error: null,
    });

    fetchWorkBySlug(rawSlug, { signal: controller.signal, forceRefresh })
      .then((work) => {
        if (controller.signal.aborted) {
          return;
        }

        if (!work) {
          setState({
            status: "not-found",
            work: null,
            error: null,
          });
          return;
        }

        setState({
          status: "success",
          work,
          error: null,
        });
      })
      .catch((error) => {
        if (controller.signal.aborted || error?.name === "AbortError") {
          return;
        }

        setState({
          status: "error",
          work: null,
          error,
        });
      });

    return () => {
      controller.abort();
    };
  }, [rawSlug, attempt]);

  const retry = useCallback(() => {
    setAttempt((current) => current + 1);
  }, []);

  return {
    status: state.status,
    work: state.work,
    error: state.error,
    retry,
  };
}
