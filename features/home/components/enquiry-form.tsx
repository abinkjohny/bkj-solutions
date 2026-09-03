"use client";

import { useId, useState } from "react";
import { Check, AlertCircle } from "lucide-react";
import { PROJECT_TYPES } from "@/lib/utils/enquiry/project-types";
import { cn } from "@/lib/utils/common/cn";

type Field = "name" | "phone" | "email" | "projectType" | "areaSqm" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field | "form", string>>;

const EMPTY: Values = {
  name: "",
  phone: "",
  email: "",
  projectType: "",
  areaSqm: "",
  message: "",
};

/** The same rules the route handler applies, in plain language. */
function validate(field: Field, values: Values): string | undefined {
  const value = values[field].trim();
  switch (field) {
    case "name":
      return value.length < 2 ? "Tell us who we are speaking to." : undefined;
    case "phone": {
      const digits = value.replace(/[^\d]/g, "");
      return /^(91)?\d{10}$/.test(digits)
        ? undefined
        : "Enter a phone number we can reach you on.";
    }
    case "email":
      if (!value) return undefined;
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
        ? undefined
        : "That email address is missing something.";
    case "projectType":
      return value ? undefined : "Pick the closest match — we can correct it on the call.";
    case "areaSqm": {
      if (!value) return undefined;
      const n = Number(value);
      return Number.isFinite(n) && n > 0 && n <= 20000
        ? undefined
        : "Give the area in square metres, as a number.";
    }
    case "message":
      return value.length > 4000
        ? "That is longer than we can accept. Please shorten it."
        : undefined;
  }
}

const REQUIRED: Field[] = ["name", "phone", "projectType"];

export function EnquiryForm() {
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [reference, setReference] = useState("");

  const set = (field: Field) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    // Clear an error as soon as the field becomes valid; do not nag mid-typing.
    if (errors[field]) {
      const next = validate(field, { ...values, [field]: value });
      if (!next) setErrors((e) => ({ ...e, [field]: undefined }));
    }
  };

  const blur = (field: Field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validate(field, values) }));
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const found: Errors = {};
    for (const field of Object.keys(EMPTY) as Field[]) {
      const message = validate(field, values);
      if (message) found[field] = message;
    }
    setTouched(
      Object.fromEntries((Object.keys(EMPTY) as Field[]).map((f) => [f, true])),
    );
    if (Object.keys(found).length) {
      setErrors(found);
      const first = (Object.keys(EMPTY) as Field[]).find((f) => found[f]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    setState("sending");
    setErrors({});
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrors(
          data.errors ?? { form: "That did not send. Please try once more." },
        );
        setState("idle");
        return;
      }
      setReference(data.reference);
      setState("sent");
    } catch {
      setErrors({
        form: "That did not send — check your connection, or call us instead.",
      });
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div
        className="border border-brass/40 p-8"
        role="status"
        aria-live="polite"
      >
        <p className="type-mono-xs flex items-center gap-2 text-brass-ink">
          <Check size={14} strokeWidth={1.5} aria-hidden="true" />
          Enquiry sent
        </p>
        <p className="type-display mt-5 text-d4 text-on-ink">
          We will call you on {values.phone} within one working day.
        </p>
        <p className="mt-4 max-w-[46ch] text-on-ink-muted">
          That call is to book the site visit. The visit and the measured
          drawing cost you nothing, and you will not get an estimate from us
          until we have done both.
        </p>
        <p className="type-mono-xs mt-6 text-on-ink-muted">
          Your reference · {reference}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid grid-cols-1 gap-x-(--gutter) gap-y-8 sm:grid-cols-2">
        <TextField
          uid={uid}
          field="name"
          label="Your name"
          value={values.name}
          error={touched.name ? errors.name : undefined}
          onChange={set("name")}
          onBlur={blur("name")}
          autoComplete="name"
          required
        />
        <TextField
          uid={uid}
          field="phone"
          label="Phone"
          hint="We call before we email."
          type="tel"
          value={values.phone}
          error={touched.phone ? errors.phone : undefined}
          onChange={set("phone")}
          onBlur={blur("phone")}
          autoComplete="tel"
          required
        />
        <TextField
          uid={uid}
          field="email"
          label="Email"
          hint="Optional."
          type="email"
          value={values.email}
          error={touched.email ? errors.email : undefined}
          onChange={set("email")}
          onBlur={blur("email")}
          autoComplete="email"
        />
        <SelectField
          uid={uid}
          field="projectType"
          label="Project type"
          value={values.projectType}
          error={touched.projectType ? errors.projectType : undefined}
          onChange={set("projectType")}
          onBlur={blur("projectType")}
          required
        />
        <TextField
          uid={uid}
          field="areaSqm"
          label="Approximate area"
          hint="In square metres. A rough number is fine."
          inputMode="numeric"
          value={values.areaSqm}
          error={touched.areaSqm ? errors.areaSqm : undefined}
          onChange={set("areaSqm")}
          onBlur={blur("areaSqm")}
        />
        <div className="sm:col-span-2">
          <TextField
            uid={uid}
            field="message"
            label="What are you planning?"
            hint="Rooms, timing, anything already decided."
            multiline
            value={values.message}
            error={touched.message ? errors.message : undefined}
            onChange={set("message")}
            onBlur={blur("message")}
          />
        </div>
      </div>

      {errors.form ? (
        <p
          role="alert"
          className="type-mono-xs mt-8 flex items-center gap-2 text-brass-ink"
        >
          <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" />
          {errors.form}
        </p>
      ) : null}

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={state === "sending"}
          className="control-radius type-mono border border-brass px-7 py-4 text-brass-ink transition-colors duration-(--dur-interact) hover:bg-brass hover:text-ink disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="type-mono-xs text-on-ink-muted">
          {REQUIRED.length} fields needed · no newsletter
        </p>
      </div>
    </form>
  );
}

const CONTROL =
  "w-full border-0 border-b border-hairline-ink bg-transparent px-0 py-3 text-on-ink placeholder:text-on-ink-muted/60 focus:border-brass focus:outline-none";

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="type-mono-xs block text-on-ink-muted">
      {children}
      {required ? <span className="text-brass-ink"> · required</span> : null}
    </label>
  );
}

function Messages({
  hintId,
  hint,
  errorId,
  error,
}: {
  hintId: string;
  hint?: string;
  errorId: string;
  error?: string;
}) {
  return (
    <>
      {hint && !error ? (
        <p id={hintId} className="type-mono-xs mt-2 text-on-ink-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="type-mono-xs mt-2 flex items-center gap-2 text-brass-ink"
        >
          <AlertCircle size={13} strokeWidth={1.5} aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </>
  );
}

function TextField({
  uid,
  field,
  label,
  hint,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  multiline = false,
  required = false,
  ...rest
}: {
  uid: string;
  field: Field;
  label: string;
  hint?: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  type?: string;
  multiline?: boolean;
  required?: boolean;
  autoComplete?: string;
  inputMode?: "numeric";
}) {
  const id = `${uid}-${field}`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {multiline ? (
        <textarea
          id={id}
          name={field}
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(CONTROL, "mt-2 resize-y", error && "border-brass")}
        />
      ) : (
        <input
          id={id}
          name={field}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(CONTROL, "mt-2", error && "border-brass")}
          {...rest}
        />
      )}
      <Messages hintId={hintId} hint={hint} errorId={errorId} error={error} />
    </div>
  );
}

function SelectField({
  uid,
  field,
  label,
  value,
  error,
  onChange,
  onBlur,
  required,
}: {
  uid: string;
  field: Field;
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  required?: boolean;
}) {
  const id = `${uid}-${field}`;
  const errorId = `${id}-error`;

  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <select
        id={id}
        name={field}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          CONTROL,
          "mt-2 appearance-none",
          !value && "text-on-ink-muted",
          error && "border-brass",
        )}
      >
        <option value="">Choose one</option>
        {PROJECT_TYPES.map((t) => (
          <option key={t} value={t} className="bg-ink text-on-ink">
            {t}
          </option>
        ))}
      </select>
      <Messages hintId={`${id}-hint`} errorId={errorId} error={error} />
    </div>
  );
}
