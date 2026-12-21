---
title: 슬롯
description: slotProps로 내부 요소를 꾸미고 상태를 읽거나 슬롯 요소를 교체합니다.
---

슬롯은 컴포넌트 내부에 이름이 붙은 영역입니다. API 문서의 **슬롯**에서 사용할 수 있는 이름과 기본 요소를 확인하세요. 예를 들어 [Checkbox](/ko/docs/apis/checkbox/#slot-list)는 root, checkbox, action, input, label을 제공합니다.

## 요소에 속성 전달

고정 속성에는 객체를, 컴포넌트의 상태에 따라 달라지는 스타일에는 콜백을 사용합니다. 아래 예제는 선택하면 레이블이 굵어집니다.

```tsx
import { Checkbox, type CheckboxProps } from "tailwind-joy";

const options: CheckboxProps = {
  label: "소식 받기",
  slotProps: {
    input: { "aria-describedby": "frequency" },
    label: ({ checked }) => ({
      className: checked ? "font-bold" : "font-normal",
    }),
  },
};

export function Updates() {
  return (
    <div>
      <Checkbox {...options} />
      <p id="frequency">일주일에 최대 한 번 보냅니다.</p>
    </div>
  );
}
```

## 요소 바꾸기

- [Sheet](/ko/docs/apis/sheet/)에 `component="section"`을 지정하면 기본 스타일을 유지하면서 루트 태그를 바꿀 수 있습니다.
- Button에 `slotProps={{ startDecorator: { component: "strong" } }}`를 지정하면 앞쪽 장식의 태그만 바뀝니다.
- `slots`로 슬롯을 교체하면 기본 클래스가 빠지므로 직접 스타일을 지정합니다.

```tsx
import { Button } from "tailwind-joy";

export function Add() {
  return (
    <Button
      startDecorator="+"
      slots={{ startDecorator: "span" }}
      slotProps={{
        startDecorator: { "aria-hidden": true, className: "me-2 text-lg" },
      }}
    >
      추가
    </Button>
  );
}
```

React 컴포넌트로 교체할 때는 전달받은 ref, 이벤트 처리기, className, style, ARIA 속성을 실제 요소에 연결하세요. `ownerState`는 컴포넌트에서 사용한 뒤 DOM에 펼쳐 전달할 속성에서 제외합니다. 키보드로도 조작할 수 있는지 확인하세요.
