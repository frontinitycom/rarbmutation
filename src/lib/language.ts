import type { Lang } from "@/content/site";

export function languagePath(pathname: string, lang: Lang): string {
  const path = pathname.replace(/^\/de(?=\/|$)/, "").replace(/\/+$/, "") || "/";
  return lang === "de" ? `/de${path === "/" ? "" : path}` : path;
}
