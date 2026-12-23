---
title: 테마와 다크 모드
description: CSS 변수와 글꼴을 설정하고 포털의 팝업에도 같은 다크 모드를 적용합니다.
---

## CSS 변수

두 스타일시트를 가져온 다음 CSS 변수를 설정합니다. 바꾸려는 상태에 맞는 변수부터 선택하세요. 다음 예제는 primary 색상의 solid 컴포넌트와 작은 모서리 반경을 변경합니다.

```css
@import "tailwindcss";
@import "tailwind-joy/styles.css";

:root {
  --joy-palette-primary-solidBg: #6542ca;
  --joy-palette-primary-solidHoverBg: #5234a8;
  --joy-radius-sm: 4px;
}

:root[data-joy-color-scheme="dark"] {
  --joy-palette-primary-solidBg: #5e42bc;
}
```

일부 영역에만 적용하려면 감싸는 요소에서 변수를 정의합니다. 두 테마 모두에서 포인터를 올렸을 때, 누를 때, 비활성 상태, 키보드 포커스를 확인합니다. 글꼴과 폰트 파일은 앱에서 선택하고 불러옵니다.

## 다크 모드

기본값은 밝은 테마입니다. 클라이언트에서 `<html>`의 `data-joy-color-scheme`을 설정합니다. 이미 `dark` 클래스를 사용하는 앱은 같은 요소에서 그 클래스를 전환해도 됩니다. 두 방식 중 하나로 상태를 관리하세요.

```ts
export function setDarkMode(enabled: boolean) {
  document.documentElement.dataset.joyColorScheme = enabled ? "dark" : "light";
}
```

화면이 깜빡이지 않도록 저장한 설정을 첫 화면이 그려지기 전에 적용하세요. 서버에서 사용자 설정을 알 수 있다면 서버 렌더링 시 초기 속성을 넣습니다.

## 포털

[Select](/ko/docs/components/select/)의 선택 목록이나 [Modal](/ko/docs/components/modal/)은 `body` 아래에 렌더링될 수 있습니다. 특정 영역에서만 정의한 변수는 포털까지 전달되지 않습니다. 공통 변수와 테마를 `html`에 적용한 뒤 팝업을 열어 글자, 배경, 포커스의 대비를 확인하세요.
