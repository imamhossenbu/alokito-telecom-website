
/**
 * The customer app's own update file. The app reads it to find its latest
 * APK, and this site reads it so the download buttons, version and size
 * always match the newest release without a redeploy.
 */
const CONFIG_URL =
  "https://raw.githubusercontent.com/imamhossenbu/drive-offer-customer-app/main/app-config.json";

export type AppRelease = {
  version: string;
  sizeMb: number;
  downloadUrl: string;
  downloadUrlV7a: string;
  releaseNotes: string;
};

export type Support = {
  phone: string;
  whatsapp: string;
  telegram: string;
};

export type SiteConfig = {
  customer: AppRelease;
  support: Support;
  webAppUrl: string;
};

// Used when GitHub can't be reached, so the page still renders with the
// release that was current when this site was built.
const FALLBACK: SiteConfig = {
  customer: {
    version: "1.1.5",
    sizeMb: 20,
    downloadUrl:
      "https://github.com/imamhossenbu/drive-offer-customer-app/releases/download/v1.1.5/drive-offer-customer.apk",
    downloadUrlV7a:
      "https://github.com/imamhossenbu/drive-offer-customer-app/releases/download/v1.1.5/drive-offer-customer-v7a.apk",
    releaseNotes: "",
  },
  support: {
    phone: "01854747202",
    whatsapp: "8801854747202",
    telegram: "alokito_telecom",
  },
  webAppUrl: "https://alokito-telecom-backend-sqgt.onrender.com/customer/",
};

type RawConfig = {
  apiBaseUrl?: string;
  customer?: {
    latestVersion?: string;
    sizeMb?: number;
    downloadUrl?: string;
    downloadUrlV7a?: string;
    releaseNotes?: string;
  };
  support?: { phone?: string; whatsapp?: string; telegram?: string };
};

/** The API base is ".../api/v1"; the web build of the app is served at "/customer/" on the same host. */
function webAppFrom(apiBaseUrl: string | undefined) {
  if (!apiBaseUrl) return FALLBACK.webAppUrl;
  try {
    return new URL("/customer/", apiBaseUrl).toString();
  } catch {
    return FALLBACK.webAppUrl;
  }
}

export async function getSiteConfig(): Promise<SiteConfig> {
  // Runs once at build time (static export); the daily Pages rebuild keeps it fresh.
  try {
    const res = await fetch(CONFIG_URL);
    if (!res.ok) return FALLBACK;
    const raw = (await res.json()) as RawConfig;
    const c = raw.customer ?? {};
    const s = raw.support ?? {};

    return {
      customer: {
        version: c.latestVersion || FALLBACK.customer.version,
        sizeMb: c.sizeMb || FALLBACK.customer.sizeMb,
        downloadUrl: c.downloadUrl || FALLBACK.customer.downloadUrl,
        downloadUrlV7a: c.downloadUrlV7a || FALLBACK.customer.downloadUrlV7a,
        releaseNotes: c.releaseNotes || "",
      },
      // The config leaves support fields empty today; fall back to the
      // helpline the app and the old download page already show.
      support: {
        phone: s.phone || FALLBACK.support.phone,
        whatsapp: s.whatsapp || FALLBACK.support.whatsapp,
        telegram: s.telegram || FALLBACK.support.telegram,
      },
      webAppUrl: webAppFrom(raw.apiBaseUrl),
    };
  } catch {
    return FALLBACK;
  }
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** "1.1.5" -> "১.১.৫" */
export function toBanglaDigits(value: string | number) {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}
