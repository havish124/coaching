"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle, PaperPlaneTilt, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FormState = {
  name: string;
  email: string;
  institute: string;
  students: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  institute: "",
  students: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const firstErrorRef = useRef<HTMLInputElement>(null);

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Enter your full name.";
    if (!values.email.trim()) {
      next.email = "Enter your work email.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!values.institute.trim()) next.institute = "Enter your institute name.";
    if (!values.students) next.students = "Select your student count.";
    if (!values.message.trim()) next.message = "Tell us a little about your needs.";
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => firstErrorRef.current?.focus());
      return;
    }

    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("success");
    }, 1100);
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-10 text-center">
        <CheckCircle size={44} weight="fill" className="text-[#10B981]" />
        <h3 className="mt-4 text-xl font-bold text-foreground">
          Thanks, {form.name.split(" ")[0]} — we&rsquo;ve got it.
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Someone from our team will reach out to {form.email} within one
          business day to schedule your walkthrough.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            ref={firstErrorRef}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          {errors.name && (
            <p id="name-error" className="flex items-center gap-1.5 text-xs text-destructive">
              <WarningCircle size={14} weight="fill" />
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
          {errors.email && (
            <p id="email-error" className="flex items-center gap-1.5 text-xs text-destructive">
              <WarningCircle size={14} weight="fill" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="institute">Institute / organization name</Label>
        <Input
          id="institute"
          aria-invalid={Boolean(errors.institute)}
          aria-describedby={errors.institute ? "institute-error" : undefined}
          value={form.institute}
          onChange={(e) => setForm((f) => ({ ...f, institute: e.target.value }))}
        />
        {errors.institute && (
          <p id="institute-error" className="flex items-center gap-1.5 text-xs text-destructive">
            <WarningCircle size={14} weight="fill" />
            {errors.institute}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="students">Number of students</Label>
        <Select
          value={form.students}
          onValueChange={(value) => setForm((f) => ({ ...f, students: value }))}
        >
          <SelectTrigger id="students" className="w-full" aria-invalid={Boolean(errors.students)}>
            <SelectValue placeholder="Select a range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="under-100">Under 100</SelectItem>
            <SelectItem value="100-500">100 – 500</SelectItem>
            <SelectItem value="500-2500">500 – 2,500</SelectItem>
            <SelectItem value="2500-plus">2,500+</SelectItem>
          </SelectContent>
        </Select>
        {errors.students && (
          <p className="flex items-center gap-1.5 text-xs text-destructive">
            <WarningCircle size={14} weight="fill" />
            {errors.students}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">How can we help?</Label>
        <Textarea
          id="message"
          rows={4}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
        />
        {errors.message && (
          <p id="message-error" className="flex items-center gap-1.5 text-xs text-destructive">
            <WarningCircle size={14} weight="fill" />
            {errors.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="h-12 w-full cursor-pointer rounded-full bg-gradient-brand text-base text-white shadow-[0_10px_30px_-8px_rgba(79,70,229,0.55)] transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? (
          "Sending..."
        ) : (
          <>
            Send message
            <PaperPlaneTilt weight="fill" />
          </>
        )}
      </Button>
    </form>
  );
}
