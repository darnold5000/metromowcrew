import { notFound, redirect } from "next/navigation";
import { isQuoteFormPublic } from "@/config/jobber";
import { siteConfig } from "@/config/site";

export default function RequestEstimateRedirectPage() {
  if (!isQuoteFormPublic()) notFound();
  redirect(siteConfig.quoteHref);
}
