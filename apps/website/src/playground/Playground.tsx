import { lazy, Suspense, useId, useState, type ComponentType } from "react";
import { Button, Checkbox, IconButton, Tooltip } from "tailwind-joy";
import { MdCheck, MdCode, MdContentCopy, MdRefresh } from "react-icons/md";
import { type Controls, initialValues } from "./controls";
import { exampleSource } from "./source";
import "./playground.css";

const Code = lazy(() => import("./Code"));
const examples = import.meta.glob<{ default: ComponentType }>(
  "/src/examples/*.tsx",
);
const previews = Object.fromEntries(
  Object.entries(examples).map(([path, loader]) => [path, lazy(loader)]),
);

interface Props {
  path: string;
  options: Controls;
  source: string;
  ko: boolean;
}

export default function Playground({ path, options, source, ko }: Props) {
  const Preview = previews[path];
  const t = (en: string, korean: string) => (ko ? korean : en);
  const [values, setValues] = useState(() => initialValues(options));
  const [checked, setChecked] = useState<boolean>();
  const [revision, setRevision] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const [copy, setCopy] = useState<"idle" | "done" | "error">("idle");
  const codeId = useId();
  // A checkbox can change after mount. Copy its live state without mutating
  // the uncontrolled input's defaultChecked prop.
  const current =
    checked === undefined ? values : { ...values, defaultChecked: checked };
  const code = exampleSource(source, current);
  const props = Object.fromEntries(
    Object.entries(values).filter(([, value]) => value !== null),
  );
  const reset = t("Reset example", "예제 초기화");

  function change(key: string, value: string | number | boolean | null) {
    setValues({ ...values, [key]: value });
    setCopy("idle");
    if (key.startsWith("default") || key === "multiple") {
      setChecked(undefined);
      setRevision(revision + 1);
    }
  }

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(code);
      setCopy("done");
    } catch {
      setShowCode(true);
      setCopy("error");
    }
  }

  return (
    <section
      className="playground not-content"
      aria-label={t("Interactive example", "실행 예제")}
      data-pagefind-ignore
    >
      <div
        className="preview"
        onChange={(event) => {
          const field = event.target;
          if (
            "defaultChecked" in values &&
            field instanceof HTMLInputElement &&
            field.type === "checkbox"
          ) {
            setChecked(field.checked);
            setCopy("idle");
          }
        }}
      >
        <Suspense
          fallback={<span role="status">{t("Loading…", "불러오는 중…")}</span>}
        >
          <Preview key={revision} {...{ ...props, t }} />
        </Suspense>
      </div>
      <div className="controls" role="group" aria-label={t("Settings", "설정")}>
        {Object.entries(options).map(([name, choices]) =>
          typeof choices === "boolean" ? (
            <Checkbox
              key={name}
              size="sm"
              label={<code>{name}</code>}
              checked={Boolean(current[name])}
              onChange={(event) => change(name, event.target.checked)}
            />
          ) : (
            <label key={name}>
              <code>{name}</code>
              <select
                value={String(values[name])}
                onChange={(event) =>
                  change(name, choices[event.currentTarget.selectedIndex])
                }
              >
                {choices.map((item) => (
                  <option key={String(item)} value={String(item)}>
                    {item ?? t("Default", "기본값")}
                  </option>
                ))}
              </select>
            </label>
          ),
        )}
      </div>
      <div className="toolbar">
        <Button
          size="sm"
          color="neutral"
          variant="plain"
          startDecorator={<MdCode />}
          aria-expanded={showCode}
          aria-controls={codeId}
          onClick={() => setShowCode(!showCode)}
        >
          {showCode ? t("Hide code", "코드 닫기") : t("Show code", "코드 보기")}
        </Button>
        <div className="grow" />
        <Tooltip title={reset}>
          <IconButton
            size="sm"
            color="neutral"
            variant="plain"
            aria-label={reset}
            onClick={() => {
              setValues(initialValues(options));
              setChecked(undefined);
              setRevision(revision + 1);
              setCopy("idle");
            }}
          >
            <MdRefresh />
          </IconButton>
        </Tooltip>
        <Button
          size="sm"
          variant="soft"
          onClick={copyExample}
          startDecorator={copy === "done" ? <MdCheck /> : <MdContentCopy />}
        >
          <span aria-live="polite">
            {copy === "done" ? t("Copied", "복사됨") : t("Copy", "복사")}
          </span>
        </Button>
      </div>
      {copy === "error" && (
        <p role="alert">
          {t(
            "Select and copy the code below.",
            "아래 코드를 선택해 직접 복사하세요.",
          )}
        </p>
      )}
      <pre tabIndex={0} id={codeId} hidden={!showCode}>
        {showCode && (
          <Suspense fallback={<code>{code}</code>}>
            <Code code={code} />
          </Suspense>
        )}
      </pre>
    </section>
  );
}
