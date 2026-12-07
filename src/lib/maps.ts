export type MapsMode = "search" | "dir";

export function buildMapsUrl(
  lat: number,
  lng: number,
  mode: MapsMode = "dir",
): string {
  if (mode === "search") {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

export function openNativeMaps(
  lat: number,
  lng: number,
  mode: MapsMode = "dir",
): void {
  const url = buildMapsUrl(lat, lng, mode);
  window.open(url, "_blank", "noopener,noreferrer");
}
