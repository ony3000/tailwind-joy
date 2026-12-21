---
title: 스타일과 레이아웃
description: className으로 루트 스타일을 바꾸고 Tailwind CSS와 반응형 레이아웃 속성을 조합합니다.
---

## 컴포넌트 스타일

먼저 `variant`, `size`, `color`로 기본 모양을 선택합니다. 한 곳에서만 루트 스타일을 바꿀 때는 `className`에 Tailwind 유틸리티를 추가합니다. 유틸리티는 컴포넌트의 기본 스타일보다 우선합니다.

```tsx
import { Button, Stack } from "tailwind-joy";

export function Actions() {
  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
      <Button className="rounded-full px-6">만들기</Button>
      <Button variant="outlined" className="rounded-full">
        취소
      </Button>
    </Stack>
  );
}
```

Tailwind가 빌드할 때 찾을 수 있도록 클래스 이름을 완전한 형태로 작성합니다. 예를 들어 색상 이름을 이어 붙이는 대신 `active ? "bg-blue-600" : "bg-slate-600"`처럼 선택합니다.

## 반응형 레이아웃

위 [Stack](/ko/docs/components/stack/)은 간격이 16px이고 화면 너비가 900px 이상일 때 가로로 배치됩니다. 숫자로 지정한 간격은 1단위가 8px입니다. [Grid](/ko/docs/components/grid/)의 크기와 간격에도 반응형 값을 지정할 수 있습니다.

| 키  | 최소 너비 |
| --- | --------- |
| xs  | 0px       |
| sm  | 600px     |
| md  | 900px     |
| lg  | 1200px    |
| xl  | 1536px    |

이 키는 컴포넌트 속성에 적용됩니다. `md:` 같은 Tailwind 변형은 앱의 설정을 따릅니다. 정확히 같은 지점에서 바꾸려면 `min-[900px]:`를 사용하세요.

## 적용 위치

내부 요소에는 [slotProps](/ko/docs/getting-started/slots/)를 사용하고 공통 색상은 [CSS 변수](/ko/docs/getting-started/theming/)로 설정합니다. `sx`와 `p={2}` 같은 범용 시스템 속성은 `className="p-[16px]"` 형태의 유틸리티로 바꿉니다.
