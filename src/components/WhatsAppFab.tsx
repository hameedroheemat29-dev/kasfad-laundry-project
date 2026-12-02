import { whatsappHref } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Message Kasfad Laundry on WhatsApp — your message is written for you"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_16px_35px_-12px_rgba(37,211,102,0.9)] transition hover:-translate-y-0.5 hover:bg-[#1fbe5b] sm:bottom-7 sm:right-7"
    >
      <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]/45" />
      <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden>
        <path d="M17.6 6.3A7.8 7.8 0 0 0 12.1 4a7.9 7.9 0 0 0-6.8 11.9L4 20.1l4.3-1.3a7.9 7.9 0 0 0 11-7.1 7.8 7.8 0 0 0-1.7-5.4Zm-5.5 12a6.6 6.6 0 0 1-3.4-.9l-.2-.1-2.5.7.7-2.4-.2-.3a6.6 6.6 0 1 1 5.6 3Zm3.6-4.9c-.2-.1-1.2-.6-1.4-.6-.2-.1-.3-.1-.5.1l-.6.8c-.1.1-.3.2-.4.1a5.4 5.4 0 0 1-2.7-2.4c-.1-.2 0-.3.1-.4l.5-.6c.1-.2.1-.3 0-.5l-.6-1.4c-.2-.4-.3-.3-.5-.3h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.6 1.9.5 2.3.4a2.5 2.5 0 0 0 1.6-1.2 2 2 0 0 0 .2-1.2c-.1-.1-.2-.2-.4-.3Z" />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold opacity-0 transition-all duration-300 group-hover:max-w-[8rem] group-hover:opacity-100">
        Message us
      </span>
    </a>
  );
}
