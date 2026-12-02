"use client";

import { useEffect } from "react";

/**
 * Makes every WhatsApp link on the page actually land in WhatsApp.
 *
 * The anchors are plain `wa.me` links (so they work before hydration, and with
 * JavaScript disabled). Once hydrated we take over the click: the chat is
 * opened through `window.open`, and if that is blocked — sandboxed previews,
 * pop-up blockers, in-app browsers — we navigate the current tab instead of
 * silently doing nothing. Modified clicks (new tab, new window) are left alone.
 */
export function WhatsAppLauncher() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>('a[href*="wa.me/"]');
      if (!anchor) return;

      const url = anchor.getAttribute("href");
      if (!url) return;

      event.preventDefault();

      let opened: Window | null = null;
      try {
        opened = window.open(url, "_blank", "noopener,noreferrer");
      } catch {
        opened = null;
      }

      if (!opened) {
        window.location.href = url;
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
