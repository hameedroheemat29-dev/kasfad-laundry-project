import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, MessageCircle, WashingMachine } from "lucide-react";
import { services, site, whatsappHref } from "@/lib/site";
import { Logo } from "./Logo";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.6 6.3A7.8 7.8 0 0 0 12.1 4a7.9 7.9 0 0 0-6.8 11.9L4 20.1l4.3-1.3a7.9 7.9 0 0 0 11-7.1 7.8 7.8 0 0 0-1.7-5.4Zm-5.5 12a6.6 6.6 0 0 1-3.4-.9l-.2-.1-2.5.7.7-2.4-.2-.3a6.6 6.6 0 1 1 5.6 3Zm3.6-4.9c-.2-.1-1.2-.6-1.4-.6-.2-.1-.3-.1-.5.1l-.6.8c-.1.1-.3.2-.4.1a5.4 5.4 0 0 1-2.7-2.4c-.1-.2 0-.3.1-.4l.5-.6c.1-.2.1-.3 0-.5l-.6-1.4c-.2-.4-.3-.3-.5-.3h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.6 1.9.5 2.3.4a2.5 2.5 0 0 0 1.6-1.2 2 2 0 0 0 .2-1.2c-.1-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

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

const contactItems = [
  {
    label: "WhatsApp",
    value: site.phoneDisplay,
    meta: "Chat or call us",
    href: whatsappHref,
    icon: WhatsAppIcon,
    external: true,
  },
  {
    label: "Email address",
    value: site.email,
    meta: "Replies within 2 working hours",
    href: `mailto:${site.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Location",
    value: site.address,
    meta: "Pickup & delivery across Lagos",
    href: site.mapUrl,
    icon: MapPin,
    external: true,
  },
];

const cardBase =
  "relative overflow-hidden rounded-2xl border p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-7";
const cardClass = `${cardBase} border-white/12 bg-white/[0.055]`;
const hoursCardClass = `${cardBase} border-brand-400/25 bg-brand-500/[0.07]`;

function CardHeading({
  icon: Icon,
  id,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-brand-400/20 bg-brand-500/15 text-brand-300">
        <Icon className="size-4" />
      </span>
      <h3
        id={id}
        className="font-display text-[0.72rem] font-bold uppercase tracking-[0.18em] text-white"
      >
        {children}
      </h3>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative overflow-hidden bg-ink-950 text-brand-100/70">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-0 size-[28rem] rounded-full bg-brand-500/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 size-[24rem] rounded-full bg-brand-400/8 blur-[120px]"
      />

      <div className="shell relative py-14 sm:py-16">
        {/* Top strip — brand on the left, back-to-top on the right */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <div className="inline-flex rounded-2xl bg-white/95 px-4 py-3 shadow-lg shadow-ink-950/30 ring-1 ring-white/20">
              <Logo tone="dark" />
            </div>
            <p className="mt-5 text-[0.88rem] leading-relaxed text-brand-100/60">
              {site.name} — professional laundry, dry cleaning and pressing with pickup and delivery
              across Lagos. Fresh clothes, zero stress.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {site.socials.map((social, index) => {
                const Icon = socialIcons[index] ?? InstagramIcon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="grid size-9 place-items-center rounded-full border border-white/12 bg-white/5 text-brand-100/80 transition hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-500 hover:text-white"
                  >
                    <Icon />
                  </a>
                );
              })}
              <span aria-hidden className="mx-1 h-5 w-px bg-white/12" />
              {["Pay on delivery", "Card & transfer", "Cash"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[0.66rem] font-semibold text-brand-100/60"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <a
            href="#top"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-[0.78rem] font-semibold text-brand-100/80 transition hover:border-brand-300 hover:bg-brand-500 hover:text-white"
          >
            <ArrowUp
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden
            />
            Back to top
          </a>
        </div>

        {/* Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {/* Contact us */}
          <section className={cardClass} aria-labelledby="footer-contact">
            <CardHeading icon={MessageCircle} id="footer-contact">
              Contact us
            </CardHeading>
            <ul className="mt-5 space-y-3.5">
              {contactItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group -m-1 flex items-start gap-3 rounded-xl p-1 transition hover:bg-white/[0.05]"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 text-brand-300 transition group-hover:border-brand-400/50 group-hover:text-brand-200">
                      <item.icon className="size-3.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.58rem] font-bold uppercase tracking-[0.16em] text-brand-200/55">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block break-words text-[0.85rem] font-semibold leading-snug text-white transition group-hover:text-brand-200">
                        {item.value}
                      </span>
                      <span className="mt-0.5 block text-[0.7rem] leading-snug text-brand-100/40">
                        {item.meta}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="mt-1 size-3.5 shrink-0 text-brand-100/20 transition group-hover:text-brand-300"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Opening hours */}
          <section className={hoursCardClass} aria-labelledby="footer-hours">
            <div className="flex items-start justify-between gap-3">
              <CardHeading icon={Clock} id="footer-hours">
                Opening hours
              </CardHeading>
              <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-emerald-300">
                Open 7 days
              </span>
            </div>

            {/* the hours list itself, in its own container */}
            <div className="mt-4 rounded-xl border border-white/10 bg-ink-950/45 px-4 py-1.5">
              <dl className="text-[0.82rem]">
                {site.hours.map((entry) => (
                  <div
                    key={entry.day}
                    className="flex items-baseline justify-between gap-4 border-b border-white/8 py-2 last:border-0"
                  >
                    <dt className="text-brand-100/60">{entry.day}</dt>
                    <dd className="whitespace-nowrap font-semibold tabular-nums text-white">
                      {entry.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-3.5 flex items-start gap-2 px-0.5 text-[0.7rem] leading-relaxed text-brand-100/50">
              <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-400" />
              Express loads collected before 12pm return the same evening.
            </p>
          </section>

          {/* Services */}
          <section className={cardClass} aria-labelledby="footer-services">
            <CardHeading icon={WashingMachine} id="footer-services">
              Our services
            </CardHeading>
            <ul className="mt-5 grid gap-x-4 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="group inline-flex items-center gap-2 text-[0.82rem] text-brand-100/65 transition hover:text-white"
                  >
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full bg-brand-500/60 transition group-hover:bg-brand-400"
                    />
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-4 py-3 text-[0.8rem] font-bold text-white transition hover:bg-brand-500"
            >
              <WhatsAppIcon className="size-4" />
              Chat with us on WhatsApp
            </a>
            <p className="mt-2.5 text-center text-[0.68rem] text-brand-100/35">
              No account needed — we reply in minutes
            </p>
          </section>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-[0.74rem] text-brand-100/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Laundry care in Lagos, Nigeria · Open 7 days a week</p>
        </div>
      </div>
    </footer>
  );
}
