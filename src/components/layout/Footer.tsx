import { ExternalLink, Handshake, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO, NAV_ITEMS } from "@/data/clinic";
import { ClinicLogo } from "@/components/ui/ClinicLogo";

export function Footer() {
  return (
    <footer className="relative border-t-2 border-yellow/40 bg-brown text-cream">
      <div className="mx-auto w-full px-4 py-14 sm:px-6 lg:px-[0.75in] lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 – Brand */}
          <div className="space-y-5 lg:col-span-5">
            <ClinicLogo variant="dark" />

            <p className="max-w-md text-sm leading-relaxed text-cream/80">
              {CLINIC_INFO.footerDescription}
            </p>

            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-cream/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-cream/90">
              <Handshake
                className="h-4 w-4 shrink-0 text-yellow"
                aria-hidden="true"
              />
              <span>{CLINIC_INFO.partnerLine}</span>
            </div>
          </div>

          {/* Column 2 – Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-yellow uppercase">
              Quick Links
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
            </ul>
          </div>

          {/* Column 3 – Contact Information */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-yellow uppercase">
              Contact Information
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
                  <span className="whitespace-nowrap font-medium text-cream hover:text-yellow">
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

        {/* Bottom Copyright & Credit Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-cream/15 pt-7 text-xs text-cream/70 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.name} –{" "}
            {CLINIC_INFO.subtitle}. All rights reserved.
          </p>
          <p className="text-cream/70">
            Powered by{" "}
            <a
              href={CLINIC_INFO.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cream underline decoration-cream/30 underline-offset-4 transition-colors hover:text-yellow hover:decoration-yellow"
            >
              {CLINIC_INFO.creditName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
