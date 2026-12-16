import { submissionGuard } from './interactions.js';
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Banner, Button, Dialog } from "./index.js";

export interface ConfirmActionProps {
  open: boolean;
  onClose: () => void;
  /** Keep domain requests here; close the controlled dialog only after success. */
  onConfirm: () => Promise<unknown>;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  closeLabel: string;
  /** Localized fallback if onConfirm rejects before the caller supplies an error. */
  failureMessage: ReactNode;
  pending?: boolean;
  disabled?: boolean;
  error?: ReactNode;
}

/** Confirm a less frequent destructive action without owning permissions or API calls. */
export function ConfirmAction({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel,
  closeLabel,
  failureMessage,
  pending = false,
  disabled = false,
  error,
}: ConfirmActionProps) {
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);
  const requestGuard = useRef(submissionGuard()).current,
    mounted = useRef(true),
    generation = useRef(0),
    cancelButton = useRef<HTMLButtonElement>(null);
  const busy = pending || submitting;
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  useEffect(() => {
    generation.current++;
    setFailed(false);
  }, [open]);
  function close() {
    if (!requestGuard.busy && !pending) onClose();
  }
  async function confirm() {
    if (pending || disabled) return;
    await requestGuard.run(async () => {
      const request = generation.current;
      setSubmitting(true);
      setFailed(false);
      try {
        await onConfirm();
      } catch {
        if (mounted.current && generation.current === request) setFailed(true);
      } finally {
        if (mounted.current) setSubmitting(false);
      }
    });
  }
  const failure = error || (failed ? failureMessage : null);
  return (
    <Dialog
      open={open}
      onClose={close}
      title={title}
      closeLabel={closeLabel}
      closeDisabled={busy}
      initialFocus={cancelButton}
      actions={
        <>
          <Button
            ref={cancelButton}
            variant="secondary"
            autoFocus
            disabled={busy}
            onClick={close}
          >
            {cancelLabel}
          </Button>
          <Button
            variant="danger"
            disabled={disabled || busy}
            loading={busy}
            onClick={() => void confirm()}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div aria-busy={busy || undefined}>
        {description}
        {failure ? <Banner tone="error" title={failure} /> : null}
      </div>
    </Dialog>
  );
}
