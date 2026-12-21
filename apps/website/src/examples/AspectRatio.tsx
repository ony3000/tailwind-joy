import { AspectRatio } from "tailwind-joy";
import type { Settings } from "../playground/controls";

const landscape = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 280" width="480" height="280">
  <rect width="480" height="280" fill="#ffd4ad"/>
  <circle cx="316" cy="115" r="62" fill="#fff4cd"/>
  <path fill="#779aca" d="M0 196 136 65 256 175 475 80 480 280H0Z"/>
  <path fill="#386da1" d="m0 131 248 82 232-90v157H0Z"/>
  <path fill="#143866" d="m0 259 323-80 157 28v73H0Z"/>
</svg>`;

export default function Example({
  ratio,
  objectFit,
  t,
}: Settings<"AspectRatio">) {
  return (
    <AspectRatio
      ratio={ratio}
      objectFit={objectFit}
      className="w-80 max-w-full overflow-hidden rounded-xl"
    >
      <img
        src={"data:image/svg+xml," + encodeURIComponent(landscape)}
        alt={t("Sunset over blue hills", "푸른 언덕 위의 노을")}
      />
    </AspectRatio>
  );
}
