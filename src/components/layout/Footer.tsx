import { Handshake, Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { CLINIC_INFO, NAV_ITEMS } from "@/data/clinic";
import { ClinicLogo } from "@/components/ui/ClinicLogo";

export function Footer() {
  return (
    <footer className="bg-brown text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Clinic Brand & Partnership */}
          <div className="space-y-5 lg:col-span-5">
            <ClinicLogo variant="dark" />

            <p className="max-w-md text-sm leading-relaxed text-cream/80">
              {CLINIC_INFO.footerDescription}
            </p>

            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-cream/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-cream/90">
              <Handshake className="h-4 w-4 shrink-0 text-yellow" aria-hidden="true" />
              <span>{CLINIC_INFO.partnerLine}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-yellow uppercase">
              Quick Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-cream/80 transition-colors hover:text-yellow"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#updates"
                  className="text-sm text-cream/80 transition-colors hover:text-yellow"
                >
                  Recent Clinic Updates
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-yellow uppercase">
              Visit & Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-cream/85 transition-colors hover:text-yellow"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block font-medium text-cream group-hover:text-yellow">
                      {CLINIC_INFO.addressShort}
                    </span>
                    <span className="block text-xs text-cream/65">
                      {CLINIC_INFO.addressRegion}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-yellow/90">
                      Open in Google Maps
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center gap-3 text-cream/85 transition-colors hover:text-yellow"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-cream hover:text-yellow">
                    {CLINIC_INFO.phoneDisplay}
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="flex items-center gap-3 text-cream/85 transition-colors hover:text-yellow"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span className="break-all">{CLINIC_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-cream/15 pt-7 text-xs text-cream/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.name} –{" "}
            {CLINIC_INFO.subtitle}. All rights reserved.
          </p>
          <p className="text-cream/60">
            {CLINIC_INFO.addressShort} · {CLINIC_INFO.partnerName}
          </p>
        </div>
      </div>
    </footer>
  );
}
