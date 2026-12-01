"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";

import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Status = "idle" | "sending" | "sent" | "emailed" | "error";

function Optional() {
  return <span className="font-normal text-muted-foreground"> (optional)</span>;
}

/*
  Appointment request form. With NEXT_PUBLIC_FORM_ENDPOINT set it
  posts JSON there. Without it, it opens the visitor's email app with
  the request already written, addressed to the clinic.
*/
export function RequestForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.company) return; // honeypot: bots fill hidden fields
    delete data.company;

    if (site.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ kind: "appointment-request", ...data }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    const lines = [
      `Name: ${data.firstName} ${data.lastName}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Patient type: ${data.patientType}`,
      `Preferred date: ${data.preferredDate || "Any"}`,
      `Preferred time: ${data.preferredTime || "Any"}`,
      `Reason for visit: ${data.reason || "Not given"}`,
      `Preferred contact method: ${data.contactMethod}`,
    ];
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(lines.join("\n"))}`;
    setStatus("emailed");
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-xl bg-foam p-8">
        <CircleCheck aria-hidden className="size-10 text-hive" />
        <h2 className="mt-4 text-2xl font-bold">Thank you for contacting {site.name}.</h2>
        <div className="mt-3 space-y-2 text-muted-foreground">
          <p>
            We have received your appointment request. A member of our team will contact you to
            discuss appointment availability.
          </p>
          <p>We look forward to welcoming you.</p>
        </div>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <Label htmlFor="firstName">First name</Label>
        <Input id="firstName" name="firstName" autoComplete="given-name" required />
      </div>
      <div>
        <Label htmlFor="lastName">Last name</Label>
        <Input id="lastName" name="lastName" autoComplete="family-name" required />
      </div>
      <div>
        <Label htmlFor="phone">Phone number</Label>
        <Input id="phone" name="phone" type="tel" autoComplete="tel" required />
      </div>
      <div>
        <Label htmlFor="email">Email address</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 font-semibold">New patient or existing patient?</legend>
        <div className="flex flex-wrap gap-3">
          {["New patient", "Existing patient"].map((v, i) => (
            <label
              key={v}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-input px-4 py-3 has-checked:border-hive has-checked:bg-foam"
            >
              <input type="radio" name="patientType" value={v} defaultChecked={i === 0} className="size-4 accent-hive" />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <Label htmlFor="preferredDate">Preferred appointment date</Label>
        <Input id="preferredDate" name="preferredDate" type="date" />
      </div>
      <div>
        <Label htmlFor="preferredTime">Preferred appointment time</Label>
        <NativeSelect id="preferredTime" name="preferredTime" defaultValue="">
          <option value="">No preference</option>
          <option>Morning</option>
          <option>Afternoon</option>
        </NativeSelect>
      </div>

      <div className="sm:col-span-2">
        <Label htmlFor="reason">
          Reason for visit
          <Optional />
        </Label>
        <NativeSelect id="reason" name="reason" defaultValue="">
          <option value="">Select a reason</option>
          <option>Routine examination & cleaning</option>
          {services.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
          <option>Something else</option>
        </NativeSelect>
      </div>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 font-semibold">Preferred contact method</legend>
        <div className="flex flex-wrap gap-3">
          {["Phone", "Email"].map((v, i) => (
            <label
              key={v}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-input px-4 py-3 has-checked:border-hive has-checked:bg-foam"
            >
              <input type="radio" name="contactMethod" value={v} defaultChecked={i === 0} className="size-4 accent-hive" />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Honeypot field, hidden from people. */}
      <div aria-hidden className="hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="space-y-2 text-[0.95rem] text-muted-foreground sm:col-span-2">
        <p>
          By submitting this form, you consent to {site.name} contacting you regarding your
          appointment request.
        </p>
        <p>Please do not include confidential medical information in this form.</p>
        <p>
          Submitting an appointment request does not confirm your appointment. Our team will
          contact you to discuss availability.
        </p>
      </div>

      <div className="sm:col-span-2">
        <Button type="submit" variant="accent" size="lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Request an appointment"}
        </Button>

        <div aria-live="polite" className="mt-4 max-w-prose text-[0.95rem]">
          {status === "emailed" && (
            <p className="rounded-lg bg-foam p-4">
              Your email app should have opened with your request filled in. Press send there to
              finish. If nothing opened, email {site.email} or call {site.phone}.
            </p>
          )}
          {status === "error" && (
            <p className="rounded-lg bg-[#fdecea] p-4 text-destructive">
              Your request didn&rsquo;t go through. Check your connection and try again, or call{" "}
              {site.phone}.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
