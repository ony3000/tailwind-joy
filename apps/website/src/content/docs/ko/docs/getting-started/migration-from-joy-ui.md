---
title: Joy UI에서 이전
description: React 앱에서 @mui/joy를 Tailwind Joy로 한 번에 교체하거나 단계적으로 옮깁니다. 스타일, 폼 동작과 반응형 중단점을 확인합니다.
---

앱에서 `@mui/joy`를 사용한다면 이 가이드를 따르세요. 이미 Tailwind Joy 0.7.0을 사용 중이라면 [0.7.0에서 최신 버전으로 이전](/ko/docs/getting-started/migration/)을 참조하세요.

이 가이드는 [Joy UI 5.0.0-beta.49](https://github.com/mui/material-ui/tree/f26f8aa4381493c58d296e5ce997343b064985a7/packages/mui-joy)를 기준으로 설명합니다. [컴포넌트 API](/ko/docs/apis/)가 같으면 상태와 이벤트 처리 코드를 유지할 수 있습니다. 먼저 한 화면에 아래 변경을 적용해 보고, [일괄 이전](#일괄-이전)과 [단계적 이전](#단계적-이전) 중 앱에 맞는 절차를 선택하세요.

## 앱 준비

React와 React DOM은 19 버전을 사용합니다. [설치 가이드](/ko/docs/getting-started/installation/)에 따라 Tailwind CSS 4를 설정한 뒤 Tailwind Joy를 설치하세요. Joy UI를 사용하는 코드가 남아 있는 동안은 기존 패키지를 유지합니다.

```sh
pnpm add tailwind-joy
```

앱 진입점에서 아래 스타일시트를 한 번 불러오세요. 이미 Tailwind CSS를 불러오고 있다면 두 번째 줄만 추가합니다.

```css title="src/index.css"
@import "tailwindcss";
@import "tailwind-joy/styles.css";
```

Tailwind의 Preflight는 문서 전체에 적용됩니다. CSS를 불러온 직후 기존 화면의 폼, 제목, 목록이 달라졌는지 확인하세요. 글꼴은 앱의 기존 설정을 유지합니다.

## 가져오기 경로와 스타일 변경

개별 파일에서 가져오던 컴포넌트도 아래처럼 중괄호 안에 이름을 지정해 가져옵니다. `tailwind-joy`와 `tailwind-joy/components`는 같은 컴포넌트와 속성 타입을 제공합니다.

```diff
-import Button, { type ButtonProps } from "@mui/joy/Button";
-import { Checkbox } from "@mui/joy";
+import { Button, Checkbox, type ButtonProps } from "tailwind-joy";
```

`variant`, `color`, `size` 같은 컴포넌트 속성은 유지합니다. `sx`와 `p`, `mt` 같은 MUI System 속성은 `className`으로 옮깁니다. Joy의 기본 간격에서 `p: 2`는 16px입니다. Tailwind의 `p-2`는 간격을 계산하는 기준이 다릅니다.

```diff
 <Checkbox
   label="주간 요약"
-  sx={{ p: 2 }}
-  slotProps={{ label: { sx: { fontWeight: 700 } } }}
+  className="p-[16px]"
+  slotProps={{ label: { className: "font-bold" } }}
 />
```

내부 요소는 [slotProps](/ko/docs/getting-started/slots/)로 꾸밉니다. 콜백에서 현재 상태를 읽을 수 있습니다. 아래 예제에서는 앱이 선택 상태를 관리하며, 체크박스를 선택하면 레이블이 굵어집니다.

```tsx title="src/WeeklySummary.tsx"
import { useState } from "react";
import { Checkbox } from "tailwind-joy";

export default function WeeklySummary() {
  const [enabled, setEnabled] = useState(false);

  return (
    <Checkbox
      label="주간 요약"
      checked={enabled}
      onChange={(event) => setEnabled(event.target.checked)}
      className="p-[16px]"
      slotProps={{
        label: ({ checked }) => ({
          className: checked ? "font-bold" : "font-normal",
        }),
      }}
    />
  );
}
```

### 공통 스타일 교체

- `styled("div")({ display: "flex", gap: 16 })`로 만든 요소는 `<div className="flex gap-[16px]">`로 바꿉니다. 반복되는 스타일은 앱의 공통 컴포넌트로 묶으세요.
- Joy가 생성한 클래스나 `buttonClasses`를 참조하는 선택자는 [공개 슬롯](/ko/docs/apis/button/#slot-list)의 `slotProps`로 옮깁니다. `slots`로 요소 자체를 교체하면 스타일도 직접 지정해야 합니다.
- 장식용 아이콘은 앱에서 계속 가져옵니다. Tailwind Joy의 내장 아이콘은 외부로 내보내지 않습니다.

## 테마와 레이아웃 이전

- **테마** 설정 중 `extendTheme`에 지정한 값은 스타일시트의 import 아래에서 [CSS 변수](/ko/docs/getting-started/theming/)로 옮깁니다. 예를 들어 `:root { --joy-radius-sm: 4px; }`로 작은 모서리 반경을 지정합니다. 스타일에서 `useTheme()`으로 읽던 값은 `var(--joy-radius-sm)`처럼 해당 변수로 참조합니다. 변수 접두사를 바꾼 적이 있다면 변수 이름을 확인하세요. `defaultProps`와 `styleOverrides`는 공통 컴포넌트나 클래스로 옮깁니다.
- **다크 모드** 전환에 쓰던 `CssVarsProvider`와 `useColorScheme`을 제거할 때는 앱에서 사용자의 선택을 저장하고 초기 모드를 적용합니다. `<html>`에 `data-joy-color-scheme="dark"` 또는 `dark` 클래스를 설정하면 포털로 열리는 메뉴와 대화상자에도 적용됩니다.
- **전역 스타일** 중 `CssBaseline`과 `GlobalStyles`로 적용하던 규칙은 앱 스타일시트로 옮깁니다. `ScopedCssBaseline`의 규칙은 해당 영역을 감싸는 요소로 범위를 제한합니다. Preflight는 전역에 적용되므로 영역 밖의 화면도 확인하세요.

## 반응형 속성 확인

Joy UI의 [Stack](/ko/docs/components/stack/)에 `direction={{ xs: "column", md: "row" }}`를 지정하면 900px에서 가로 배치로 바뀝니다. Tailwind Joy의 기본 `md`는 48rem이므로 브라우저의 초기 글꼴 크기가 16px이면 768px에서 전환됩니다. 두 너비 사이에서 `Grid`의 크기, `Container`와 `ModalDialog`의 너비 제한 등 [반응형 속성](/ko/docs/getting-started/styling/#컴포넌트별-동작)을 확인하세요.

Joy의 전환 너비를 유지하려면 [사용자 정의 중단점](/ko/docs/getting-started/styling/#사용자-정의-중단점) 예제의 `@theme`을 아래 설정으로 바꾸세요. `tailwind-joy/styles.css` 대신 `./generated/tailwind-joy.css`를 불러오고, 동기화 명령을 실행한 뒤 생성된 `BreakpointProvider`로 각 React 루트를 감싸세요.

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

이렇게 초기화하면 앱의 Tailwind 유틸리티 중단점도 바뀌고 `2xl`이 사라집니다. 먼저 `2xl:` 클래스를 쓰는 곳을 확인하세요. 기본 중단점을 유지한다면 CLI와 Provider는 필요 없습니다.

`Stack`은 다른 속성에서 키를 두 개만 지정해도 배열을 전체 중단점 순서로 해석합니다. 기본 설정에서 간격 배열의 두 번째 값은 `sm`부터 적용됩니다. 방향과 간격을 모두 `lg`에서 바꾸려면 두 속성에 각각 키를 명시하세요.

```diff
 <Stack
   direction={{ xs: "column", lg: "row" }}
-  spacing={[1, 2]}
+  spacing={{ xs: 1, lg: 2 }}
 >
   {children}
 </Stack>
```

## 구버전 TextField 교체

아직 `TextField`를 사용하는 구버전 화면에서는 아래 네 컴포넌트를 `tailwind-joy`에서 가져와 조합하세요. [FormControl](/ko/docs/components/form-control/)이 레이블과 도움말을 입력 필드에 연결합니다.

```diff
-<TextField label="이메일" type="email" helperText="회사 이메일을 입력하세요." />
+<FormControl>
+  <FormLabel>이메일</FormLabel>
+  <Input type="email" />
+  <FormHelperText>회사 이메일을 입력하세요.</FormHelperText>
+</FormControl>
```

유효성 검사에 실패하면 `FormControl`에 `error`를 지정해 그룹 스타일을 바꾸고 `Input`이나 `Textarea`에도 `error`를 지정해 필드의 `aria-invalid` 상태를 설정하세요. [접근성 가이드](/ko/docs/getting-started/accessibility/)에서 예제를 확인할 수 있습니다.

## 일괄 이전

1. 화면, 공통 컴포넌트, 다시 내보내는 모듈과 테스트에서 `@mui/joy`를 찾습니다. 테마 훅과 클래스 선택자를 포함해 한 번에 교체합니다.
2. 앱에서 테마를 관리하도록 바꾼 뒤 Joy의 테마 공급자와 전역 스타일을 교체합니다. 첫 화면과 다크 모드를 저장한 후 새로고침한 화면을 확인합니다.
3. `@mui/joy`를 가져오는 코드가 모두 사라지면 패키지를 제거합니다. 다른 UI 라이브러리와 앱 코드 어디에서도 Emotion을 쓰지 않을 때만 해당 의존성을 제거하세요.

**배포 전 확인 사항**

- 사용하지 않는 의존성을 제거한 뒤 타입 검사와 빌드를 실행합니다.
- Tab으로 폼을 이동하고 제출한 값과 오류 표시를 확인합니다.
- 두 테마에서 메뉴와 대화상자를 열고 Escape로 닫은 뒤 포커스와 스크롤이 복원되는지 확인합니다.
- 변경한 중단점 전후로 화면 너비를 바꾸며 기존 레이아웃과 비교합니다.

## 단계적 이전

독립적인 화면부터 옮깁니다. 두 라이브러리는 별도의 React Context를 사용하므로 상태를 공유하는 컴포넌트는 함께 교체합니다. 예를 들어 `FormControl`, 레이블, [Select](/ko/docs/apis/select/#onChange)와 모든 `Option`을 한 번에 옮기세요. 선택값은 기존과 같이 `onChange`의 두 번째 인자로 받습니다.

```tsx title="src/Delivery.tsx"
import { useState } from "react";
import { FormControl, FormLabel, Option, Select } from "tailwind-joy";

export default function Delivery() {
  const [time, setTime] = useState<string | null>("morning");

  return (
    <FormControl>
      <FormLabel>발송 시간</FormLabel>
      <Select<string>
        name="delivery"
        value={time}
        onChange={(_, next) => setTime(next)}
      >
        <Option value="morning">오전</Option>
        <Option value="evening">오후</Option>
      </Select>
    </FormControl>
  );
}
```

`Dropdown`과 메뉴, `Tabs`와 탭 패널도 같은 방식으로 옮깁니다. 각 라이브러리가 포커스와 스크롤 잠금을 따로 관리하므로 겹쳐서 열리는 대화상자도 한 묶음으로 옮기세요.

두 라이브러리는 기본적으로 `--joy-*` 변수와 `data-joy-color-scheme` 속성을 공유합니다. 기존 화면에 Joy의 테마 공급자가 필요한 동안은 해당 공급자가 두 라이브러리의 모드를 함께 관리하도록 하세요. 공급자를 제거하기 전과 후에 전역 스타일이 충돌하는지 확인합니다.

**화면을 하나씩 옮긴 뒤 확인할 사항**

- 두 테마에서 좁은 화면과 넓은 화면을 각각 이전 전후로 비교합니다.
- 키보드로 ‘오후’를 선택하고 폼을 제출할 때 `delivery=evening`이 전달되는지 확인합니다.
- 두 라이브러리를 사용하는 화면에서 각각 팝업 색상, Escape 동작, 포커스 복귀와 스크롤을 점검합니다.
- 의존성을 제거하기 전에 남은 사용처를 확인합니다. 마지막 화면을 옮긴 뒤 [일괄 이전의 정리 절차](#일괄-이전)를 따르세요.
