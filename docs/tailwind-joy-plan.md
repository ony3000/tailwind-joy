# Tailwind Joy 컴포넌트 라이브러리 재구현 계획

React 19와 Tailwind CSS 4를 사용하는 프로젝트에서 Joy UI의 79개 컴포넌트를 같은 모습과 동작으로 사용할 수 있게 한다. 외형 비교에서 허용하는 차이는 소비자가 선택한 글꼴과 기본 아이콘 내부의 미세한 도형 차이뿐이다.

## 구현 범위

- **Joy UI의 일반 컴포넌트와 하위 컴포넌트 79개를 단계적으로 구현한다.** 대표 컴포넌트로 공통 설계를 검증한 뒤 나머지 컴포넌트로 확장한다.
- 로컬 `/Users/hyeonjong/workspace/personal/material-ui/packages/mui-joy`의 명세를 기준으로 삼는다. 조사 시점의 버전은 `5.0.0-beta.49`, 커밋은 `f26f8aa438`이다.
- 기존 디렉터리 구조를 바탕으로 `packages/tailwind-joy/`에 React 컴포넌트를 작성한다.
- Tailwind CSS로 스타일을 구현하며 `styled()` 방식은 사용하지 않는다. 루트와 내부 슬롯 모두 `sx`를 지원하지 않는다.
- 소비 프로젝트는 루트의 `className`과 각 슬롯의 `slotProps.<슬롯명>.className`에 Tailwind 클래스를 전달한다. 예를 들어 `<Checkbox label="동의합니다" slotProps={{ label: { className: "font-bold" } }} />`는 라벨만 굵게 표시한다.
- 라이브러리에 폰트를 포함하지 않는다. 폰트 선택은 소비 프로젝트에 맡긴다.
- 기본 아이콘은 `react-icons@5.7.0`의 `react-icons/md`에서 가져와 내부에서만 사용한다. 라이브러리의 공개 API로 다시 내보내지 않는다.

## 패키지 사용법

**`tailwind-joy`와 `tailwind-joy/components`에서 같은 컴포넌트와 TypeScript 타입을 내보낸다.** 새 예제에는 패키지 루트를 사용한다. 기존 사용자는 컴포넌트를 가져오는 경로를 유지할 수 있다.

```tsx
import { Checkbox, type CheckboxProps } from "tailwind-joy";
```

기존 경로에서도 같은 방식으로 가져올 수 있다.

```tsx
import { Checkbox, type CheckboxProps } from "tailwind-joy/components";
```

두 경로로 가져온 컴포넌트는 동일한 객체와 컨텍스트를 공유해야 한다. 예를 들어 루트의 `FormControl`에 설정한 `disabled`가 기존 경로에서 가져온 `Checkbox`에도 적용되어야 한다. 과거의 `IconAdapter`와 `tailwind-joy/utils`의 `iconClass`는 이번 79개 컴포넌트에 포함되지 않는다.

## 단계별 구현 계획

**준비 단계**에서 빌드와 원본 비교 환경을 갖춘다. 첫 사례인 `Checkbox`로 스타일, 폼 상태, 아이콘, 접근성과 패키지 사용법을 함께 검증한다. 이후 아래 순서로 확장한다. 단계 안에서 서로 의존하는 컴포넌트는 함께 구현한다.

| 단계                 | 구현 대상                                                                                                                                                     | 개수 | 누적 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---: | ---: |
| 1. 폼과 공통 스타일  | Typography, SvgIcon, FormControl, FormLabel, FormHelperText, Checkbox, Switch, Input, Textarea                                                                |    9 |    9 |
| 2. 버튼과 선택 입력  | Divider, CircularProgress, Button, IconButton, ButtonGroup, ToggleButtonGroup, RadioGroup, Radio, Slider, Chip, ChipDelete                                    |   11 |   20 |
| 3. 레이아웃과 콘텐츠 | Box, Container, Stack, Grid, AspectRatio, Sheet, Link, Breadcrumbs, Table, AvatarGroup, Avatar, Badge, LinearProgress, Skeleton                               |   14 |   34 |
| 4. 목록과 아코디언   | List, ListSubheader, ListItem, ListItemButton, ListItemDecorator, ListItemContent, ListDivider, AccordionGroup, Accordion, AccordionSummary, AccordionDetails |   11 |   45 |
| 5. 선택과 메뉴       | Select, Option, Dropdown, MenuButton, MenuList, MenuItem, Menu, AutocompleteListbox, AutocompleteOption, Autocomplete                                         |   10 |   55 |
| 6. 탭과 단계 탐색    | Tabs, TabList, Tab, TabPanel, Stepper, Step, StepIndicator, StepButton                                                                                        |    8 |   63 |
| 7. 카드와 대화상자   | Card, CardCover, CardContent, CardActions, CardOverflow, Modal, ModalDialog, ModalClose, ModalOverflow, DialogTitle, DialogContent, DialogActions, Drawer     |   13 |   76 |
| 8. 안내와 알림       | Alert, Tooltip, Snackbar                                                                                                                                      |    3 |   79 |

**최종 검증**에서는 79개 전체의 비교 테스트를 다시 실행하고, 별도 소비 앱에서 실제 배포 파일을 설치해 두 경로와 타입·스타일을 확인한다. [단계별 작업과 통과 기준](./tailwind-joy-stages.md)에 각 단계의 선행 작업, 대표 사례와 패키지 검사 방법을 정리했다.

이 순서는 로컬 소스의 참조 관계를 반영한다. 예를 들어 5단계 `Autocomplete`에는 1단계 `Input`, 2단계 `Chip`, 4단계 `List`가 필요하다. 7단계에서는 `Card`와 `ModalDialog`가 공유하는 레이아웃 규칙을 같은 단계에서 검증한다.

### 제외하는 항목

- `CssBaseline`, `ScopedCssBaseline`, `GlobalStyles`는 제공하지 않는다. 소비 프로젝트가 기본 스타일과 전역 스타일을 관리한다.
- `TextField`는 원본에서도 삭제 안내 오류만 발생하므로 제외한다. 입력 필드는 `FormControl`, `FormLabel`, `Input` 등으로 구성할 수 있다.

## 공통 테마

**테마는 CSS 변수로만 제공한다.** 라이브러리는 Joy UI의 기본 라이트·다크 테마를 제공한다. 소비 프로젝트는 CSS 변수를 재정의하고 모드 선택, 전환, 저장을 관리한다. React 테마 Provider, 테마 전환 Hook, `extendTheme`은 제공하지 않는다.

예를 들어 기본 `Button`과 선택된 기본 `Checkbox`는 모두 `primary` 색상의 `solid` 배경을 사용한다. 두 컴포넌트의 공통 배경색을 CSS에서 한 번에 바꿀 수 있어야 한다.

## 컴포넌트 API 호환

- 컴포넌트 고유의 props, 이벤트, ref, `component`, `slots`, `slotProps`는 원본에서 지원하는 범위대로 유지한다.
- `Stack`과 `Grid` 등의 레이아웃 props는 Joy UI의 기본 간격 단위(8px)와 반응형 기준(`xs` 0px, `sm` 600px, `md` 900px, `lg` 1200px, `xl` 1536px)을 따른다.
- `p`, `mt`, `bgcolor`, `display` 등 MUI System의 범용 스타일 props는 지원하지 않는다. 소비 프로젝트는 Tailwind 클래스로 해당 스타일을 지정한다.

예를 들어 `<Stack spacing={2} direction={{ xs: "column", md: "row" }} p={2} />`에서 안쪽 여백만 `className="p-[16px]"`로 옮기면 Joy UI의 배치 기준을 유지할 수 있다.

| 기본 설정에서의 동작 | Joy UI 고유 props 유지 | Tailwind의 `flex flex-col md:flex-row gap-2`로 대체 |
| -------------------- | ---------------------- | --------------------------------------------------- |
| 자식 사이 간격       | 16px                   | 8px                                                 |
| 가로 배치 시작       | 900px                  | 768px                                               |
| 화면 너비 800px      | 세로 배치              | 가로 배치                                           |

Tailwind 수치는 기본 글자 크기가 16px일 때의 값이다. 앱에서 직접 지정한 Tailwind 클래스는 해당 앱의 설정을 따른다.

## 아이콘 선택과 허용 범위

**5.7.0을 유지한다.** 아이콘 내부의 미세한 도형 차이만 허용한다. 크기, 색상, 정렬, 여백은 Joy UI와 맞춘다.

초기화 전 커밋 `ef15e4d`의 잠금 파일에 대응하는 pnpm 캐시에서 5.2.1을 확인했다. 각 버전의 `md/index.mjs`와 로컬 Joy UI의 `src/internal/svg-icons/`에서 SVG 도형을 추출했다. 같은 렌더러로 12~48px의 모든 정수 크기와 72, 96, 240, 480px에서 불투명도를 픽셀 단위로 비교했다. **두 버전 간 328건(8개 × 41개 크기) 모두 차이가 없었다.** 이 결과는 아이콘 단독 비교이며 브라우저에서의 컴포넌트 검증은 별도로 진행한다.

| Joy UI 내부 아이콘 | `react-icons/md`    | 두 버전과 Joy UI의 비교        |
| ------------------ | ------------------- | ------------------------------ |
| Check              | MdCheck             | 선 끝과 꺾이는 부분이 각지다.  |
| HorizontalRule     | MdHorizontalRule    | 양 끝이 각지다.                |
| Unfold             | MdUnfoldMore        | 화살표의 끝과 꼭짓점이 각지다. |
| ArrowDropDown      | MdArrowDropDown     | 일치                           |
| KeyboardArrowDown  | MdKeyboardArrowDown | 일치                           |
| Person             | MdPerson            | 일치                           |
| Close, Cancel      | MdClose             | 둘 다 같은 X 모양으로 일치     |

아래 그림은 차이가 있는 세 도형을 확대했다. 오른쪽 열에서 주황색은 Joy UI와 다른 영역이다. 파란 배경은 비교용이다.

![Joy UI와 react-icons/md 5.2.1 및 5.7.0의 체크, 부분 선택, 펼침 표시 비교](./tailwind-joy-plan-assets/checkbox-icons.svg)

## 79개 컴포넌트의 자동 비교 테스트

**컴포넌트를 구현할 때마다 Playwright로 Joy UI 원본과 외형 및 동작을 자동 비교한다.** 79개 모두 검증 대상이다. 이전 `apps/tester`의 `@mui/joy@5.0.0-beta.52`와 이번에 지정한 로컬 소스의 버전이 다르므로 이번 비교 기준은 로컬 소스로 고정한다.

- **외형** — 두 구현에 같은 테스트용 글꼴을 적용하고 라이트·다크 모드에서 스크린샷과 계산된 스타일을 비교한다. 크기, 색상, 간격, 테두리, 글자 크기, 굵기와 행간을 확인한다. 폰트는 배포하지 않는다.
- **상태와 동작** — 컴포넌트별로 지원하는 크기, 색상, 변형과 기본·호버·포커스·누름·비활성 상태를 비교한다. 클릭, 키보드 조작, 제어·비제어 상태, 이벤트 호출과 폼 제출 결과를 확인한다.
- **접근성과 조합** — 역할, 접근 가능한 이름, ARIA 속성, 포커스 이동을 확인한다. 하위 컴포넌트는 실제 상위 컴포넌트와 조합해서 검증한다.
- **예외** — 아이콘 내부의 허용된 도형 차이만 구분한다. 아이콘의 크기, 위치와 색상은 검사한다.

### 비교 환경

테스트 전용 앱에서 원본과 Tailwind Joy를 별도 페이지로 열어 Tailwind Preflight, Emotion 스타일, 포털과 포커스를 격리한다. 양쪽은 같은 React 버전, 브라우저, 화면 크기와 테스트 데이터를 사용한다. 비교 실패 시 고정된 사례 ID로 두 화면, 차이 이미지와 이벤트 기록을 남긴다.

글꼴과 테마가 준비된 후 캡처한다. 누름 상태는 마우스 버튼을 누른 상태에서 캡처한 뒤 해제한다. `Modal`, `Drawer` 등은 포털로 렌더링한 영역까지 포함한다.

원본의 `pnpm-lock.yaml`은 `@mui/base` 등 내부 패키지의 빌드 디렉터리를 참조한다. 원본 저장소의 `webpackBaseConfig.js`를 참고해 테스트 앱에서만 관련 패키지를 같은 커밋의 소스에 연결한다. 원본 커밋은 `f26f8aa4381493c58d296e5ce997343b064985a7`이다. 실제 소스 로딩과 별도 환경에서의 재현 여부는 구현 초기에 확인한다.

### 대표 검증 사례

- `Checkbox`는 기본적으로 미선택 시 `neutral/outlined`, 선택 또는 부분 선택 시 `primary/solid`로 표시된다. 부분 선택 시 입력 요소에 `aria-checked="mixed"`가 있어야 한다. 라벨 클릭과 키보드 동작, `FormControl`에서 전달된 상태도 비교한다.
- `Stack`은 화면 너비 899px와 900px에서 방향과 자식 사이 간격을 비교한다.
- 단일 선택 `Select`에서 다른 항목을 고르면 `onChange`의 두 번째 인수에 새 값이 전달된다. 같은 항목을 다시 선택하면 `onChange` 호출 없이 `onClose`가 한 번 호출된다. 근거는 Joy UI의 `src/Select/Select.test.tsx`다.

## 상호작용과 외부 의존성

**동작 구현에 필요한 외부 라이브러리를 선별적으로 허용한다.** 기본 폼 요소에는 React와 브라우저 기능을 활용한다. 복잡한 포커스 이동이나 팝업 배치에는 Base UI, Floating UI 등을 필요에 따라 내부에서 사용할 수 있다. 특정 패키지를 미리 확정하지 않는다. 외부에 노출하는 props와 이벤트는 Joy UI 기준으로 맞춘다.

로컬 Joy UI의 `Select`는 `@mui/base`의 `useSelect`와 `Popper`로 선택 상태와 목록 위치를 처리한다. [MUI 공식 안내](https://v6.mui.com/base-ui/getting-started/)에 따르면 이 패키지는 지원 중단 대상으로 지정되고 Base UI로 대체됐다.

예를 들어 [Base UI의 Select](https://base-ui.com/react/components/select)는 기본적으로 팝업을 트리거와 겹쳐 표시할 수 있다. 이 도구를 채택하면 해당 설정을 끄고, 충분한 공간이 있을 때 Joy UI처럼 목록 너비를 루트에 맞추고 4px 간격을 둔다.

## 스타일 배포

**라이브러리 빌드에서 Tailwind CSS 4로 컴포넌트 스타일을 미리 컴파일한다.** 기본 스타일은 `@layer components`에 둔다. 소비 프로젝트는 앱의 전역 CSS에서 아래 두 파일을 순서대로 불러온다.

```css
@import "tailwindcss";
@import "tailwind-joy/styles.css";
```

기존 `tailwind-joy/theme-extension.css`와 `@source`를 통한 `dist/safelist.js` 등록은 위의 `tailwind-joy/styles.css` 한 줄로 대체한다. 단일 CSS에는 사용하지 않는 컴포넌트의 규칙도 포함된다. 라이브러리 CSS에 Preflight나 폰트를 포함하지 않는다.

[Tailwind의 레이어 우선순위](https://tailwindcss.com/docs/adding-custom-styles)를 활용해 앱의 유틸리티로 기본 스타일을 덮어쓸 수 있게 한다. 예를 들어 `<Button className="rounded-none">`의 모서리는 반경이 0이어야 한다. 실제 배포 파일을 사용하는 앱에서 루트, 내부 슬롯, 테마 변수 재정의를 각각 검증한다.

## 완료 기준

- 두 공개 경로에서 79개 컴포넌트와 관련 타입을 모두 사용할 수 있고, 혼용해도 상위 컴포넌트의 상태가 전달된다.
- 별도 소비 앱에서 빌드한 패키지의 JS, 타입 선언과 CSS를 불러온다. 라이브러리 소스 스캔이나 테마 Provider 없이 기본 외형과 클래스 재정의를 검증한다.
- 79개 모두에 Playwright 시각·기능 비교 사례가 있고, 허용 범위를 벗어난 차이가 없다. 원본 비교에 쓰는 Joy UI와 스타일 엔진은 배포 패키지에서 분리한다.
