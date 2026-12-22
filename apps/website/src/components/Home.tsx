import { useState } from "react";
import {
  Button,
  Card,
  Checkbox,
  Link,
  Option,
  Select,
  Sheet,
  Switch,
} from "tailwind-joy";
import {
  MdAdd,
  MdArrowForward,
  MdCheck,
  MdOutlineCode,
  MdOutlinePalette,
  MdOutlineWidgets,
} from "react-icons/md";
import "./home.css";

const variants = ["solid", "soft", "outlined", "plain"] as const;

export default function Home({ ko }: { ko: boolean }) {
  const t = (en: string, korean: string) => (ko ? korean : en);
  const base = ko ? "/ko/docs" : "/docs";
  const [variant, setVariant] = useState<(typeof variants)[number]>("solid");
  const [added, setAdded] = useState(false);
  const [email, setEmail] = useState(true);
  const [comments, setComments] = useState(false);
  const features = [
    {
      Icon: MdOutlineWidgets,
      title: t("Compose with React 19", "React 19로 조합하기"),
      detail: t(
        "Combine buttons, inputs and dialogs. TypeScript checks the props as you work.",
        "버튼과 입력 필드, 대화상자를 조합하세요. TypeScript로 각 컴포넌트의 속성을 확인할 수 있습니다.",
      ),
      path: "/getting-started/usage/",
    },
    {
      Icon: MdOutlineCode,
      title: t("Style with utilities", "유틸리티로 스타일 지정"),
      detail: t(
        "Use className for the root and slotProps for the elements inside it.",
        "루트에는 className을, 내부 요소에는 slotProps를 사용해 원하는 스타일을 적용하세요.",
      ),
      path: "/getting-started/styling/",
    },
    {
      Icon: MdOutlinePalette,
      title: t("Theme with CSS variables", "CSS 변수로 테마 설정"),
      detail: t(
        "Set colors and radii in your stylesheet. Choose the font that fits your app.",
        "스타일시트에서 색과 모서리 반경을 정하고 앱에 어울리는 글꼴을 선택하세요.",
      ),
      path: "/getting-started/theming/",
    },
  ];
  return (
    <div className="home not-content">
      <section className="intro">
        <div className="pitch">
          <h1 id="_top" data-page-title translate="no">
            Tailwind <span>Joy</span>
          </h1>
          <p>
            {t(
              "Build with 79 React components that bring Joy UI’s look and behavior to Tailwind CSS.",
              "Joy UI의 디자인과 동작을 담은 79개의 React 컴포넌트를 Tailwind CSS로 꾸며보세요.",
            )}
          </p>
          <div className="calls">
            <Button
              component="a"
              href={base + "/getting-started/installation/"}
              endDecorator={<MdArrowForward />}
            >
              {t("Get started", "시작하기")}
            </Button>
            <Button
              component="a"
              href={base + "/components/"}
              variant="outlined"
              color="neutral"
            >
              {t("Browse components", "컴포넌트 보기")}
            </Button>
          </div>
        </div>
        <div className="stage">
          <Card className="sample" data-pagefind-ignore>
            <div className="stage-title">
              <a href={base + "/components/button/"}>Button</a>
              <code>variant</code>
            </div>
            <div className="stage-control">
              <Button
                variant={variant}
                startDecorator={added ? <MdCheck /> : <MdAdd />}
                onClick={() => setAdded(!added)}
                aria-pressed={added}
                className="min-w-28"
              >
                {added ? t("Added", "추가됨") : t("Add", "추가하기")}
              </Button>
            </div>
            <div
              className="variants"
              role="radiogroup"
              aria-label="Button variant"
            >
              {variants.map((choice) => (
                <label key={choice}>
                  <input
                    type="radio"
                    name="variant"
                    className="sr-only"
                    checked={variant === choice}
                    value={choice}
                    onChange={() => setVariant(choice)}
                  />
                  <span>{choice}</span>
                </label>
              ))}
            </div>
            <code className="stage-code" aria-live="polite">
              &lt;<b>Button</b> variant=<em>"{variant}"</em>&gt;…&lt;/
              <b>Button</b>&gt;
            </code>
          </Card>
        </div>
      </section>
      <section className="features" aria-label={t("Features", "주요 특징")}>
        {features.map(({ title, Icon, path, detail }) => (
          <a href={base + path} key={path}>
            <Icon aria-hidden />
            <h2>
              {title}
              <MdArrowForward aria-hidden />
            </h2>
            <p>{detail}</p>
          </a>
        ))}
      </section>
      <Sheet className="try-it" component="section">
        <div>
          <h2>{t("Build a settings panel", "설정 패널 만들기")}</h2>
          <p>
            {t(
              "Try the switch to enable email delivery. Pick a schedule and choose what to include.",
              "스위치로 이메일을 켜고 알림을 받을 주기와 내용을 선택해 보세요.",
            )}
          </p>
          <div className="quick-links">
            {["Switch", "Select", "Checkbox"].map((name) => (
              <Link
                href={base + "/components/" + name.toLowerCase() + "/"}
                key={name}
                endDecorator={<MdArrowForward />}
              >
                {name}
              </Link>
            ))}
          </div>
        </div>
        <Card className="preferences">
          <label>
            {t("Email updates", "이메일 알림")}
            <Switch
              checked={email}
              onChange={(e) => setEmail(e.target.checked)}
            />
          </label>
          <Select
            aria-label={t("Frequency", "알림 주기")}
            defaultValue="week"
            disabled={!email}
          >
            <Option value="day">{t("Every day", "매일")}</Option>
            <Option value="week">{t("Every week", "매주")}</Option>
            <Option value="month">{t("Every month", "매월")}</Option>
          </Select>
          <Checkbox
            disabled={!email}
            defaultChecked
            label={t("Project activity", "프로젝트 활동")}
          />
          <Checkbox
            disabled={!email}
            checked={comments}
            onChange={(e) => setComments(e.target.checked)}
            label={t("New comments", "새 댓글")}
          />
        </Card>
      </Sheet>
      <div className="home-links">
        <a href={base + "/getting-started/migration-from-joy-ui/"}>
          {t("Migrate from Joy UI", "Joy UI에서 이전")}
        </a>
        <a href={base + "/getting-started/migration/"}>
          {t("Migration from 0.7.0", "0.7.0에서 최신 버전으로 이전")}
        </a>
        <a href={base + "/apis/"}>{t("API reference", "API 문서")}</a>
        <a href="https://github.com/ony3000/tailwind-joy">GitHub ↗</a>
      </div>
    </div>
  );
}
