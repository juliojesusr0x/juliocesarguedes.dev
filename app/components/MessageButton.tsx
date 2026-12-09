"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Turnstile } from "@/app/components/Turnstile";
import { site } from "@/lib/site";


const ERRORS: Record<string, string> = {
  invalid: "Please check your name, email and message (at least 5 characters).",
  rate: "You've sent a few messages already. Please try again later.",
  links: "Please keep it to two links at most. It helps me tell you apart from spam.",
  fast: "That was quick! Please press Send once more.",
  expired: "This form was open for a long time. Please press Send once more.",
  captcha: "Please complete the check above, then press Send again.",
};
const CHECK_UNAVAILABLE =
  "The spam check couldn't load (an ad blocker can cause this). Please use the email link below.";

const UNAVAILABLE = "The form isn't available right now. Please use one of the links below.";

type Session = { token: string; siteKey: string };

/**
 * A signed "opened at" stamp from the server, sent back with the message (anti-spam),
 * plus the Turnstile site key when the server will demand a check. null: form unavailable.
 */
async function loadSession(): Promise<Session | null> {
  try {
    const response = await fetch("/api/contact", { cache: "no-store" });
    if (!response.ok) return null;
    const data: { token?: string; siteKey?: string } = await response.json();
    return data.token ? { token: data.token, siteKey: data.siteKey ?? "" } : null;
  } catch {
    return null;
  }
}
const FALLBACK_ERROR = "Couldn't send that right now. Please try again, or use one of the links below.";

const fieldClass =
  "w-full rounded-sm border border-line bg-background px-4 py-3 text-base text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

type Status = "idle" | "sending" | "sent";

function MessageDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [token, setToken] = useState("");
  const [siteKey, setSiteKey] = useState("");
  const [unavailable, setUnavailable] = useState(false);

  const [challenge, setChallenge] = useState("");
  const [challengeNonce, setChallengeNonce] = useState(0);
  const [checkBroken, setCheckBroken] = useState(false);

  useEffect(() => {
    void loadSession().then((session) => {
      if (!session) return setUnavailable(true);
      setToken(session.token);
      setSiteKey(session.siteKey);
    });
  }, []);

  // Every token is single use: after any failed attempt, get fresh ones.
  const renewTokens = () => {
    void loadSession().then((session) => setToken(session?.token ?? ""));
    setChallenge("");
    setChallengeNonce((n) => n + 1);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    // Click on the backdrop (the dialog element itself) closes it; Escape is the keyboard way.
    const closeOnBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener("click", closeOnBackdrop);
    return () => dialog.removeEventListener("click", closeOnBackdrop);
  }, []);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, token, turnstile: challenge }),
      });
      const data: { error?: string } = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(ERRORS[data.error ?? ""] ?? FALLBACK_ERROR);
        setStatus("idle");
        renewTokens();
        return;
      }
      setSentTo(String(payload.email));
      setStatus("sent");
    } catch {
      setError(FALLBACK_ERROR);
      setStatus("idle");
      renewTokens();
    }
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[min(92vw,30rem)] rounded-sm border border-line bg-surface p-5 text-left text-foreground shadow-[0_20px_80px_rgba(0,0,0,0.6)] backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:p-7"
    >
      <h2 id={titleId} className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
        Send a message
      </h2>

      {status === "sent" ? (
        <div role="status" className="mt-5 flex flex-col gap-4">
          <p className="text-lg">
            Sent! I&apos;ll reply to <strong className="break-all">{sentTo}</strong>.
          </p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="self-start rounded-sm bg-accent px-6 py-3 font-semibold text-on-accent transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-4 flex flex-col gap-4">
          <p className="text-muted">It goes straight to my inbox.</p>
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Your name
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={80}
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Your email, so I can reply
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={120}
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Message
            <textarea
              name="message"
              required
              minLength={5}
              maxLength={2000}
              rows={5}
              className={`${fieldClass} resize-y font-normal`}
            />
          </label>
          {/* Honeypot: invisible to people, tempting to bots. */}
          <label aria-hidden className="absolute left-[-9999px]">
            Company
            <input name="company" type="text" tabIndex={-1} autoComplete="off" />
          </label>

          {siteKey ? (
            <Turnstile
              siteKey={siteKey}
              nonce={challengeNonce}
              onToken={setChallenge}
              onUnavailable={() => setCheckBroken(true)}
            />
          ) : null}
          {unavailable ? (
            <p role="alert" className="rounded-sm border border-accent/60 px-4 py-3 text-sm">
              {UNAVAILABLE}
            </p>
          ) : null}
          {checkBroken ? (
            <p role="alert" className="rounded-sm border border-accent/60 px-4 py-3 text-sm">
              {CHECK_UNAVAILABLE}
            </p>
          ) : null}

          {error ? (
            <p role="alert" className="rounded-sm border border-accent/60 px-4 py-3 text-sm">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-sm border border-line px-6 py-3 font-semibold transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={status === "sending" || !token || (siteKey !== "" && !challenge)}
              className="rounded-sm bg-accent px-6 py-3 font-semibold text-on-accent transition-colors hover:bg-white disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {status === "sending" ? "Sending…" : "Send"}
            </button>
          </div>

          <p className="text-sm text-muted">
            Or reach me directly:{" "}
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-accent underline-offset-4 hover:text-accent"
            >
              LinkedIn
            </a>
            {" · "}
            <a
              href={`mailto:${site.email}`}
              className="text-foreground underline decoration-accent underline-offset-4 hover:text-accent"
            >
              {site.email}
            </a>
          </p>
        </form>
      )}
    </dialog>,
    document.body,
  );
}

/** Button (styled by the caller) that opens the message form. */
export function MessageButton({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={className}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>
      {open ? <MessageDialog onClose={() => setOpen(false)} /> : null}
    </>
  );
}
