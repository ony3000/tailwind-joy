import { useState } from "react";
import { Breadcrumbs, Link, Typography } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  separator,
  size,
  t,
}: Settings<"Breadcrumbs">) {
  const [depth, setDepth] = useState(2);
  const path = [t("Home", "홈"), t("Library", "자료실"), t("Books", "도서")];
  return (
    <div className="flex flex-col items-center gap-2">
      <Breadcrumbs
        aria-label={t("Breadcrumbs", "탐색 경로")}
        separator={separator}
        size={size}
      >
        {path.slice(0, depth).map((item, index) => (
          <Link component="button" key={item} onClick={() => setDepth(index)}>
            {item}
          </Link>
        ))}
        <Typography aria-current="page">{path[depth]}</Typography>
      </Breadcrumbs>
      {depth < 2 && (
        <Link component="button" onClick={() => setDepth(depth + 1)}>
          {path[depth + 1]} →
        </Link>
      )}
    </div>
  );
}
