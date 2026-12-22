---
title: 0.7.0에서 최신 버전으로 이전
description: React 18용 0.7.0에서 React 19와 Tailwind CSS 4를 사용하는 최신 버전으로 이전합니다.
---

Tailwind Joy 0.7.0에서 최신 버전으로 이전하려면 React와 스타일 설정을 함께 업데이트합니다. 기존 컴포넌트 가져오기 경로는 유지할 수 있습니다.

앱에서 `@mui/joy`를 사용한다면 [Joy UI에서 이전](/ko/docs/getting-started/migration-from-joy-ui/)을 따르세요.

## 의존성

React와 React DOM을 함께 19로 올리고 Tailwind Joy와 Tailwind CSS를 갱신합니다.

```sh
pnpm add react@19 react-dom@19 tailwind-joy@latest
pnpm add -D tailwindcss@4 @types/react@19 @types/react-dom@19
```

[설치 가이드](/ko/docs/getting-started/installation/)에서 Tailwind CSS 4 통합 설정을 확인하세요.

## CSS

`tailwind-joy/tw-extension`에서 가져오던 `tjTheme`과 `tjPlugin` 설정을 제거합니다. content 설정에 추가한 safelist 경로도 제거하세요.

**기존 스타일시트**

```css
@import "tailwindcss";
@import "tailwind-joy/theme-extension.css";
@source "../node_modules/tailwind-joy/dist/safelist.js";
```

**새 스타일시트**

```css
@import "tailwindcss";
@import "tailwind-joy/styles.css";
```

공통 설정은 [CSS 변수](/ko/docs/getting-started/theming/)로 이전합니다. 앱의 글꼴과 전역 스타일도 확인하세요.

## 반응형 레이아웃

기본 중단점은 Tailwind CSS 4를 따릅니다. 브라우저의 초기 글꼴 크기가 16px이면 `md`는 768px부터 적용됩니다. Joy UI의 기존 전환 너비를 유지하려면 [사용자 정의 중단점 설정](/ko/docs/getting-started/styling/)에 따라 생성한 CSS와 `BreakpointProvider`를 연결하고 예제의 `@theme`을 다음과 같이 바꾸세요.

```css
@theme {
  --breakpoint-*: initial;
  --breakpoint-xs: 0px;
  --breakpoint-sm: 600px;
  --breakpoint-md: 900px;
  --breakpoint-lg: 1200px;
  --breakpoint-xl: 1536px;
}
```

초기화한 뒤에는 다시 선언한 키만 남습니다. 배열에 새 키가 들어가면 순서가 달라집니다. 특히 `Stack`에서 객체와 배열을 섞어 쓸 때 배열은 전체 중단점을 따릅니다. 같은 시점에 방향과 간격을 바꾸려면 두 속성 모두 객체로 키를 명시하세요.

## 모듈

패키지는 ES 모듈을 제공합니다. CommonJS 호출을 import로 바꿉니다. 기존 `tailwind-joy/components` 경로의 `import`는 그대로 사용할 수 있습니다.

```diff
-const { Button } = require("tailwind-joy/components");
+import { Button } from "tailwind-joy";
```

## 아이콘

`IconAdapter`와 `tailwind-joy/utils`의 `iconClass()` 사용을 제거하세요. 내부 아이콘은 내보내지 않습니다. 앱에서 쓸 아이콘 패키지를 직접 설치합니다. 예를 들어 `pnpm add react-icons`를 실행합니다.

**기존 아이콘 도우미**

```tsx
import { Button } from "tailwind-joy/components";
import { iconClass } from "tailwind-joy/utils";
import { MdAdd } from "react-icons/md";

<Button startDecorator={<MdAdd className={iconClass()} />}>추가</Button>;
```

**새 장식 요소**

```tsx
import { Button } from "tailwind-joy";
import { MdAdd } from "react-icons/md";

export function AddButton() {
  return <Button startDecorator={<MdAdd aria-hidden="true" />}>추가</Button>;
}
```

## 동작 확인

`sx`와 범용 시스템 속성을 유틸리티 클래스로 바꿉니다. [API 문서](/ko/docs/apis/)에서 컴포넌트 고유 속성을 확인하세요. 이전을 마치기 전에 밝은 테마와 어두운 테마에서 레이블 연결, 키보드 포커스, 포털에 열린 메뉴를 확인합니다.
