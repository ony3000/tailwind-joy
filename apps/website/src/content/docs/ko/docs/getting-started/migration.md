---
title: 0.7.0에서 최신 버전으로 이전
description: React 18용 0.7.0에서 React 19와 Tailwind CSS 4를 사용하는 최신 버전으로 이전합니다.
---

Tailwind Joy 0.7.0에서 최신 버전으로 이전하려면 React와 스타일 설정을 함께 업데이트합니다. 기존 컴포넌트 가져오기 경로는 유지할 수 있습니다.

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
