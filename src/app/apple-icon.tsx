import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Misma H de icon.svg. Hex copiados de tailwind.config.ts.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FF0000" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M14 14h14v3h-3v13.5h14V17h-3v-3h14v3h-3v30h3v3H36v-3h3V33.5H25V47h3v3H14v-3h3V17h-3z" fill="#FFFFFF" />
        </svg>
      </div>
    ),
    size,
  );
}
