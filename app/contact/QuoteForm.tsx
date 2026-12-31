"use client";

import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  type FormEvent,
  type ReactNode,
} from "react";
import { Button } from "@/components/Button";
import { PhoneLink } from "@/components/PhoneLink";
import { coverageLines } from "@/content/coverage";
import type { QuoteField, QuoteState } from "@/lib/quote";
import { requestQuote } from "./actions";

const input =
  "type-body w-full rounded-control border border-line bg-white px-4 text-ink aria-invalid:border-error";

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.25 },
};

/** Reads `?for=auto` from the address and ticks that type of coverage. */
export function QuoteFormFromUrl() {
  const chosen = useSearchParams().get("for");
  return <QuoteForm key={chosen} chosen={chosen} />;
}

export function QuoteForm({ chosen = null }: { chosen?: string | null }) {
  const [state, action, pending] = useActionState<QuoteState, FormData>(
    requestQuote,
    { status: "idle" },
  );
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLParagraphElement>(null);
  const errors = state.status === "invalid" ? state.errors : {};

  useEffect(() => {
    if (state.status === "invalid") {
      formRef.current
        ?.querySelector<HTMLElement>("[aria-invalid=true], [data-invalid] input")
        ?.focus();
    }
  }, [state]);

  // Submitting this way, and not through `action` alone, keeps what the visitor
  // typed when something goes wrong. Without JavaScript `action` still works.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }

  const describe = (field: QuoteField) => ({
    id: field,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state.status === "sent" ? (
        <motion.div
          key="sent"
          {...fade}
          onAnimationStart={() => sentRef.current?.focus()}
        >
          <p
            ref={sentRef}
            tabIndex={-1}
            role="status"
            className="type-h2 outline-none"
          >
            Thanks, we have your request.
          </p>
          <p className="type-lead measure mt-6">
            If it’s urgent, call <PhoneLink className="text-link text-green" />.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          {...fade}
          ref={formRef}
          action={action}
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-10"
        >
          <fieldset data-invalid={errors.coverage ? "" : undefined}>
            <legend className="type-h3">What do you need covered?</legend>
            <p className="mt-2 text-ink-soft">Choose as many as you like.</p>
            <FieldError field="coverage" message={errors.coverage} />
            <div className="mt-4 grid gap-x-10 md:grid-cols-2">
              {coverageLines.map((line) => (
                <label
                  key={line.id}
                  className="flex min-h-13 cursor-pointer items-center gap-4 border-t border-line"
                >
                  <input
                    type="checkbox"
                    name="coverage"
                    value={line.id}
                    defaultChecked={line.id === chosen}
                    aria-describedby={
                      errors.coverage ? "coverage-error" : undefined
                    }
                    className="size-6 shrink-0 accent-green"
                  />
                  {line.name}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <h2 className="type-h3">How can we reach you?</h2>
            <p className="mt-2 text-ink-soft">
              We need your name, and a phone number or an email address.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Field field="name" label="Name" error={errors.name}>
                <input
                  {...describe("name")}
                  required
                  autoComplete="name"
                  className={`${input} h-13`}
                />
              </Field>
              <Field field="zip" label="ZIP code (optional)" error={errors.zip}>
                <input
                  {...describe("zip")}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  className={`${input} h-13`}
                />
              </Field>
              <Field field="phone" label="Phone" error={errors.phone}>
                <input
                  {...describe("phone")}
                  type="tel"
                  autoComplete="tel"
                  className={`${input} h-13`}
                />
              </Field>
              <Field field="email" label="Email" error={errors.email}>
                <input
                  {...describe("email")}
                  type="email"
                  autoComplete="email"
                  className={`${input} h-13`}
                />
              </Field>
            </div>
            <fieldset className="mt-6">
              <legend className="font-bold">Contact me by</legend>
              <div className="flex flex-wrap gap-x-10">
                {[
                  ["either", "Either one"],
                  ["phone", "Phone"],
                  ["email", "Email"],
                ].map(([value, label]) => (
                  <label
                    key={value}
                    className="flex min-h-11 cursor-pointer items-center gap-2"
                  >
                    <input
                      type="radio"
                      name="contactBy"
                      value={value}
                      defaultChecked={value === "either"}
                      className="size-6 shrink-0 accent-green"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <Field
            field="message"
            label="Anything else we should know? (optional)"
            error={errors.message}
            hint="Please don’t include your Social Security number, driver’s license number or date of birth."
          >
            <textarea
              {...describe("message")}
              aria-describedby={
                errors.message ? "message-hint message-error" : "message-hint"
              }
              rows={4}
              className={`${input} py-4`}
            />
          </Field>

          {/* Hidden from people and screen readers. Bots fill it in. */}
          <div aria-hidden="true" className="absolute -left-[999rem]">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div>
            {state.status === "failed" && (
              <p role="alert" className="measure mb-6 font-bold text-error">
                {state.reason === "limit"
                  ? "You’ve sent several requests in a short time. Wait a few minutes, or call "
                  : "Your request wasn’t sent. What you typed is still here, so you can try again, or call "}
                <PhoneLink />.
              </p>
            )}
            <Button type="submit" disabled={pending}>
              {pending ? "Sending your request" : "Send my request"}
            </Button>
            <p className="type-small mt-4 text-ink-soft">
              Sending this form does not start or change any coverage.
            </p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({
  field,
  label,
  hint,
  error,
  children,
}: {
  field: QuoteField;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={field} className="font-bold">
        {label}
      </label>
      {hint && (
        <p id={`${field}-hint`} className="type-small text-ink-soft">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      <FieldError field={field} message={error} />
    </div>
  );
}

function FieldError({
  field,
  message,
}: {
  field: QuoteField;
  message?: string;
}) {
  if (!message) return null;
  return (
    <p id={`${field}-error`} className="type-small mt-2 font-bold text-error">
      {message}
    </p>
  );
}
