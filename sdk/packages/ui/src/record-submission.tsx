import { useEffect, useRef, useState } from "react";

export interface RecordSubmissionOptions<Draft, Result> {
  /** Immutable, controlled draft. The hook never changes or clears it. */
  draft: Draft;
  create: (draft: Draft, context: { signal: AbortSignal }) => Promise<Result>;
  /** Return a human-readable error before sending a request. */
  validate?: (draft: Draft) => string | null | undefined;
  onSuccess?: (result: Result, submittedDraft: Draft) => void | Promise<void>;
  errorMessage?: (error: unknown) => string;
}

export type RecordSubmissionOutcome<Result> =
  | { status: "success"; result: Result; completionError?: unknown }
  | { status: "invalid"; message: string }
  | { status: "error"; error: unknown }
  | { status: "ignored" | "cancelled" };

export interface RecordSubmissionState<Result> {
  status: "idle" | "pending" | "error" | "success";
  pending: boolean;
  error: string | null;
  result: Result | undefined;
  /** Creation succeeded, but the consumer's post-success work failed. Never retry creation for this. */
  completionError: unknown;
}

export interface RecordSubmission<Result> extends RecordSubmissionState<Result> {
  submit: (event?: { preventDefault(): void }) => Promise<RecordSubmissionOutcome<Result>>;
  dismissError: () => void;
  /** Start an explicitly new lifecycle. Aborts the old signal and ignores late responses. */
  reset: () => void;
}

function initialState<Result>(): RecordSubmissionState<Result> {
  return { status: "idle", pending: false, error: null, result: undefined, completionError: undefined };
}

/**
 * Async creation lifecycle for a controlled draft. A synchronous lock prevents duplicate requests
 * before React rerenders. A successful request remains completed until reset, even when onSuccess
 * throws. Abort is cooperative: consumers still own server-side idempotency and cancellation.
 */
export function useRecordSubmission<Draft, Result>(
  options: RecordSubmissionOptions<Draft, Result>,
): RecordSubmission<Result> {
  const latest = useRef(options);
  latest.current = options;
  const mounted = useRef(true);
  const active = useRef<AbortController | null>(null);
  const completed = useRef(false);
  const [state, setState] = useState<RecordSubmissionState<Result>>(initialState);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      active.current?.abort();
      active.current = null;
    };
  }, []);

  function reset() {
    active.current?.abort();
    active.current = null;
    completed.current = false;
    if (mounted.current) setState(initialState());
  }

  function dismissError() {
    if (mounted.current) {
      setState((current) => ({
        ...current,
        error: null,
        status: current.status === "error" ? "idle" : current.status,
      }));
    }
  }

  async function submit(event?: { preventDefault(): void }): Promise<RecordSubmissionOutcome<Result>> {
    event?.preventDefault();
    if (!mounted.current || active.current || completed.current) return { status: "ignored" };
    // Claim the attempt before validation or any user code can submit again.
    const attempt = new AbortController();
    active.current = attempt;
    const current = latest.current;
    const draft = current.draft;
    const isCurrent = () => mounted.current && active.current === attempt;
    const messageFor = (error: unknown) => {
      try {
        return current.errorMessage?.(error) || "Could not create the record. Try again.";
      } catch {
        return "Could not create the record. Try again.";
      }
    };
    let result: Result;
    try {
      const validation = current.validate?.(draft);
      if (!isCurrent()) return { status: "cancelled" };
      if (validation) {
        setState({ ...initialState<Result>(), status: "error", error: validation });
        active.current = null;
        return { status: "invalid", message: validation };
      }
      setState({ ...initialState<Result>(), status: "pending", pending: true });
      result = await current.create(draft, { signal: attempt.signal });
    } catch (error) {
      if (!isCurrent()) return { status: "cancelled" };
      const message = messageFor(error);
      if (!isCurrent()) return { status: "cancelled" };
      active.current = null;
      setState({ ...initialState<Result>(), status: "error", error: message });
      return { status: "error", error };
    }
    if (!isCurrent()) return { status: "cancelled" };

    // Persist success before calling product code. Its failure must not make creation replayable.
    completed.current = true;
    setState({ status: "success", pending: true, error: null, result, completionError: undefined });
    let completionError: unknown;
    try {
      await current.onSuccess?.(result, draft);
    } catch (error) {
      completionError = error;
    } finally {
      if (isCurrent()) {
        active.current = null;
        setState({ status: "success", pending: false, error: null, result, completionError });
      }
    }
    return { status: "success", result, ...(completionError !== undefined ? { completionError } : {}) };
  }

  return { ...state, submit, dismissError, reset };
}
