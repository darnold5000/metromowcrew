import { describe, expect, it } from "vitest";
import {
  isJobberWorkRequestEmbedPublic,
  isYardQuoteWidgetEnabled,
  parseJobberEmbedSrc,
} from "./jobber";

describe("parseJobberEmbedSrc", () => {
  it("accepts a Client Hub request URL", () => {
    const src =
      "https://clienthub.getjobber.com/client_hubs/abc/public/work_request/new";
    expect(parseJobberEmbedSrc(src)).toBe(src);
  });

  it("extracts iframe src from Jobber copy-code HTML", () => {
    const html = `<iframe src="https://clienthub.getjobber.com/client_hubs/abc/public/work_request/new?source=embed" style="width:100%;border:none;min-height:700px"></iframe>`;
    expect(parseJobberEmbedSrc(html)).toBe(
      "https://clienthub.getjobber.com/client_hubs/abc/public/work_request/new?source=embed",
    );
  });

  it("hides inline Jobber work request embeds unless explicitly enabled", () => {
    expect(isJobberWorkRequestEmbedPublic(undefined)).toBe(false);
    expect(isJobberWorkRequestEmbedPublic("")).toBe(false);
    expect(isJobberWorkRequestEmbedPublic("true")).toBe(true);
    expect(isJobberWorkRequestEmbedPublic("1")).toBe(true);
    expect(isJobberWorkRequestEmbedPublic("false")).toBe(false);
  });

  it("shows the instant quote widget unless the switch is explicitly off", () => {
    expect(isYardQuoteWidgetEnabled(undefined)).toBe(true);
    expect(isYardQuoteWidgetEnabled("")).toBe(true);
    expect(isYardQuoteWidgetEnabled("true")).toBe(true);
    expect(isYardQuoteWidgetEnabled("on")).toBe(true);
    expect(isYardQuoteWidgetEnabled("1")).toBe(true);
    expect(isYardQuoteWidgetEnabled("yes")).toBe(true);
    expect(isYardQuoteWidgetEnabled("false")).toBe(false);
    expect(isYardQuoteWidgetEnabled("off")).toBe(false);
    expect(isYardQuoteWidgetEnabled("0")).toBe(false);
    expect(isYardQuoteWidgetEnabled("no")).toBe(false);
  });

  it("rejects non-Jobber hosts", () => {
    expect(parseJobberEmbedSrc("https://example.com/form")).toBeNull();
    expect(parseJobberEmbedSrc("<iframe src='https://evil.example/x'></iframe>")).toBeNull();
  });
});
