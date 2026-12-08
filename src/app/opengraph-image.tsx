import {
  ogAlt as alt,
  ogContentType as contentType,
  ogSize as size,
  renderOgImage,
} from "@/lib/og-image";

export { alt, contentType, size };

export default function OpengraphImage() {
  return renderOgImage();
}
