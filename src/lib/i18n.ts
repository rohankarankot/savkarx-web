export { locales, routing, type Locale } from "@/i18n/routing";
export {
  Link,
  redirect,
  usePathname,
  useRouter,
  getPathname,
} from "@/i18n/navigation";

export const LOCALE_LABELS: Record<"en" | "hi" | "mr", string> = {
  en: "English",
  hi: "हिन्दी",
  mr: "मराठी",
};
