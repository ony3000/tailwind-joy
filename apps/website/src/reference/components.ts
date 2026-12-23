import type { Lang } from "../catalog";

export type Translation = Record<Lang, string>;
export const descriptions: Record<string, Translation> = {
  Accordion: {
    en: "A disclosure section. Place a summary and details inside each item.",
    ko: "요약을 눌러 세부 내용을 열고 닫는 영역입니다. AccordionSummary와 AccordionDetails를 한 쌍으로 넣습니다.",
  },
  AccordionDetails: {
    en: "Holds the content revealed by the parent Accordion.",
    ko: "상위 Accordion을 펼쳤을 때 볼 내용을 담습니다.",
  },
  AccordionGroup: {
    en: "Shares size, dividers and transition settings across adjacent accordions.",
    ko: "여러 아코디언의 크기와 구분선, 전환 효과를 함께 설정합니다.",
  },
  AccordionSummary: {
    en: "Renders the button that toggles its associated details panel.",
    ko: "연결된 세부 영역을 열고 닫는 버튼을 표시합니다.",
  },
  Alert: {
    en: "Highlights a message with a status color and optional actions.",
    ko: "상태를 색상으로 알리고 메시지 옆에 동작 버튼을 덧붙일 수 있습니다.",
  },
  AspectRatio: {
    en: "Keeps media at a chosen width-to-height ratio as its container resizes.",
    ko: "컨테이너 너비가 바뀌어도 이미지나 동영상의 가로세로 비율을 유지합니다.",
  },
  Autocomplete: {
    en: "Filters a list as the user types and manages input text separately from the selection.",
    ko: "입력한 글자로 목록을 좁히며 검색어와 선택값을 따로 관리합니다.",
  },
  AutocompleteListbox: {
    en: "Hosts the suggestion list. Pass list behavior and accessibility props through to its root.",
    ko: "자동 완성 후보를 담는 목록입니다. 루트로 목록 동작과 접근성 속성을 전달합니다.",
  },
  AutocompleteOption: {
    en: "Renders an individual suggestion. Spread the props supplied to renderOption onto it.",
    ko: "자동 완성 후보 한 개를 표시합니다. renderOption이 넘겨주는 속성을 펼쳐 전달합니다.",
  },
  Avatar: {
    en: "Displays a picture with a fallback for missing or failed images.",
    ko: "프로필 이미지를 표시하며 이미지를 불러올 수 없을 때 대체 내용을 보여줍니다.",
  },
  AvatarGroup: {
    en: "Arranges overlapping avatars with shared size and color defaults.",
    ko: "여러 아바타를 겹쳐 배치하고 기본 크기와 색을 공유합니다.",
  },
  Badge: {
    en: "Attaches a small counter or status mark to a child element.",
    ko: "자식 요소 가장자리에 개수나 상태 표시를 붙입니다.",
  },
  Box: {
    en: "Renders a single element for layout and Tailwind utilities.",
    ko: "레이아웃과 Tailwind 유틸리티를 적용할 요소 하나를 렌더링합니다.",
  },
  Breadcrumbs: {
    en: "Shows a navigation path. Mark the current page with aria-current.",
    ko: "현재 페이지까지의 경로를 표시합니다. 마지막 항목에 aria-current를 지정합니다.",
  },
  Button: {
    en: "Triggers an action with a text label, optional decorators and a loading indicator.",
    ko: "텍스트로 동작을 알리는 버튼입니다. 앞뒤 장식과 로딩 표시를 지원합니다.",
  },
  ButtonGroup: {
    en: "Groups related buttons with shared styling, orientation and spacing.",
    ko: "관련 버튼에 공통 스타일과 배치 방향, 간격을 적용합니다.",
  },
  Card: {
    en: "Groups a cover, content and actions into a single surface.",
    ko: "표지와 본문, 동작 버튼을 하나의 카드로 묶습니다.",
  },
  CardActions: {
    en: "Lays out a card’s action buttons and controls their widths.",
    ko: "카드의 동작 버튼을 배치하고 너비를 조절합니다.",
  },
  CardContent: {
    en: "Organizes the main text and controls of a card.",
    ko: "카드의 주요 텍스트와 조작 요소를 배치합니다.",
  },
  CardCover: {
    en: "Places media or an overlay behind the card content.",
    ko: "카드 본문 뒤에 이미지나 덮개를 배치합니다.",
  },
  CardOverflow: {
    en: "Extends an area beyond the card padding to the outer edge.",
    ko: "카드 안쪽 여백을 넘어 가장자리까지 영역을 확장합니다.",
  },
  Checkbox: {
    en: "A checkbox for an independent choice. It also supports a mixed state.",
    ko: "체크박스 하나로 항목을 선택하거나 해제합니다. 일부만 선택된 상태도 표시할 수 있습니다.",
  },
  Chip: {
    en: "Labels a compact item. Add onClick for a button-like action.",
    ko: "짧은 정보를 표시합니다. onClick을 전달하면 버튼처럼 동작합니다.",
  },
  ChipDelete: {
    en: "Provides a separate removal action inside a Chip. Remove the item in the event handler.",
    ko: "칩 안에 독립적인 삭제 버튼을 표시합니다. 이벤트 처리기에서 항목을 제거합니다.",
  },
  CircularProgress: {
    en: "Represents work in progress with a circular indicator.",
    ko: "진행 상황을 원형 표시기로 나타냅니다.",
  },
  Container: {
    en: "Centers content and applies a responsive maximum width and side gutters.",
    ko: "콘텐츠를 가운데 놓고 화면에 맞춰 최대 너비와 좌우 여백을 적용합니다.",
  },
  DialogActions: {
    en: "Groups the choices at the end of a dialog.",
    ko: "대화상자 아래쪽에 확인, 취소 등의 동작을 배치합니다.",
  },
  DialogContent: {
    en: "Holds the body of a dialog and provides a scrollable region for longer text.",
    ko: "대화상자 본문을 담고 긴 내용을 스크롤할 수 있게 합니다.",
  },
  DialogTitle: {
    en: "Provides a heading for the surrounding dialog.",
    ko: "대화상자의 제목을 표시합니다.",
  },
  Divider: {
    en: "Separates adjacent regions with a line and optional text.",
    ko: "영역 사이에 선을 표시하고 필요한 경우 텍스트를 넣습니다.",
  },
  Drawer: {
    en: "Opens a modal panel from a chosen edge of the screen.",
    ko: "화면 가장자리에서 모달 패널을 엽니다.",
  },
  Dropdown: {
    en: "Coordinates the trigger, popup state and menu through React context.",
    ko: "React 컨텍스트로 메뉴 버튼과 팝업의 열림 상태를 연결합니다.",
  },
  FormControl: {
    en: "Shares a field’s size, validation state and accessible labels with its children.",
    ko: "입력 필드의 크기와 유효성 상태를 공유하고 레이블과 설명을 연결합니다.",
  },
  FormHelperText: {
    en: "Associates a hint or error message with the field in a FormControl.",
    ko: "FormControl 안의 입력 필드에 안내 문구나 오류 메시지를 연결합니다.",
  },
  FormLabel: {
    en: "Labels the associated field and can mark it as required.",
    ko: "입력 필드에 이름을 붙이고 필수 여부를 표시합니다.",
  },
  Grid: {
    en: "Divides a responsive layout into columns and positions items by span and offset.",
    ko: "반응형 레이아웃을 열로 나누고 항목이 차지할 열 수와 시작 위치를 지정합니다.",
  },
  IconButton: {
    en: "Renders a compact action without a visible text label. Provide an accessible name.",
    ko: "보이는 텍스트 없이 아이콘으로 동작을 표시합니다. 접근 가능한 이름을 지정합니다.",
  },
  Input: {
    en: "Collects a single line of text with space for leading and trailing elements.",
    ko: "한 줄 텍스트를 입력받고 앞뒤에 아이콘이나 버튼을 넣을 수 있습니다.",
  },
  LinearProgress: {
    en: "Shows a known percentage or ongoing activity along a horizontal track.",
    ko: "가로 막대로 진행률이나 작업 중임을 표시합니다.",
  },
  Link: {
    en: "Navigates to a destination using an anchor with configurable emphasis.",
    ko: "강조 방식을 지정할 수 있는 링크로 목적지까지 이동합니다.",
  },
  List: {
    en: "Arranges a collection of related items with shared layout and styling.",
    ko: "관련 항목을 공통 레이아웃과 스타일로 묶어 표시합니다.",
  },
  ListDivider: {
    en: "Separates sections while preserving the structure of a list.",
    ko: "목록 구조를 유지하면서 항목 사이를 구분합니다.",
  },
  ListItem: {
    en: "Wraps a row of content with optional actions at either end.",
    ko: "목록의 한 행을 구성하고 양쪽에 동작을 추가합니다.",
  },
  ListItemButton: {
    en: "Makes a list row interactive and supports a selected appearance.",
    ko: "목록 행에 동작을 연결하고 선택된 모습을 표시합니다.",
  },
  ListItemContent: {
    en: "Gives the main content of a list row the available space.",
    ko: "목록 행에서 아이콘과 동작을 제외한 공간을 본문에 할당합니다.",
  },
  ListItemDecorator: {
    en: "Aligns an icon or visual marker with the content of a list item.",
    ko: "목록 항목의 본문 옆에 아이콘이나 표시를 정렬합니다.",
  },
  ListSubheader: {
    en: "Labels a group of items inside a list.",
    ko: "목록 안에서 여러 항목을 묶는 소제목을 표시합니다.",
  },
  Menu: {
    en: "Anchors a popup list of actions to the trigger in a Dropdown.",
    ko: "Dropdown 안에서 트리거에 연결된 팝업 메뉴를 표시합니다.",
  },
  MenuButton: {
    en: "Toggles the associated menu and provides its positioning anchor.",
    ko: "연결된 메뉴를 열고 닫으며 메뉴 위치의 기준이 됩니다.",
  },
  MenuItem: {
    en: "An individual action in a Menu or MenuList with keyboard navigation.",
    ko: "Menu나 MenuList에서 키보드로 탐색하고 실행하는 항목입니다.",
  },
  MenuList: {
    en: "Renders an inline list of menu actions with keyboard navigation.",
    ko: "팝업 없이 키보드로 탐색할 수 있는 메뉴 목록을 표시합니다.",
  },
  Modal: {
    en: "Manages the backdrop, focus and portal for a blocking interaction.",
    ko: "사용자가 응답해야 하는 동안 배경과 포커스, 포털을 관리합니다.",
  },
  ModalClose: {
    en: "Requests that the surrounding modal close when the button is activated.",
    ko: "버튼을 누르면 상위 모달에 닫기를 요청합니다.",
  },
  ModalDialog: {
    en: "Defines the visible dialog surface and links the title and content to it.",
    ko: "대화상자의 보이는 영역을 만들고 제목과 본문을 연결합니다.",
  },
  ModalOverflow: {
    en: "Provides a scroll container around a dialog that may exceed the viewport height.",
    ko: "화면보다 긴 대화상자를 감싸 스크롤 영역을 만듭니다.",
  },
  Option: {
    en: "A selectable entry in a Select. Give each option a distinct value.",
    ko: "Select에서 선택할 수 있는 항목입니다. 항목마다 고유한 값을 지정합니다.",
  },
  Radio: {
    en: "Selects one value among mutually exclusive choices in a RadioGroup.",
    ko: "라디오 그룹의 여러 항목 중 하나를 선택합니다.",
  },
  RadioGroup: {
    en: "Shares the selected value, input name and layout among radio buttons.",
    ko: "라디오 버튼 사이에서 선택값과 입력 이름, 배치를 공유합니다.",
  },
  Select: {
    en: "Opens a list of options for single or multiple selection.",
    ko: "선택 목록을 열어 한 개 또는 여러 개의 옵션을 고릅니다.",
  },
  Sheet: {
    en: "Provides a themed background and foreground for a region of the page.",
    ko: "화면의 한 영역에 테마에 맞는 배경색과 글자색을 적용합니다.",
  },
  Skeleton: {
    en: "Reserves space for content while it loads.",
    ko: "콘텐츠가 로드되는 동안 표시할 공간을 미리 확보합니다.",
  },
  Slider: {
    en: "Selects a number or a range with draggable, keyboard-accessible thumbs.",
    ko: "키보드나 드래그로 손잡이를 옮겨 숫자 또는 범위를 선택합니다.",
  },
  Snackbar: {
    en: "Displays a temporary notification and can request dismissal after a delay.",
    ko: "짧은 알림을 표시하고 지정한 시간이 지나면 닫기를 요청합니다.",
  },
  Stack: {
    en: "Arranges children along one axis with consistent spacing.",
    ko: "한 축을 따라 자식 요소를 일정한 간격으로 배치합니다.",
  },
  Step: {
    en: "Links a step’s active, completed and disabled states to its indicator and button.",
    ko: "한 단계의 활성화, 완료, 비활성화 상태를 표시기와 버튼에 전달합니다.",
  },
  StepButton: {
    en: "Makes the label of a Step an interactive control.",
    ko: "단계 레이블을 누를 수 있는 버튼으로 만듭니다.",
  },
  StepIndicator: {
    en: "Displays a number, symbol or status inside a Step indicator.",
    ko: "단계 표시기에 번호나 기호, 상태를 표시합니다.",
  },
  Stepper: {
    en: "Shows an ordered sequence of steps with shared size and orientation.",
    ko: "공통 크기와 방향을 가진 단계 목록을 순서대로 표시합니다.",
  },
  SvgIcon: {
    en: "Wraps your own SVG paths with sizing, color and accessible title support.",
    ko: "앱의 SVG 경로를 감싸 크기와 색상, 접근 가능한 제목을 지정합니다.",
  },
  Switch: {
    en: "Toggles a binary setting and supports labels at both ends.",
    ko: "설정을 켜거나 끕니다. 양쪽에 상태 레이블을 넣을 수 있습니다.",
  },
  Tab: {
    en: "Selects the TabPanel with the matching value.",
    ko: "값이 같은 TabPanel을 선택합니다.",
  },
  TabList: {
    en: "Arranges the tab buttons and positions the shared underline.",
    ko: "탭 버튼을 나열하고 공통 밑줄의 위치를 정합니다.",
  },
  TabPanel: {
    en: "Shows the content associated with the selected tab.",
    ko: "선택된 탭에 연결된 내용을 표시합니다.",
  },
  Table: {
    en: "Styles a native table with configurable borders, striping and sticky rows.",
    ko: "HTML 표에 테두리와 줄무늬를 적용하고 특정 행을 고정합니다.",
  },
  Tabs: {
    en: "Coordinates a tab list and its panels by value and keyboard focus.",
    ko: "선택값과 키보드 포커스로 탭 목록과 패널을 연결합니다.",
  },
  Textarea: {
    en: "Accepts multiple lines of text and can grow between row limits.",
    ko: "여러 줄의 텍스트를 입력받고 지정한 줄 수 범위에서 높이를 조절합니다.",
  },
  ToggleButtonGroup: {
    en: "Controls one selected button or a set of selected buttons by value.",
    ko: "버튼의 값으로 단일 선택이나 다중 선택을 관리합니다.",
  },
  Tooltip: {
    en: "Shows a short label or description when its child is hovered, focused or held.",
    ko: "자식 요소에 포인터를 올리거나 포커스하거나 길게 누를 때 짧은 설명을 표시합니다.",
  },
  Typography: {
    en: "Styles text with a typographic level while keeping the choice of HTML element independent.",
    ko: "텍스트의 시각적 단계와 HTML 요소를 따로 지정합니다.",
  },
};
