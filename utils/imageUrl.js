export const normalizeImageUrl = (url) => {
  if (!url || typeof url !== "string") return null;
  let normalized = url.trim();
  if (!normalized) return null;

  const driveMatch = normalized.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch?.[1]) {
    return `https://drive.google.com/uc?export=view&id=${driveMatch[1]}`;
  }

  if (normalized.startsWith("http://")) {
    normalized = `https://${normalized.slice(7)}`;
  }

  return normalized;
};

/** Pixel widths passed to CDNs that support `w=` — keep in sync with prefetch helpers below. */
export const IMAGE_WIDTH_CARD = 480;
export const IMAGE_WIDTH_HERO = 720;

/**
 * Request a smaller pixel width for remote hosts that support it (faster loads on lists).
 * Safe no-op for URLs we don't recognize.
 */
export const optimizeImageUrl = (url, maxWidth = 900) => {
  const normalized = normalizeImageUrl(url);
  if (!normalized) return null;

  try {
    const u = new URL(normalized);
    if (u.hostname === "images.unsplash.com" || u.hostname.endsWith(".unsplash.com")) {
      u.searchParams.set("auto", "format");
      u.searchParams.set("fit", "crop");
      u.searchParams.set("w", String(Math.min(maxWidth, 1600)));
      u.searchParams.set("q", "68");
      return u.toString();
    }
  } catch {
    return normalized;
  }

  return normalized;
};

/** Prefetch URLs must match `optimizeImageUrl` widths used by list + hero views or cache will miss. */
export const collectRestaurantImagePrefetchUrls = (restaurants = []) => {
  const urls = new Set();
  for (const r of restaurants) {
    const raw = normalizeImageUrl(r?.image);
    if (!raw) continue;
    const uri = optimizeImageUrl(raw, IMAGE_WIDTH_CARD);
    if (uri) urls.add(uri);
  }
  for (const r of restaurants.slice(0, 6)) {
    const raw = normalizeImageUrl(r?.image);
    if (!raw) continue;
    const uri = optimizeImageUrl(raw, IMAGE_WIDTH_HERO);
    if (uri) urls.add(uri);
  }
  return [...urls];
};
