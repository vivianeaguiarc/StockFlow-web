"use client";

import {
  createContext,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
} from "react";
import { createPortal } from "react-dom";

import { cn } from "@/utils/cn";

interface ModalContextValue {
  titleId: string;
  descriptionId: string;
}

const ModalContext = createContext<ModalContextValue | null>(null);

function useModalContext() {
  return useContext(ModalContext);
}

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}

export function Modal({ open, onOpenChange, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[1300] flex items-end justify-center sm:items-center sm:p-4">
      {children}
    </div>,
    document.body,
  );
}

export interface ModalOverlayProps extends HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
}

export function ModalOverlay({ className, onClose, ...props }: ModalOverlayProps) {
  return (
    <div
      className={cn("absolute inset-0 bg-foreground/40 backdrop-blur-[1px]", className)}
      aria-hidden="true"
      onClick={onClose}
      {...props}
    />
  );
}

export interface ModalContentProps extends HTMLAttributes<HTMLDivElement> {
  labelledBy?: string;
  describedBy?: string;
  onClose?: () => void;
  showCloseButton?: boolean;
}

export function ModalContent({
  className,
  children,
  labelledBy,
  describedBy,
  onClose,
  showCloseButton = true,
  ...props
}: ModalContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const generatedTitleId = useId();
  const generatedDescriptionId = useId();

  const resolvedLabelledBy = labelledBy ?? generatedTitleId;
  const resolvedDescribedBy = describedBy ?? generatedDescriptionId;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    contentRef.current?.focus();

    return () => {
      previouslyFocused?.focus();
    };
  }, []);

  const handleKeyDown = useCallback((event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !contentRef.current) return;

    const focusable = contentRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
    );

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, []);

  return (
    <ModalContext.Provider
      value={{ titleId: resolvedLabelledBy, descriptionId: resolvedDescribedBy }}
    >
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={resolvedLabelledBy}
        aria-describedby={resolvedDescribedBy}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={cn(
          "relative z-10 flex max-h-[100dvh] w-full max-w-lg flex-col overflow-y-auto rounded-t-2xl border border-border bg-card p-6 shadow-lg outline-none",
          "sm:max-h-[min(90dvh,48rem)] sm:rounded-xl",
          className,
        )}
        {...props}
      >
        {showCloseButton && onClose ? (
          <button
            type="button"
            onClick={onClose}
            className={cn(
              "absolute right-4 top-4 rounded-md p-2",
              "text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            )}
            aria-label="Fechar modal"
          >
            <span aria-hidden="true">×</span>
          </button>
        ) : null}
        {children}
      </div>
    </ModalContext.Provider>
  );
}

export function ModalHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-4 flex flex-col gap-1.5 pr-8", className)} {...props} />;
}

export function ModalTitle({ className, id, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  const context = useModalContext();

  return (
    <h2
      id={id ?? context?.titleId}
      className={cn("text-lg font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  );
}

export function ModalDescription({
  className,
  id,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  const context = useModalContext();

  return (
    <p
      id={id ?? context?.descriptionId}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export function ModalFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-6 flex shrink-0 flex-col-reverse gap-2 border-t border-border bg-card pt-4 sm:flex-row sm:justify-end sm:border-0 sm:pt-0",
        className,
      )}
      {...props}
    />
  );
}
