import { useState } from "react";
import { Input, Card, IconButton } from "tailwind-joy";
import { MdArrowForward, MdClose, MdSearch } from "react-icons/md";
import { groups, prefix, demoPath, apiPath, type Lang } from "../catalog";
import { descriptions } from "../reference/components";
import "./directory.css";

export default function Directory({ lang, api }: { lang: Lang; api: boolean }) {
  const [query, setQuery] = useState("");
  const t = (english: string, korean: string) =>
    lang === "ko" ? korean : english;
  const placeholder = t("Filter by component name", "컴포넌트 이름으로 찾기");
  const needle = query.toLowerCase().replace(/[\s-]/g, "");
  const sections = groups.map((group) => ({
    title: group[lang],
    items: group.topics
      .flatMap(({ components, label }) =>
        (api ? components : [components[0]]).map((name) => ({
          name,
          related: api ? [] : components.slice(1),
          label: lang === "ko" ? label : "",
        })),
      )
      .filter((item) =>
        [item.name, item.label, ...item.related].some((key) =>
          key.toLowerCase().replace(/[\s-]/g, "").includes(needle),
        ),
      ),
  }));
  const count = sections.reduce((sum, group) => sum + group.items.length, 0);
  return (
    <div className="directory not-content" data-pagefind-ignore>
      <Input
        value={query}
        placeholder={placeholder}
        slotProps={{ input: { "aria-label": placeholder } }}
        onChange={(e) => setQuery(e.target.value)}
        startDecorator={<MdSearch />}
        endDecorator={
          query && (
            <IconButton
              color="neutral"
              variant="plain"
              size="sm"
              onClick={() => setQuery("")}
              aria-label={t("Clear", "지우기")}
            >
              <MdClose />
            </IconButton>
          )
        }
      />
      <div aria-live="polite" className="result-count">
        {count
          ? t(count + (count === 1 ? " result" : " results"), count + "개 결과")
          : t(
              "No match. Try another name.",
              "일치하는 이름이 없습니다. 다른 이름을 입력하세요.",
            )}
      </div>
      {sections.map(
        ({ title, items }) =>
          items.length > 0 && (
            <section key={title}>
              <h2>{title}</h2>
              <div className="directory-grid">
                {items.map(({ name, related }) => (
                  <Card
                    component="a"
                    href={prefix(lang) + (api ? apiPath(name) : demoPath(name))}
                    key={name}
                    className="directory-entry"
                  >
                    <strong>
                      {name}
                      <MdArrowForward aria-hidden />
                    </strong>
                    <p>{descriptions[name][lang]}</p>
                    {related.length > 0 && <small>{related.join(" · ")}</small>}
                  </Card>
                ))}
              </div>
            </section>
          ),
      )}
    </div>
  );
}
