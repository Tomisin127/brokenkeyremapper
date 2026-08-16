// Easy-to-edit site constants. Replace these with real values anytime.

export const GUMROAD_URL = "https://gumroad.com/l/brokenkeyremapper-pro";

export const PRO_PRICE_LABEL = "$9.99";
export const PRO_VERSION = "v2.2";

import v10Asset from "@/assets/bkr-v10.exe.asset.json";
import v11Asset from "@/assets/bkr-v11.exe.asset.json";

// The Vite dev server / preview does not serve the CDN asset path, so resolve
// downloads against the published origin to keep them working everywhere.
const ASSET_ORIGIN = "https://brokenkeyremapper.lovable.app";

const assetUrl = (path: string) =>
  typeof window !== "undefined" && window.location.hostname.endsWith("lovable.app") && !window.location.hostname.startsWith("id-preview")
    ? path
    : `${ASSET_ORIGIN}${path}`;

export const DOWNLOAD_V11 = assetUrl(v11Asset.url);
export const DOWNLOAD_V10 = assetUrl(v10Asset.url);

export const SUPPORT_EMAIL = "paul.raimi.pr@gmail.com";

export const NODE_DOWNLOAD_URL = "https://nodejs.org/en/download";
