---
title: 접근성
description: 조작 요소에 이름을 붙이고 오류를 설명하며 키보드 탐색과 포커스 복원을 확인합니다.
---

## 조작 요소에 이름 붙이기

입력 필드에는 보이는 레이블을 지정하세요. placeholder는 입력을 시작하면 사라집니다. [IconButton](/ko/docs/apis/icon-button/)에 `aria-label`을 지정하고 장식용 SVG에는 `aria-hidden="true"`를 사용합니다. [범위 슬라이더](/ko/docs/apis/slider/#getAriaLabel)의 두 손잡이에는 서로 다른 이름을 붙입니다.

## 도움말과 오류 연결

[FormControl](/ko/docs/components/form-control/) 하나에 필드 하나를 연결하세요. 레이블을 누르면 필드로 포커스가 이동하고 도움말은 필드의 설명이 됩니다. 그룹 스타일에는 FormControl의 `error`를, `aria-invalid`에는 [Input](/ko/docs/apis/input/)이나 [Textarea](/ko/docs/apis/textarea/)의 `error`를 사용합니다.

```tsx
import { FormControl, FormHelperText, FormLabel, Input } from "tailwind-joy";

export function Email({ invalid }: { invalid: boolean }) {
  return (
    <FormControl required error={invalid}>
      <FormLabel>이메일</FormLabel>
      <Input type="email" name="email" required error={invalid} />
      <FormHelperText>
        {invalid
          ? "올바른 이메일 주소를 입력하세요."
          : "영수증 발송에만 사용합니다."}
      </FormHelperText>
    </FormControl>
  );
}
```

## 마우스 없이 확인하기

1. Tab과 Shift+Tab으로 이동하며 두 테마에서 포커스 표시와 탐색 순서를 확인합니다.
2. [Select](/ko/docs/components/select/)를 열어 방향키로 이동하고 Enter로 선택합니다. 비활성 옵션은 건너뛰어야 합니다.
3. [Modal](/ko/docs/components/modal/)을 열어 포커스가 안쪽에 머무는지 확인합니다. Escape로 닫으면 원래 버튼으로 돌아가야 합니다.
4. 화면 읽기 프로그램으로 필드 이름, 오류 설명, 선택한 옵션과 토글 상태를 확인합니다. 색상과 함께 텍스트나 아이콘으로도 상태를 전달하세요.
