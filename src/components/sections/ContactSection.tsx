"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  CLINIC_INFO,
  TREATMENT_FORM_OPTIONS,
  type TreatmentOption,
} from "@/data/clinic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCard } from "@/components/ui/ContactCard";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { cn } from "@/lib/utils";

interface ContactSectionProps {
  selectedTreatment: TreatmentOption;
  onTreatmentChange: (option: TreatmentOption) => void;
}

interface FormState {
  patientName: string;
  phoneNumber: string;
  treatmentInterest: TreatmentOption;
  notes: string;
}

interface FormErrors {
  patientName?: string;
  phoneNumber?: string;
  treatmentInterest?: string;
}

function validatePhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().+]/g, "");
  return /^\d{9,15}$/.test(cleaned);
}

export function ContactSection({
  selectedTreatment,
  onTreatmentChange,
}: ContactSectionProps) {
  const [formState, setFormState] = useState<FormState>({
    patientName: "",
    phoneNumber: "",
    treatmentInterest: selectedTreatment,
    notes: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<FormState | null>(
    null
  );

  // Sync dropdown when user clicks a treatment CTA card above
  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      treatmentInterest: selectedTreatment,
    }));
    setSubmittedSummary(null);
  }, [selectedTreatment]);

  const validateForm = (state: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!state.patientName.trim()) {
      nextErrors.patientName = "Please enter the patient's name.";
    } else if (state.patientName.trim().length < 2) {
      nextErrors.patientName = "Please enter at least 2 characters.";
    }

    if (!state.phoneNumber.trim()) {
      nextErrors.phoneNumber = "Please enter a contact phone number.";
    } else if (!validatePhone(state.phoneNumber.trim())) {
      nextErrors.phoneNumber =
        "Please enter a valid telephone number (e.g. 075 975 9828).";
    }

    if (!state.treatmentInterest) {
      nextErrors.treatmentInterest = "Please choose a treatment interest.";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(formState);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Prototype-only local state confirmation (no network requests or storage)
    setErrors({});
    setSubmittedSummary({ ...formState });
  };

  const handleReset = () => {
    setFormState({
      patientName: "",
      phoneNumber: "",
      treatmentInterest: selectedTreatment,
      notes: "",
    });
    setErrors({});
    setSubmittedSummary(null);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Visit Us & Contact Cards */}
          <MotionWrapper className="lg:col-span-5">
            <SectionHeading
              eyebrow="VISIT US"
              title="Find Our Clinic in Jaffna"
              description="Conveniently located on Kankesanthurai (KKS) Road. Call ahead or send an appointment request and our team will confirm your time."
            />

            <div className="mt-8 space-y-4">
              <ContactCard
                icon={<MapPin className="h-5 w-5" aria-hidden="true" />}
                label="Clinic Address"
                value={CLINIC_INFO.addressShort}
                secondaryValue={CLINIC_INFO.addressRegion}
                href={CLINIC_INFO.googleMapsUrl}
                external
                actionLabel="Open in Google Maps"
              />

              <ContactCard
                icon={<Phone className="h-5 w-5" aria-hidden="true" />}
                label="Phone & Appointments"
                value={CLINIC_INFO.phoneDisplay}
                href={CLINIC_INFO.phoneHref}
                actionLabel="Tap to call the clinic"
              />

              <ContactCard
                icon={<Mail className="h-5 w-5" aria-hidden="true" />}
                label="Email"
                value={CLINIC_INFO.email}
                href={CLINIC_INFO.emailHref}
                actionLabel="Send an email"
              />
            </div>
          </MotionWrapper>

          {/* Right Column: White Appointment Enquiry Card */}
          <MotionWrapper delay={0.1} className="lg:col-span-7">
            <div
              id="appointment-form"
              className="rounded-[2rem] border border-border-warm bg-white p-6 shadow-[0_20px_50px_-24px_rgba(53,35,21,0.18)] sm:p-9 lg:p-10"
            >
              <div>
                <h3 className="font-serif text-2xl font-semibold tracking-tight text-brown sm:text-3xl">
                  Request an Appointment
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                  Share your contact details and preferred service. We will call
                  you back on{" "}
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-semibold text-teal hover:underline"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>{" "}
                  to confirm.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {submittedSummary ? (
                  <motion.div
                    key="success-state"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    role="status"
                    aria-live="polite"
                    className="mt-7 rounded-2xl border border-teal/25 bg-cream/80 p-6"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal text-white">
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-serif text-xl font-semibold text-brown">
                          Enquiry Preview Recorded
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          Thank you,{" "}
                          <span className="font-semibold text-brown">
                            {submittedSummary.patientName}
                          </span>
                          . Your request for{" "}
                          <span className="font-semibold text-teal">
                            {submittedSummary.treatmentInterest}
                          </span>{" "}
                          has been validated locally.
                        </p>
                      </div>
                    </div>

                    <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-border-warm bg-white p-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-medium text-muted">
                          Patient Name
                        </dt>
                        <dd className="mt-0.5 font-semibold text-brown">
                          {submittedSummary.patientName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-muted">
                          Phone Number
                        </dt>
                        <dd className="mt-0.5 font-semibold text-brown">
                          {submittedSummary.phoneNumber}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium text-muted">
                          Treatment Interest
                        </dt>
                        <dd className="mt-0.5 font-semibold text-teal">
                          {submittedSummary.treatmentInterest}
                        </dd>
                      </div>
                      {submittedSummary.notes.trim() && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs font-medium text-muted">
                            Notes
                          </dt>
                          <dd className="mt-0.5 text-brown/90">
                            {submittedSummary.notes}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="mt-4 rounded-xl border border-yellow/60 bg-yellow/15 px-4 py-3 text-xs leading-relaxed text-brown">
                      <strong className="font-semibold">
                        Prototype Notice:
                      </strong>{" "}
                      This website is a frontend prototype—no personal details
                      were transmitted or stored, and this is not a confirmed
                      appointment. To book your visit, please call{" "}
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-semibold text-teal underline"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                      .
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border-warm bg-white px-5 py-2.5 text-sm font-semibold text-brown transition-colors hover:border-teal hover:text-teal"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        <span>Send Another Request</span>
                      </button>

                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="inline-flex items-center gap-2 rounded-full bg-yellow px-5 py-2.5 text-sm font-semibold text-brown transition-colors hover:bg-yellow-hover"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call {CLINIC_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="enquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-7 space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Patient Name */}
                      <div>
                        <label
                          htmlFor="patient-name"
                          className="block text-sm font-semibold text-brown"
                        >
                          Patient Name <span className="text-teal">*</span>
                        </label>
                        <input
                          id="patient-name"
                          name="patientName"
                          type="text"
                          autoComplete="name"
                          required
                          placeholder="e.g. Karthik Selvan"
                          value={formState.patientName}
                          onChange={(e) => {
                            setFormState((prev) => ({
                              ...prev,
                              patientName: e.target.value,
                            }));
                            if (errors.patientName) {
                              setErrors((prev) => ({
                                ...prev,
                                patientName: undefined,
                              }));
                            }
                          }}
                          aria-invalid={Boolean(errors.patientName)}
                          aria-describedby={
                            errors.patientName ? "patient-name-error" : undefined
                          }
                          className={cn(
                            "mt-2 block w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-brown placeholder:text-muted/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30",
                            errors.patientName
                              ? "border-red-500 focus:border-red-500"
                              : "border-border-warm focus:border-teal"
                          )}
                        />
                        {errors.patientName && (
                          <p
                            id="patient-name-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.patientName}</span>
                          </p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="phone-number"
                          className="block text-sm font-semibold text-brown"
                        >
                          Phone Number <span className="text-teal">*</span>
                        </label>
                        <input
                          id="phone-number"
                          name="phoneNumber"
                          type="tel"
                          autoComplete="tel"
                          required
                          placeholder="e.g. 075 975 9828"
                          value={formState.phoneNumber}
                          onChange={(e) => {
                            setFormState((prev) => ({
                              ...prev,
                              phoneNumber: e.target.value,
                            }));
                            if (errors.phoneNumber) {
                              setErrors((prev) => ({
                                ...prev,
                                phoneNumber: undefined,
                              }));
                            }
                          }}
                          aria-invalid={Boolean(errors.phoneNumber)}
                          aria-describedby={
                            errors.phoneNumber ? "phone-number-error" : undefined
                          }
                          className={cn(
                            "mt-2 block w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-brown placeholder:text-muted/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30",
                            errors.phoneNumber
                              ? "border-red-500 focus:border-red-500"
                              : "border-border-warm focus:border-teal"
                          )}
                        />
                        {errors.phoneNumber && (
                          <p
                            id="phone-number-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.phoneNumber}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Treatment Interest Dropdown */}
                    <div>
                      <label
                        htmlFor="treatment-interest"
                        className="block text-sm font-semibold text-brown"
                      >
                        Treatment Interest <span className="text-teal">*</span>
                      </label>
                      <select
                        id="treatment-interest"
                        name="treatmentInterest"
                        value={formState.treatmentInterest}
                        onChange={(e) => {
                          const value = e.target.value as TreatmentOption;
                          setFormState((prev) => ({
                            ...prev,
                            treatmentInterest: value,
                          }));
                          onTreatmentChange(value);
                        }}
                        className="mt-2 block w-full cursor-pointer rounded-xl border border-border-warm bg-cream/40 px-4 py-3 text-sm text-brown transition-colors focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30"
                      >
                        {TREATMENT_FORM_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Notes (Optional) */}
                    <div>
                      <label
                        htmlFor="appointment-notes"
                        className="block text-sm font-semibold text-brown"
                      >
                        Notes{" "}
                        <span className="font-normal text-muted">
                          (Optional)
                        </span>
                      </label>
                      <textarea
                        id="appointment-notes"
                        name="notes"
                        rows={3}
                        placeholder="Preferred time of day, any dental concerns, or questions for Dr. Purushothaman..."
                        value={formState.notes}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            notes: e.target.value,
                          }))
                        }
                        className="mt-2 block w-full resize-y rounded-xl border border-border-warm bg-cream/40 px-4 py-3 text-sm text-brown placeholder:text-muted/60 transition-colors focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30"
                      />
                    </div>

                    {/* Submit CTA & Supporting Text */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-yellow px-7 py-4 text-sm font-semibold text-brown shadow-[0_10px_24px_-12px_rgba(53,35,21,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-hover hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:text-[0.95rem]"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Appointment Request</span>
                      </button>

                      <div className="mt-3 flex flex-col items-center justify-between gap-1 text-center text-xs text-muted sm:flex-row sm:text-left">
                        <span className="font-medium text-brown/80">
                          No online payment required.
                        </span>
                        <span>
                          Prototype form · Call {CLINIC_INFO.phoneDisplay} for
                          confirmed bookings.
                        </span>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
