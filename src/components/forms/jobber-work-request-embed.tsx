"use client";

import { useEffect, useRef } from "react";

import {
  JOBBER_WORK_REQUEST_EMBED_CSS,
  JOBBER_WORK_REQUEST_EMBED_SCRIPT,
  METRO_MOW_PET_WASTE_JOBBER,
} from "@/config/jobber-pet-waste";
import { siteConfig } from "@/config/site";

type JobberWorkRequestEmbedProps = {
  clientHubId?: string;
  formUrl?: string;
};

/**
 * Jobber's snippet listens for resize messages and always writes the height onto
 * the first `iframe.jobber-work-request` on the page. With two forms, the second
 * card stays short. Route each message to the iframe that sent it.
 */
let resizeRouterInstalled = false;

function installJobberResizeRouter() {
  if (resizeRouterInstalled || typeof window === "undefined") return;
  resizeRouterInstalled = true;

  let activeFrame: HTMLIFrameElement | null = null;
  const originalQuerySelector = Document.prototype.querySelector;
  Document.prototype.querySelector = function querySelector(selectors: string) {
    if (activeFrame && selectors === "iframe.jobber-work-request") return activeFrame;
    return originalQuerySelector.call(this, selectors);
  };

  window.addEventListener(
    "message",
    (event) => {
      const frames = document.querySelectorAll<HTMLIFrameElement>("iframe.jobber-work-request");
      let frame: HTMLIFrameElement | null = null;
      for (const node of frames) {
        if (node.contentWindow === event.source) {
          frame = node;
          break;
        }
      }
      if (!frame) return;

      activeFrame = frame;
      queueMicrotask(() => {
        if (activeFrame === frame) activeFrame = null;
      });

      const raw = event.data;
      const height =
        typeof raw === "number"
          ? `${raw}px`
          : typeof raw === "string" && /^\d+(\.\d+)?(px)?$/.test(raw.trim())
            ? raw.trim().endsWith("px")
              ? raw.trim()
              : `${raw.trim()}px`
            : null;
      if (!height) return;
      frame.style.height = height;
      if (frame.parentElement) frame.parentElement.style.height = height;
    },
    true,
  );
}

function ensureStylesheet() {
  if (document.querySelector('link[data-jobber-work-request-css="true"]')) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = JOBBER_WORK_REQUEST_EMBED_CSS;
  link.media = "screen";
  link.setAttribute("data-jobber-work-request-css", "true");
  document.head.appendChild(link);
}

function mountJobberSnippet(clientHubId: string, formUrl: string) {
  installJobberResizeRouter();
  ensureStylesheet();

  const selector = `script[src="${JOBBER_WORK_REQUEST_EMBED_SCRIPT}"][data-jobber-clienthub-id="${clientHubId}"]`;
  const existing = document.querySelector(selector);
  if (existing) {
    existing.setAttribute("form_url", formUrl);
    return;
  }

  const script = document.createElement("script");
  script.src = JOBBER_WORK_REQUEST_EMBED_SCRIPT;
  script.defer = true;
  script.setAttribute("clienthub_id", clientHubId);
  script.setAttribute("form_url", formUrl);
  script.setAttribute("data-jobber-clienthub-id", clientHubId);
  document.body.appendChild(script);
}

export function JobberWorkRequestEmbed({
  clientHubId = METRO_MOW_PET_WASTE_JOBBER.clientHubId,
  formUrl = METRO_MOW_PET_WASTE_JOBBER.formUrl,
}: JobberWorkRequestEmbedProps) {
  const errorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const target = document.getElementById(clientHubId);
    if (!target) return;

    let cancelled = false;
    try {
      if (!target.querySelector("iframe.jobber-work-request")) {
        mountJobberSnippet(clientHubId, formUrl);
      }
    } catch {
      if (!cancelled && errorRef.current) errorRef.current.hidden = false;
    }

    const timeout = window.setTimeout(() => {
      if (cancelled) return;
      if (!target.querySelector("iframe.jobber-work-request") && errorRef.current) {
        errorRef.current.hidden = false;
      }
    }, 12_000);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [clientHubId, formUrl]);

  return (
    <div className="min-w-0 overflow-x-hidden">
      <p ref={errorRef} hidden className="mb-4 rounded-md border border-border bg-sand/60 px-3 py-2 text-sm text-muted">
        The request form did not load.{" "}
        <a
          href={formUrl}
          className="font-semibold text-evergreen underline-offset-4 hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          Open the Jobber request form
        </a>{" "}
        or call {siteConfig.phoneDisplay}.
      </p>
      <div
        id={clientHubId}
        className="jobber-inline-work-request w-full min-w-0 [&_iframe]:h-auto [&_iframe]:min-h-72 [&_iframe]:w-full [&_iframe]:max-w-full"
        aria-label="Jobber work request form"
      />
    </div>
  );
}