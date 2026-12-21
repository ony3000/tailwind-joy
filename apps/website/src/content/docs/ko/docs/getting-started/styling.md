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

위 [Stack](/ko/docs/components/stack/)은 `md`부터 가로로 배치됩니다. 브라우저의 초기 글꼴 크기가 16px이면 768px에서 바뀝니다. 간격은 숫자 1당 8px입니다. 기본 스타일시트는 Tailwind CSS 기본 중단점을 따르고 컴포넌트 속성에 0px부터 쓸 수 있는 `xs`를 추가합니다.

| 키  | 최소 너비 |
| --- | --------- |
| xs  | 0px       |
| sm  | 40rem     |
| md  | 48rem     |
| lg  | 64rem     |
| xl  | 80rem     |
| 2xl | 96rem     |

특정 중단점을 지정하려면 객체를 사용하세요. 배열은 항상 0px에서 시작하며 사용자 정의 키를 포함한 **전체 중단점**을 너비가 작은 순서로 따릅니다. 너비가 0인 키는 첫 자리를 공유합니다. `xs`를 30rem으로 바꾸면 첫 값은 0px부터, 두 번째 값은 `xs`부터 적용됩니다. `null`은 이전 값을 유지합니다.

기본 설정에서 `<Stack direction={{ xs: "column", lg: "row" }} spacing={[1, 2]} />`는 `sm`부터 간격이, `lg`부터 방향이 바뀝니다. 둘 다 `lg`에서 바꾸려면 `spacing={{ xs: 1, lg: 2 }}`로 지정하세요. 방향을 배열로 지정할 때는 `useFlexGap`을 사용하세요.

## 사용자 정의 중단점

Tailwind 중단점을 바꿀 때는 앱의 CSS 진입점을 기준으로 컴포넌트 속성과 TypeScript 타입을 함께 생성합니다. `tailwind-joy/styles.css`를 가져오던 줄을 생성된 스타일시트 경로로 교체하세요. 앱에서 `src/index.css`를 한 번 불러오는 코드는 유지합니다.

```css title="src/index.css"
@import "tailwindcss";
@import "./generated/tailwind-joy.css";

@theme {
  --breakpoint-md: 56rem;
  --breakpoint-3xl: 120rem;
}
```

앱 루트에서 **개발 서버를 시작하기 전에** 다음 명령을 실행하세요. CI에서도 빌드나 별도 타입 검사 전에 실행합니다. CLI는 CSS에서 가져온 파일까지 읽으며 출력 디렉터리가 없는 상태에서도 실행할 수 있습니다.

```sh
pnpm exec tailwind-joy sync --input src/index.css
```

독립된 React 루트마다 생성한 Provider를 한 번 적용합니다. 서버 렌더링과 하이드레이션에 같은 컴포넌트를 사용하세요. Astro에서는 사용자 정의 중단점이 필요한 React 아일랜드마다 적용합니다.

```tsx title="src/App.tsx"
import { Button, Stack } from "tailwind-joy";
import { BreakpointProvider } from "./generated/tailwind-joy.js";

export default function App() {
  return (
    <BreakpointProvider>
      <Stack direction={{ xs: "column", "3xl": "row" }} spacing={2}>
        <Button>PDF</Button>
        <Button>CSV</Button>
      </Stack>
    </BreakpointProvider>
  );
}
```

`3xl:` 유틸리티를 쓰지 않아도 120rem부터 버튼이 가로로 배치됩니다. 브라우저의 초기 글꼴 크기가 16px이면 1920px입니다. Provider가 중단점 순서를 전달하고 CSS 미디어 쿼리가 화면 너비에 맞는 스타일을 선택합니다.

- TypeScript 프로젝트에 `src/generated/tailwind-joy.d.ts`를 포함하세요. `tailwind-joy`와 `tailwind-joy/components` 모두 `3xl`을 허용하고 객체 키의 `3lx` 같은 오타를 검사합니다.
- 개발 중에는 별도 터미널에서 `pnpm exec tailwind-joy sync --input src/index.css --watch`로 CSS 변경을 감시하세요. `--out-dir`로 출력 위치를 바꿀 때는 CSS와 JS를 가져오는 경로, TypeScript의 포함 경로도 함께 변경합니다.
- 너비는 서로 다른 고정값을 쓰고 양수의 단위를 통일하세요. 기본값을 유지한다면 `rem`을 사용합니다. 너비가 중복되거나 양수의 단위가 섞이거나 `var(...)` 같은 표현식이 있으면 생성을 중단하고 마지막으로 생성한 파일을 유지합니다.

## 컴포넌트별 동작

- `Stack`의 방향과 간격, `ButtonGroup`과 `ToggleButtonGroup`의 간격, `Skeleton`의 너비와 높이에 반응형 값을 지정할 수 있습니다.
- `Container`의 `maxWidth`에는 현재 중단점 키를 사용하고 `fixed`는 양수 너비를 따릅니다. `--breakpoint-lg: initial`을 지정하면 기본 최대 너비 제한이 사라집니다. `sm`을 삭제하면 좌우 패딩은 기본 16px로 유지됩니다. 중단점을 모두 교체하려면 `--breakpoint-*: initial` 다음에 새 키를 선언합니다.
- `ModalDialog`의 `minWidth`와 `maxWidth`는 중단점 키를 자동완성하고 숫자는 px로 해석합니다. `60ch` 같은 임의의 CSS 문자열도 허용하므로 여기서는 키의 오타를 타입으로 검사할 수 없습니다.

### 중첩 Grid

[Grid](/ko/docs/components/grid/)의 `columns`, `direction`, `size`, `offset`, `spacing`, `rowSpacing`, `columnSpacing`은 반응형 값을 지원합니다. 바로 아래에 중첩한 컨테이너는 열 수와 간격을 각각 처음으로 지정할 때까지 부모 값을 상속합니다.

```tsx
import { Grid } from "tailwind-joy";

export function Reports() {
  return (
    <Grid container columns={{ xs: 8, lg: 16 }} spacing={2}>
      <Grid
        container
        size={8}
        columns={{ md: 10 }}
        slotProps={{
          root: ({ columns }) => ({ title: JSON.stringify(columns) }),
        }}
      >
        <Grid size={4}>PDF</Grid>
        <Grid size="grow">CSV</Grid>
      </Grid>
    </Grid>
  );
}
```

안쪽 그리드는 처음에 8열이고 `md`부터 10열을 유지합니다. `lg`부터는 부모의 16열 중 8열을 차지합니다. `slotProps.root` 콜백과 교체한 루트 슬롯의 `ownerState`는 서버에서도 같은 방식으로 병합된 값을 받습니다.

## 적용 위치

내부 요소에는 [slotProps](/ko/docs/getting-started/slots/)를 사용하고 공통 색상은 [CSS 변수](/ko/docs/getting-started/theming/)로 설정합니다. `sx`와 `p={2}` 같은 범용 시스템 속성은 `className="p-[16px]"` 형태의 유틸리티로 바꿉니다.
