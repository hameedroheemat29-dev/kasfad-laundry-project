import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, services, site, whatsappHref } from "@/lib/site";
import { Logo } from "./Logo";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden>
      <path
        d="M14.5 8.5h2V5.8h-2.6c-2 0-3.4 1.4-3.4 3.5v1.6H8v2.8h2.5V21h3v-7.3h2.4l.4-2.8h-2.8V9.6c0-.7.3-1.1 1-1.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden>
      <path
        d="M4 4l7.4 9.3L4.4 20h2.3l6-5.6L17 20h3l-7.6-9.6L19.4 4h-2.3l-5.4 5.1L7 4H4Z"
        fill="currentColor"
      />
    </svg>
  );
}

const socialIcons = [InstagramIcon, FacebookIcon, XIcon];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-ink-950 text-brand-100/70">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.9fr] lg:gap-10">
          <div>
            <div className="inline-flex rounded-2xl bg-white/95 px-4 py-3 shadow-lg shadow-ink-950/20 ring-1 ring-white/20">
              <Logo tone="dark" />
            </div>
            <p className="mt-5 max-w-xs text-[0.88rem] leading-relaxed text-brand-100/60">
              {site.name} — professional laundry, dry cleaning and pressing with pickup and delivery
              across Port Harcourt. Fresh clothes, zero stress.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {site.socials.map((social, index) => {
                const Icon = socialIcons[index] ?? InstagramIcon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="grid size-9 place-items-center rounded-full border border-white/12 bg-white/5 text-brand-100/80 transition hover:border-brand-300 hover:bg-brand-500 hover:text-white"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.18em] text-white">
              Contact us
            </h3>
            <ul className="mt-5 space-y-3.5 text-[0.88rem]">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-start gap-2.5 transition hover:text-white"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                  <span>
                    <span className="block font-semibold text-white">{site.phoneDisplay}</span>
                    <span className="text-[0.75rem] text-brand-100/50">Call or WhatsApp</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-2.5 transition hover:text-white"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                  <span>
                    <span className="block font-semibold text-white">{site.email}</span>
                    <span className="text-[0.75rem] text-brand-100/50">We reply within 2 hours</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 transition hover:text-white"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                  <span className="leading-relaxed">{site.address}</span>
                </a>
              </li>
            </ul>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-500"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h3 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.18em] text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-2.5 text-[0.88rem]">
              {services.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition hover:text-white">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.18em] text-white">
              Opening hours
            </h3>
            <ul className="mt-5 space-y-2.5 text-[0.82rem]">
              {site.hours.map((entry) => (
                <li key={entry.days}>
                  <span className="block font-semibold text-white">{entry.days}</span>
                  <span className="text-brand-100/55">{entry.time}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[0.82rem]">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-[0.75rem] text-brand-100/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span>Laundry care in Port Harcourt, Rivers State.</span>
            <a href="#top" className="inline-flex items-center gap-1.5 transition hover:text-white">
              Back to top
              <ArrowUp className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
