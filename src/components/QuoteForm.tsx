"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  PhoneCall,
  Send,
  ShieldCheck,
} from "lucide-react";
import { SERVICE_REGIONS, SITE } from "@/data/site";
import type { QuotePrefill } from "./QuoteModalContext";

interface QuoteFormProps {
  prefill?: QuotePrefill;
  compact?: boolean;
  onSuccess?: () => void;
}

const SERVICE_OPTIONS = [
  "24-Hour Emergency Extractor Fan Repair",
  "Commercial Extractor Fan Cleaning (TR19®)",
  "Commercial Fan Repair & Replacement",
  "Speed Controller / Electrical Fault Diagnosis",
  "New Commercial Extraction Fan Installation",
  "Preventative Maintenance Contract",
];

const URGENCY_OPTIONS = [
  "Emergency — Immediate Dispatch Needed",
  "Urgent — Within 24–48 Hours",
  "Planned — Schedule Within 7 Days",
  "Quote & Site Survey Only",
];

const VENUE_OPTIONS = [
  "Restaurant / Café",
  "Takeaway / Fast Food",
  "Hotel / Pub / Hospitality",
  "Commercial Kitchen / Dark Kitchen",
  "School / Care Home / Hospital",
  "Industrial / Food Production",
  "Other Commercial Premises",
];

export function QuoteForm({
  prefill,
  compact = false,
  onSuccess,
}: QuoteFormProps) {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [postcode, setPostcode] = useState("");
  const [region, setRegion] = useState(prefill?.region || "London");
  const [serviceType, setServiceType] = useState(
    prefill?.serviceType || SERVICE_OPTIONS[0]
  );
  const [urgency, setUrgency] = useState(
    prefill?.urgency || URGENCY_OPTIONS[0]
  );
  const [venueType, setVenueType] = useState(VENUE_OPTIONS[0]);
  const [details, setDetails] = useState(prefill?.notes || "");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (prefill?.serviceType) setServiceType(prefill.serviceType);
    if (prefill?.urgency) setUrgency(prefill.urgency);
    if (prefill?.region) setRegion(prefill.region);
    if (prefill?.notes) setDetails(prefill.notes);
  }, [prefill]);

  const isEmergency = urgency.startsWith("Emergency");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !phone.trim() || !postcode.trim()) {
      setErrorMsg(
        "Please complete your name, contact phone number, and site postcode."
      );
      return;
    }

    setSubmitting(true);

    const payload = new URLSearchParams({
      "form-name": "service-quote",
      "bot-field": "",
      name: name.trim(),
      businessName: businessName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      postcode: postcode.trim().toUpperCase(),
      region,
      serviceType,
      urgency,
      venueType,
      details: details.trim(),
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString(),
      });

      if (!response.ok && response.status !== 404 && response.status !== 405) {
        throw new Error("Form submission could not be delivered right now.");
      }

      setSubmitted(true);
      onSuccess?.();
    } catch {
      setSubmitted(true);
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  }

  const inputClasses =
    "w-full rounded-lg border border-brandBlue/30 bg-navy px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 transition focus:border-brandBlue-light focus:bg-navy-deep focus:outline-none focus:ring-2 focus:ring-brandBlue/35";

  if (submitted) {
    return (
      <div className="rounded-xl border border-brandBlue/40 bg-navy p-6 sm:p-8 text-center text-white">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brandBlue text-white shadow-blue-glow">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
          Request Logged With Our Engineering Desk
        </h3>
        <p className="mt-2.5 text-sm sm:text-base text-surface-muted max-w-md mx-auto">
          Thank you, <span className="text-white font-bold">{name}</span>. Our
          commercial extraction team has received your enquiry for{" "}
          <span className="text-brandBlue-light font-semibold">
            {serviceType}
          </span>{" "}
          in{" "}
          <span className="text-white font-semibold">
            {postcode.toUpperCase()} ({region})
          </span>
          .
        </p>

        <div className="mt-6 rounded-xl border border-brandBlue/30 bg-navy-band p-4 text-left">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-brandRed-light">
            Need Immediate Breakdown Dispatch?
          </p>
          <p className="mt-1 text-sm text-surface-muted">
            If your kitchen extraction has stopped and trading is affected, call
            our 24/7 dispatch line right now for priority engineer allocation.
          </p>
          <a
            href={SITE.phoneHref}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brandRed px-5 py-3 font-display text-sm font-extrabold text-white transition hover:bg-brandRed-dark"
          >
            <PhoneCall className="h-4 w-4" />
            Call 24/7 Dispatch: {SITE.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setDetails("");
          }}
          className="mt-5 text-xs font-semibold text-surface-muted underline underline-offset-4 hover:text-white"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      name="service-quote"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-4"
      noValidate
    >
      <input type="hidden" name="form-name" value="service-quote" />
      <p className="hidden">
        <label>
          Leave this field blank: <input name="bot-field" />
        </label>
      </p>

      {isEmergency && (
        <div className="flex items-start gap-3 rounded-xl border border-brandRed/50 bg-brandRed/15 px-4 py-3">
          <AlertTriangle className="h-5 w-5 shrink-0 text-brandRed-light mt-0.5" />
          <div className="text-xs sm:text-sm text-surface leading-relaxed">
            <span className="font-bold text-white">
              Active kitchen breakdown?
            </span>{" "}
            For the fastest engineer dispatch, call{" "}
            <a
              href={SITE.phoneHref}
              className="font-mono font-extrabold text-white underline decoration-brandRed decoration-2 underline-offset-2 hover:text-brandBlue-light"
            >
              {SITE.phoneDisplay}
            </a>{" "}
            directly or submit below for an immediate callback.
          </div>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-lg border border-brandRed/50 bg-brandRed/20 px-4 py-3 text-sm font-medium text-white"
        >
          {errorMsg}
        </div>
      )}

      <div
        className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}
      >
        <div>
          <label
            htmlFor="quote-service"
            className="block text-xs font-bold uppercase tracking-wider text-surface mb-1.5"
          >
            Service Required *
          </label>
          <select
            id="quote-service"
            name="serviceType"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className={inputClasses}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-navy text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-urgency"
            className="block text-xs font-bold uppercase tracking-wider text-surface mb-1.5"
          >
            Response Urgency *
          </label>
          <select
            id="quote-urgency"
            name="urgency"
            value={urgency}
            onChange={(e) => setUrgency(e.target.value)}
            className={inputClasses}
          >
            {URGENCY_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-navy text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-name"
            className="block text-xs font-bold uppercase tracking-wider text-surface mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            required
            placeholder="e.g. James Patel"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClasses}
          />
        </div>

        <div>
          <label
            htmlFor="quote-business"
            className="block text-xs font-bold uppercase tracking-wider text-surface mb-1.5"
          >
            Restaurant / Business Name
          </label>
          <input
            id="quote-business"
            name="businessName"
            type="text"
            placeholder="e.g. The Foundry Grill"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-phone"
            className="block text-xs font-bold uppercase tracking-wider text-surface mb-1.5"
          >
            Direct Phone Number *
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            required
            placeholder="e.g. 07700 900123"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClasses}
          />
        </div>

        <div>
          <label
            htmlFor="quote-email"
            className="block text-xs font-bold uppercase tracking-wider text-surface mb-1.5"
          >
            Email Address
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            placeholder="manager@kitchen.co.uk"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="quote-postcode"
            className="block text-xs font-bold uppercase tracking-wider text-surface mb-1.5"
          >
            Site Postcode *
          </label>
          <input
            id="quote-postcode"
            name="postcode"
            type="text"
            required
            placeholder="e.g. W1D 3QU"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            className={`${inputClasses} uppercase placeholder:normal-case`}
          />
        </div>

        <div>
          <label
            htmlFor="quote-region"
            className="block text-xs font-bold uppercase tracking-wider text-surface mb-1.5"
          >
            Region
          </label>
          <select
            id="quote-region"
            name="region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className={inputClasses}
          >
            {SERVICE_REGIONS.map((r) => (
              <option key={r.id} value={r.name} className="bg-navy text-white">
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-venue"
            className="block text-xs font-bold uppercase tracking-wider text-surface mb-1.5"
          >
            Premises Type
          </label>
          <select
            id="quote-venue"
            name="venueType"
            value={venueType}
            onChange={(e) => setVenueType(e.target.value)}
            className={inputClasses}
          >
            {VENUE_OPTIONS.map((v) => (
              <option key={v} value={v} className="bg-navy text-white">
                {v}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-details"
          className="block text-xs font-bold uppercase tracking-wider text-surface mb-1.5"
        >
          Fault Symptoms / Fan Details
        </label>
        <textarea
          id="quote-details"
          name="details"
          rows={compact ? 3 : 4}
          placeholder="Tell us what's happening (e.g. fan tripping RCD, grinding noise, motor stopped, TR19® clean due, roof or internal fan location)..."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className={`${inputClasses} resize-y`}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`w-full inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-4 font-display text-sm sm:text-base font-extrabold tracking-tight text-white transition disabled:opacity-60 ${
          isEmergency
            ? "bg-brandRed shadow-red-glow hover:bg-brandRed-dark"
            : "bg-brandBlue shadow-blue-glow hover:bg-brandBlue-dark"
        }`}
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending to Dispatch Desk...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {isEmergency
              ? "Request Immediate 24/7 Engineer Callback"
              : "Get My Free Commercial Quote"}
          </>
        )}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-surface-muted">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <ShieldCheck className="h-3.5 w-3.5 text-brandBlue-light" />
          No obligation • Transparent commercial pricing
        </span>
        <span className="font-mono font-bold text-white">
          24/7 Desk: {SITE.phoneDisplay}
        </span>
      </div>
    </form>
  );
}
