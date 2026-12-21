---
title: 기본 사용법
description: 컴포넌트를 가져오고 속성 타입과 이벤트, HTML 요소를 지정합니다.
---

## 속성과 상태

앱이 값을 관리한다면 `value`와 `onChange`를 함께 사용합니다. 초기값만 지정할 때는 `defaultValue`를 사용합니다. 체크박스와 스위치는 `checked` 또는 `defaultChecked`를 받습니다. 같은 필드를 사용하다가 제어 방식과 비제어 방식을 전환하지 마세요.

```tsx
import { useState } from "react";
import { Button, Input, type ButtonProps } from "tailwind-joy";

const save = { size: "sm", variant: "solid" } satisfies ButtonProps;

export function Profile() {
  const [name, setName] = useState("");
  return (
    <form className="flex gap-2">
      <Input
        value={name}
        name="displayName"
        onChange={(event) => setName(event.target.value)}
        slotProps={{ input: { "aria-label": "표시 이름" } }}
      />
      <Button {...save} type="submit" disabled={!name.trim()}>
        저장
      </Button>
    </form>
  );
}
```

이벤트 인자는 컴포넌트마다 다릅니다. [Input](/ko/docs/apis/input/#onChange)은 입력 요소의 이벤트를 전달합니다. [Select](/ko/docs/apis/select/#onChange)는 두 번째 인자로 선택값을 전달합니다.

## HTML

일반 HTML 속성과 `data-*`, ARIA 이름, 이벤트 처리기는 동작할 요소에 지정합니다. 복합 컴포넌트라면 슬롯을 확인하세요. 위 예제의 루트는 `div`이므로 실제 입력 요소의 접근 가능한 이름은 `slotProps.input`으로 전달합니다.

`component`를 지원하는 컴포넌트에서는 HTML 요소를 바꿀 수 있습니다. 아래 예제는 동일한 컴포넌트를 내보내는 `tailwind-joy/components` 경로를 사용합니다.

```tsx
import { Button, type ButtonProps } from "tailwind-joy/components";

const docs = {
  component: "a",
  href: "/ko/docs/getting-started/overview/",
  target: "_blank",
  rel: "noreferrer",
} satisfies ButtonProps<"a">;

export function DocsLink() {
  return <Button {...docs}>문서</Button>;
}
```

폼 안에서 제출 이외의 동작에는 `type="button"`을 지정합니다. 페이지 이동에는 링크를 사용하세요. 사용자 정의 컴포넌트에서는 전달받은 속성과 ref를 실제 요소로 연결해야 합니다.

## Ref와 조합

일반적으로 ref는 루트 요소를 가리킵니다. [Select](/ko/docs/apis/select/#action)의 내부 버튼에 포커스를 주려면 `action.current?.focusVisible()`을 사용합니다. [Input](/ko/docs/apis/input/)에는 `slotProps.input.ref`로 실제 입력 요소의 ref를 전달합니다.

[Tabs](/ko/docs/components/tabs/)와 [Menu](/ko/docs/components/menu/)는 React 컨텍스트로 자식과 상태를 공유합니다. 관련 컴포넌트는 같은 React 트리에 두세요. Astro에서는 예제 전체를 하나의 React 아일랜드로 구성합니다.
