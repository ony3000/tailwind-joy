export const site = "https://tailwind-joy.vercel.app";
export type Lang = "en" | "ko";
export const languages = ["en", "ko"] as const;
export const prefix = (lang: Lang) => (lang === "ko" ? "/ko" : "");
export const slug = (name: string) =>
  name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();

export const groups = [
  {
    en: "Actions & forms",
    ko: "동작과 폼 입력",
    topics: [
      {
        components: ["Button", "IconButton"],
        label: "버튼",
        en: "Change the color and variant, then try the text button and the labelled icon button.",
        ko: "버튼의 색과 형태를 바꾸고 아이콘 전용 버튼에 접근 가능한 이름을 붙여 보세요.",
      },
      {
        components: ["ButtonGroup"],
        label: "버튼 그룹",
        en: "Switch between a row and a column. Adjust the gap or disable the whole group.",
        ko: "가로·세로 배치와 간격, 그룹 전체의 비활성화 상태를 바꿔 보세요.",
      },
      {
        components: ["ToggleButtonGroup"],
        label: "토글 버튼 그룹",
        en: "Compare one active choice with a set of independent selections.",
        ko: "단일 선택과 다중 선택에서 값이 어떻게 달라지는지 확인하세요.",
      },
      {
        components: ["FormControl", "FormLabel", "FormHelperText"],
        label: "폼 컨트롤",
        en: "Click the label to focus the field. Toggle the error to see how the hint changes.",
        ko: "레이블을 눌러 입력 필드에 포커스를 주고 오류와 도움말이 어떻게 바뀌는지 확인하세요.",
      },
      {
        components: ["Input"],
        label: "입력 필드",
        en: "Edit the text, add a prefix and suffix, or show an invalid value.",
        ko: "입력값을 바꾸고 앞뒤 장식과 오류 표시를 확인하세요.",
      },
      {
        components: ["Textarea"],
        label: "여러 줄 입력",
        en: "Type several lines. Adjust the minimum and maximum rows to see when the field starts scrolling.",
        ko: "텍스트를 여러 줄 입력하고 최소·최대 줄 수를 바꿔 보세요.",
      },
      {
        components: ["Checkbox"],
        label: "체크박스",
        en: "Try checked and mixed states, then change the size, color or disabled state.",
        ko: "선택과 부분 선택, 크기, 색상과 비활성화 상태를 비교하세요.",
      },
      {
        components: ["Radio", "RadioGroup"],
        label: "라디오 버튼",
        en: "Move between choices with the arrow keys. Notice which option gets skipped.",
        ko: "방향키로 항목을 선택하고 비활성화한 항목을 건너뛰는지 확인하세요.",
      },
      {
        components: ["Switch"],
        label: "스위치",
        en: "Toggle the switch and watch the label change to reflect the current state.",
        ko: "상태를 전환하고 켜짐·꺼짐에 따라 레이블을 바꿔 보세요.",
      },
      {
        components: ["Slider"],
        label: "슬라이더",
        en: "Drag a thumb or press an arrow key. Compare a single value with a range.",
        ko: "마우스와 키보드로 값을 바꾸고 단일 값과 범위를 비교하세요.",
      },
      {
        components: ["Select", "Option"],
        label: "선택 목록",
        en: "Use the arrow keys and Enter to pick one or more options. The disabled option is skipped.",
        ko: "단일·다중 선택, 비활성 옵션과 키보드 탐색을 확인하세요.",
      },
      {
        components: [
          "Autocomplete",
          "AutocompleteListbox",
          "AutocompleteOption",
        ],
        label: "자동 완성",
        en: "Type to filter the options. Customize the listbox and see how each match is rendered.",
        ko: "문자열을 검색해 항목을 선택하고 목록과 옵션의 표시를 바꿔 보세요.",
      },
    ],
  },
  {
    en: "Layout",
    ko: "레이아웃",
    topics: [
      {
        components: ["Box"],
        label: "박스",
        en: "Choose a root element and apply a different set of Tailwind utilities.",
        ko: "루트 요소와 Tailwind 유틸리티 클래스를 바꿔 보세요.",
      },
      {
        components: ["Container"],
        label: "컨테이너",
        en: "Compare width limits and side gutters as you resize the window.",
        ko: "최대 너비와 좌우 여백의 변화를 비교하세요.",
      },
      {
        components: ["Stack"],
        label: "스택",
        en: "Change the direction and gap, then add dividers between items.",
        ko: "정렬 방향과 간격을 바꿔 보고 구분선을 넣어 보세요.",
      },
      {
        components: ["Grid"],
        label: "그리드",
        en: "Adjust column spans and spacing. Resize the window to test the responsive layout.",
        ko: "화면 너비에 따라 항목이 차지하는 열 수와 간격을 바꿔 보세요.",
      },
      {
        components: ["AspectRatio"],
        label: "종횡비",
        en: "Compare aspect ratios and image fitting modes with the same illustration.",
        ko: "같은 이미지를 서로 다른 종횡비와 맞춤 방식으로 표시하세요.",
      },
    ],
  },
  {
    en: "Data display",
    ko: "콘텐츠 표시",
    topics: [
      {
        components: ["Typography"],
        label: "타이포그래피",
        en: "Set the visual level and the HTML element independently.",
        ko: "글자의 시각적 단계와 실제 HTML 요소를 따로 설정하세요.",
      },
      {
        components: ["SvgIcon"],
        label: "SVG 아이콘",
        en: "Give an inline SVG an accessible name, then adjust its size and color.",
        ko: "앱이 제공하는 SVG 경로의 색상, 크기와 접근 가능한 이름을 바꿔 보세요.",
      },
      {
        components: ["Avatar", "AvatarGroup"],
        label: "아바타",
        en: "Switch between pictures and initials. Change the size and overlap of the group.",
        ko: "이미지와 이니셜을 전환하고 그룹에서 크기와 겹침을 확인하세요.",
      },
      {
        components: ["Badge"],
        label: "배지",
        en: "Try a count of zero or a value above the display limit.",
        ko: "값을 0과 상한 너머로 바꿔 표시 규칙을 비교하세요.",
      },
      {
        components: ["Chip", "ChipDelete"],
        label: "칩",
        en: "Select a chip, remove it with its delete button, then restore it.",
        ko: "칩 선택, 삭제와 복원을 구분해 체험하세요.",
      },
      {
        components: ["Divider"],
        label: "구분선",
        en: "Switch the orientation and place a label inside the line.",
        ko: "방향을 바꿔 보고 구분선 안에 내용을 배치하세요.",
      },
      {
        components: ["Table"],
        label: "표",
        en: "Compare striped and highlighted rows. Scroll the table to test its sticky header.",
        ko: "행 강조, 줄무늬와 고정 헤더를 바꿔 보세요.",
      },
      {
        components: [
          "List",
          "ListSubheader",
          "ListItem",
          "ListItemButton",
          "ListItemDecorator",
          "ListItemContent",
          "ListDivider",
        ],
        label: "목록",
        en: "Choose a row with an icon and a description. Subheadings and dividers group related items.",
        ko: "소제목과 구분선으로 나누고 아이콘과 설명이 있는 항목을 선택하세요.",
      },
    ],
  },
  {
    en: "Surfaces",
    ko: "화면 구성",
    topics: [
      {
        components: ["Sheet"],
        label: "시트",
        en: "Compare surface colors and variants. Check the contrast of the content inside.",
        ko: "색상과 형태를 바꿔 안쪽 요소의 대비를 확인하세요.",
      },
      {
        components: [
          "Card",
          "CardCover",
          "CardContent",
          "CardActions",
          "CardOverflow",
        ],
        label: "카드",
        en: "Combine a cover, content and actions. Extend the footer to the card edges.",
        ko: "표지, 본문, 액션과 카드 여백 바깥으로 확장되는 영역을 조합하세요.",
      },
      {
        components: [
          "Accordion",
          "AccordionGroup",
          "AccordionSummary",
          "AccordionDetails",
        ],
        label: "아코디언",
        en: "Use Enter or Space on a summary. Allow one or several sections to stay open.",
        ko: "제목을 키보드로 열고 닫으며 단일·다중 펼침을 비교하세요.",
      },
    ],
  },
  {
    en: "Navigation",
    ko: "탐색",
    topics: [
      {
        components: ["Link"],
        label: "링크",
        en: "Adjust the underline and disabled state, then use Tab to check the focus indicator.",
        ko: "밑줄과 비활성화 여부를 바꾸고 키보드 포커스를 확인하세요.",
      },
      {
        components: ["Breadcrumbs"],
        label: "탐색 경로",
        en: "Change the separator and size. The final item identifies the current page.",
        ko: "경로 구분자와 크기를 바꿔 보고 현재 페이지를 구분하세요.",
      },
      {
        components: ["Tabs", "TabList", "Tab", "TabPanel"],
        label: "탭",
        en: "Move between tabs with the arrow keys and inspect the active panel.",
        ko: "키보드로 탭을 옮겨 활성 탭과 연결된 패널을 확인하세요.",
      },
      {
        components: ["Stepper", "Step", "StepButton", "StepIndicator"],
        label: "단계 표시기",
        en: "Choose a step to update the current position and completion indicators.",
        ko: "단계 버튼을 눌러 현재 단계와 완료 표시를 갱신하세요.",
      },
      {
        components: ["Menu", "Dropdown", "MenuButton", "MenuList", "MenuItem"],
        label: "메뉴",
        en: "Choose an action in the popup menu or in the always-visible list.",
        ko: "버튼으로 메뉴를 열고 항목을 선택하세요. 같은 동작을 항상 보이는 목록에서도 실행해 보세요.",
      },
    ],
  },
  {
    en: "Dialogs & feedback",
    ko: "대화상자와 피드백",
    topics: [
      {
        components: [
          "Modal",
          "ModalDialog",
          "ModalOverflow",
          "ModalClose",
          "DialogTitle",
          "DialogContent",
          "DialogActions",
        ],
        label: "모달",
        en: "Open a dialog, scroll through the content and press Escape to return focus to the trigger.",
        ko: "긴 내용이 담긴 대화상자를 열어 스크롤하고 닫은 뒤 포커스가 돌아오는지 확인하세요.",
      },
      {
        components: ["Drawer"],
        label: "서랍 패널",
        en: "Try different screen edges and press Escape to dismiss the panel.",
        ko: "패널이 열리는 방향을 바꾸고 Escape 키로 닫아 보세요.",
      },
      {
        components: ["Alert"],
        label: "경고",
        en: "Change the color and decorator, dismiss the message, then bring it back.",
        ko: "색상과 장식을 바꾸고 경고를 닫거나 다시 표시하세요.",
      },
      {
        components: ["Tooltip"],
        label: "도움말",
        en: "Hover over the trigger or focus it with Tab. Adjust the placement and arrow.",
        ko: "포인터와 키보드로 도움말을 열어 위치와 화살표를 바꿔 보세요.",
      },
      {
        components: ["Snackbar"],
        label: "알림",
        en: "Open a notification and change its screen position and dismissal delay.",
        ko: "알림을 열고 표시 위치와 자동으로 닫히는 시간을 조절하세요.",
      },
      {
        components: ["CircularProgress"],
        label: "원형 진행 표시기",
        en: "Change the percentage or show activity without a known end point.",
        ko: "진행률을 바꾸고 값을 알 수 없는 상태와 비교하세요.",
      },
      {
        components: ["LinearProgress"],
        label: "선형 진행 표시기",
        en: "Step through progress values and adjust the color and percentage label.",
        ko: "단계별 진행률과 색상을 바꾸고 수치 표시를 확인하세요.",
      },
      {
        components: ["Skeleton"],
        label: "스켈레톤",
        en: "Reveal the content, then switch back to test the loading animations.",
        ko: "로딩 상태를 실제 콘텐츠로 바꾸고 애니메이션 방식을 비교하세요.",
      },
    ],
  },
];

export type Topic = (typeof groups)[number]["topics"][number];
export const topics = groups.flatMap((group) => group.topics);
export const components = topics.flatMap((topic) => topic.components).sort();
export const demoPath = (name: string) => `/docs/components/${slug(name)}/`;
export const apiPath = (name: string) => `/docs/apis/${slug(name)}/`;

export const guides = [
  "overview",
  "installation",
  "usage",
  "styling",
  "slots",
  "theming",
  "accessibility",
  "migration-from-joy-ui",
  "migration",
];

export const sidebar = [
  {
    label: "Guides",
    translations: { ko: "가이드" },
    items: guides.map((name) => ({ slug: "docs/getting-started/" + name })),
  },
  {
    label: "Components",
    translations: { ko: "컴포넌트" },
    items: [
      {
        slug: "docs/components",
        label: "All examples",
        translations: { ko: "전체 예제" },
      },
      ...groups.map((group) => ({
        label: group.en,
        translations: { ko: group.ko },
        collapsed: true,
        items: group.topics.map(({ components: [name] }) => ({
          label: name,
          link: demoPath(name),
        })),
      })),
    ],
  },
  {
    label: "API",
    collapsed: true,
    items: [
      { slug: "docs/apis" },
      ...components.map((name) => ({ label: name, link: apiPath(name) })),
    ],
  },
];
