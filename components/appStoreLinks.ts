import type { Language } from "@/components/LanguageContext";

const US_APP_STORE_URL = "https://apps.apple.com/us/app/pace-flow/id6756962228";
const CN_APP_STORE_URL = "https://apps.apple.com/cn/app/pace-flow/id6756962228";

export function getAppStoreUrl(language: Language) {
    return language === "en" ? US_APP_STORE_URL : CN_APP_STORE_URL;
}
