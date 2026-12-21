import type { Translation } from "./components";

export const properties: Record<string, Translation> = {
  action: {
    en: "Receives an object with focusVisible() to move focus to the interactive element.",
    ko: "상호작용 요소에 포커스를 주는 focusVisible() 메서드를 받는 ref입니다.",
  },
  autoFocus: {
    en: "Moves focus to the control on mount.",
    ko: "처음 렌더링할 때 컨트롤로 포커스를 이동합니다.",
  },
  children: {
    en: "Content rendered inside the component.",
    ko: "컴포넌트 내부에 표시할 내용입니다.",
  },
  className: {
    en: "Adds classes to the root. Tailwind utilities can override its styles.",
    ko: "루트에 클래스를 추가합니다. Tailwind 유틸리티로 스타일을 바꿀 수 있습니다.",
  },
  color: {
    en: "Selects the palette used by the current variant.",
    ko: "현재 variant에 적용할 색상 팔레트를 선택합니다.",
  },
  disabled: {
    en: "Disables interaction and applies the disabled appearance.",
    ko: "조작을 막고 비활성 상태로 표시합니다.",
  },
  endDecorator: {
    en: "Places a node after the main content.",
    ko: "주요 내용 뒤에 표시할 요소입니다.",
  },
  focusVisibleClassName: {
    en: "Adds this class when the focus indicator is visible, for example after keyboard navigation.",
    ko: "키보드 탐색 등으로 포커스 표시가 나타날 때 이 클래스를 추가합니다.",
  },
  fullWidth: {
    en: "Expands the root to fill its container’s width.",
    ko: "루트 너비를 컨테이너에 맞춥니다.",
  },
  size: {
    en: "Sets the component’s size scale.",
    ko: "컴포넌트의 크기 단계를 지정합니다.",
  },
  startDecorator: {
    en: "Places a node before the main content.",
    ko: "주요 내용 앞에 표시할 요소입니다.",
  },
  tabIndex: {
    en: "Sets the control’s place in the tab order. Use −1 for programmatic focus only.",
    ko: "Tab 키 탐색 순서를 정합니다. −1을 지정하면 순차 탐색에서 제외됩니다.",
  },
  variant: {
    en: "Controls the background, border and emphasis.",
    ko: "배경과 테두리, 강조 방식을 지정합니다.",
  },
  loading: {
    en: "Shows the loading indicator and disables the button.",
    ko: "로딩 표시를 보여주고 버튼을 비활성화합니다.",
  },
  loadingIndicator: {
    en: "Replaces the built-in spinner. Give a custom progressbar an accessible name.",
    ko: "기본 진행 표시기를 교체합니다. 사용자 정의 progressbar에 접근 가능한 이름을 지정합니다.",
  },
  loadingPosition: {
    en: "Places the indicator at the start, center or end of the button.",
    ko: "진행 표시기를 버튼의 시작, 가운데, 끝 중 한 곳에 배치합니다.",
  },
  checked: {
    en: "Controls the checked state. Update it from event.target.checked.",
    ko: "선택 상태를 제어합니다. event.target.checked로 갱신합니다.",
  },
  defaultChecked: {
    en: "Initial checked state when the parent does not control checked.",
    ko: "checked를 직접 제어하지 않을 때의 초기 선택 상태입니다.",
  },
  onBlur: {
    en: "Runs when focus leaves the input.",
    ko: "입력 요소가 포커스를 잃을 때 호출됩니다.",
  },
  onChange: {
    en: "Receives the change event. Read the new value from event.target.value.",
    ko: "변경 이벤트를 받습니다. event.target.value에서 새 값을 읽습니다.",
  },
  onFocus: {
    en: "Runs when the input receives focus.",
    ko: "입력 요소에 포커스가 올 때 호출됩니다.",
  },
  onFocusVisible: {
    en: "Runs when the input receives keyboard-visible focus.",
    ko: "키보드 탐색 등으로 입력 요소에 포커스 표시가 나타날 때 호출됩니다.",
  },
  readOnly: {
    en: "Passes the read-only state to the input. For a checkbox or radio, control checked to lock its state.",
    ko: "입력 요소에 읽기 전용 상태를 전달합니다. 체크박스나 라디오 선택을 고정하려면 checked를 제어합니다.",
  },
  required: {
    en: "Marks the field as required.",
    ko: "필수 입력 필드로 지정합니다.",
  },
  checkedIcon: {
    en: "Replaces the mark shown when selected.",
    ko: "선택 상태에서 보이는 아이콘을 교체합니다.",
  },
  uncheckedIcon: {
    en: "Provides a mark for the unselected state.",
    ko: "선택하지 않은 상태에 표시할 아이콘입니다.",
  },
  disableIcon: {
    en: "Hides the icon and applies the selection styling to the action area.",
    ko: "아이콘을 숨기고 선택 스타일을 클릭 영역에 적용합니다.",
  },
  indeterminate: {
    en: "Shows a mixed mark and sets aria-checked to mixed. The native checked value stays independent.",
    ko: '일부 선택 표시와 aria-checked="mixed"를 적용합니다. 실제 체크 여부는 별도로 유지됩니다.',
  },
  indeterminateIcon: {
    en: "Replaces the mark shown for a mixed selection.",
    ko: "일부 선택 상태의 아이콘을 교체합니다.",
  },
  label: {
    en: "Labels the control. Clicking the label activates the input.",
    ko: "입력 요소의 레이블입니다. 레이블을 누르면 입력 요소가 동작합니다.",
  },
  name: {
    en: "Sets the field name submitted with the form.",
    ko: "폼을 제출할 때 사용할 필드 이름입니다.",
  },
  overlay: {
    en: "Extends the clickable area to the closest positioned ancestor.",
    ko: "클릭 영역을 위치 기준이 되는 가장 가까운 상위 요소까지 확장합니다.",
  },
  value: {
    en: "Controls the current value. Pair it with onChange.",
    ko: "현재 값을 제어합니다. onChange와 함께 사용합니다.",
  },
  defaultValue: {
    en: "Sets the initial value for uncontrolled use.",
    ko: "비제어 방식에서 초기값을 지정합니다.",
  },
  defaultListboxOpen: {
    en: "Opens the list on initial render in uncontrolled mode.",
    ko: "비제어 방식에서 처음부터 목록을 엽니다.",
  },
  indicator: {
    en: "Replaces the visual state indicator.",
    ko: "현재 상태를 보여주는 표시기를 교체합니다.",
  },
  listboxId: {
    en: "Sets the listbox ID referenced by the trigger.",
    ko: "트리거가 참조할 목록의 ID를 지정합니다.",
  },
  listboxOpen: {
    en: "Controls whether the list is open. Update it in onListboxOpenChange.",
    ko: "목록의 열림 상태를 제어합니다. onListboxOpenChange에서 갱신합니다.",
  },
  onClose: {
    en: "Runs when the component requests dismissal. Update controlled state in this callback.",
    ko: "닫기 요청이 있을 때 호출됩니다. 제어 방식에서는 이 콜백에서 상태를 갱신합니다.",
  },
  onListboxOpenChange: {
    en: "Receives true when the list opens and false when it closes.",
    ko: "목록을 열 때 true, 닫을 때 false를 받습니다.",
  },
  placeholder: {
    en: "Text or content shown while the field is empty.",
    ko: "필드가 비었을 때 보여주는 내용입니다.",
  },
  multiple: {
    en: "Allows several selections. Use an array for the selected values.",
    ko: "여러 항목을 선택할 수 있습니다. 선택값은 배열로 전달합니다.",
  },
  getSerializedValue: {
    en: "Converts the selected option metadata to the hidden form field value. Multiple values use a JSON array by default.",
    ko: "선택한 옵션 정보를 숨겨진 필드의 제출값으로 변환합니다. 다중 선택은 기본적으로 JSON 배열을 사용합니다.",
  },
  renderValue: {
    en: "Formats selected option metadata for display. The default joins the option labels with commas.",
    ko: "선택한 옵션 정보를 화면에 표시할 내용으로 바꿉니다. 기본값은 레이블을 쉼표로 연결합니다.",
  },
  autoComplete: {
    en: "Passes a browser autofill hint such as email or given-name to the field.",
    ko: "email이나 given-name 같은 브라우저 자동 완성 힌트를 입력 요소에 전달합니다.",
  },
  autoHighlight: {
    en: "Highlights the first matching option automatically.",
    ko: "일치하는 첫 번째 항목을 자동으로 강조합니다.",
  },
  autoSelect: {
    en: "Commits the highlighted option on blur when selection is eligible.",
    ko: "포커스를 잃을 때 선택 가능한 강조 항목을 확정합니다.",
  },
  blurOnSelect: {
    en: "Blurs the field after a selection. Limit the behavior to mouse or touch with a string value.",
    ko: "선택 후 입력 포커스를 해제합니다. mouse나 touch로 특정 입력 방식에만 적용할 수 있습니다.",
  },
  clearIcon: {
    en: "Replaces the glyph on the clear button.",
    ko: "지우기 버튼의 아이콘을 교체합니다.",
  },
  clearOnBlur: {
    en: "Clears uncommitted text when the field loses focus.",
    ko: "포커스를 잃으면 선택으로 확정하지 않은 텍스트를 지웁니다.",
  },
  clearOnEscape: {
    en: "Clears the selection on Escape when the popup is already closed.",
    ko: "이미 팝업이 닫혀 있을 때 Escape를 누르면 선택을 지웁니다.",
  },
  clearText: {
    en: "Accessible label for the clear button. Localize it for your app.",
    ko: "지우기 버튼의 접근 가능한 이름입니다. 앱 언어에 맞게 바꿉니다.",
  },
  closeText: {
    en: "Accessible label of the button that closes the popup.",
    ko: "팝업을 닫는 버튼의 접근 가능한 이름입니다.",
  },
  componentName: {
    en: "Name used in hook diagnostics. Autocomplete supplies its component name internally.",
    ko: "훅의 진단 메시지에 사용하는 이름입니다. Autocomplete가 내부에서 이름을 제공합니다.",
  },
  disableClearable: {
    en: "Removes the clear action and disallows an empty single selection.",
    ko: "지우기 동작을 없애고 단일 선택에서 빈 값을 허용하지 않습니다.",
  },
  disableCloseOnSelect: {
    en: "Keeps the options open after a choice.",
    ko: "항목을 선택한 뒤에도 목록을 열어 둡니다.",
  },
  disabledItemsFocusable: {
    en: "Allows the keyboard highlight to land on disabled options without selecting them.",
    ko: "비활성 항목을 선택하지 않고도 키보드로 강조할 수 있습니다.",
  },
  disableListWrap: {
    en: "Stops keyboard navigation at the first and last items.",
    ko: "키보드 탐색이 처음과 마지막 항목에서 멈춥니다.",
  },
  filterOptions: {
    en: "Returns the options to display for the input text. Return the original list for server-side filtering.",
    ko: "입력한 글자에 따라 표시할 옵션을 반환합니다. 서버에서 필터링한다면 받은 목록을 그대로 반환합니다.",
  },
  filterSelectedOptions: {
    en: "Removes selected choices from the suggestion list.",
    ko: "이미 선택한 항목을 후보 목록에서 제외합니다.",
  },
  forcePopupIcon: {
    en: "Forces the popup toggle on or off. Auto usually hides it for free text.",
    ko: "목록 전환 아이콘을 강제로 표시하거나 숨깁니다. auto에서는 자유 입력 시 보통 숨깁니다.",
  },
  freeSolo: {
    en: "Accepts arbitrary text in addition to listed options. Handle string values in callbacks.",
    ko: "목록에 없는 텍스트도 받습니다. 콜백에서 문자열 값도 처리하세요.",
  },
  getLimitTagsText: {
    en: "Formats the number of selected tags hidden by limitTags.",
    ko: "limitTags로 숨긴 태그 개수를 표시할 내용을 반환합니다.",
  },
  getOptionDisabled: {
    en: "Return true to prevent selection of a particular option.",
    ko: "해당 옵션을 선택하지 못하게 하려면 true를 반환합니다.",
  },
  getOptionKey: {
    en: "Provides a stable key for each item when labels may repeat.",
    ko: "레이블이 중복될 수 있을 때 항목별로 고유한 키를 지정합니다.",
  },
  getOptionLabel: {
    en: "Returns the option’s display text. Support raw strings in freeSolo mode.",
    ko: "옵션을 표시할 문자열을 반환합니다. freeSolo에서는 문자열 자체도 처리합니다.",
  },
  groupBy: {
    en: "Returns the heading for an option’s group. Sort by this key to keep groups together.",
    ko: "옵션이 속할 그룹의 제목을 반환합니다. 같은 키로 미리 정렬하면 그룹이 나뉘지 않습니다.",
  },
  handleHomeEndKeys: {
    en: "Lets Home and End move the highlight to the list boundaries while open.",
    ko: "목록이 열리면 Home과 End로 첫 항목과 마지막 항목을 강조합니다.",
  },
  includeInputInList: {
    en: "Includes the input when cycling through highlighted options.",
    ko: "키보드로 강조 항목을 전환할 때 입력 요소도 포함합니다.",
  },
  inputValue: {
    en: "Controls the text in the field independently of the selected option.",
    ko: "선택된 옵션과 별도로 입력창의 텍스트를 제어합니다.",
  },
  isOptionEqualToValue: {
    en: "Compares an option to the value. Compare stable IDs if objects are recreated.",
    ko: "옵션과 현재 값이 같은지 판단합니다. 객체를 다시 생성한다면 고유 ID를 비교합니다.",
  },
  limitTags: {
    en: "Maximum visible tags when unfocused. Use −1 for no limit.",
    ko: "포커스가 없을 때 보여줄 태그 수입니다. −1이면 제한이 없습니다.",
  },
  loadingText: {
    en: "Message shown while loading when no options are available.",
    ko: "불러오는 동안 표시할 옵션이 없을 때 보여줄 메시지입니다.",
  },
  noOptionsText: {
    en: "Message for a query with no matching options.",
    ko: "검색 결과가 없을 때 표시하는 메시지입니다.",
  },
  onHighlightChange: {
    en: "Receives the highlighted option or null and the keyboard, mouse or touch reason.",
    ko: "강조한 옵션 또는 null과 keyboard, mouse, touch 중 변경 원인을 받습니다.",
  },
  onInputChange: {
    en: "Receives the new input text and reason. Use it to control inputValue.",
    ko: "새 입력 문자열과 변경 원인을 받습니다. inputValue를 갱신할 때 사용합니다.",
  },
  onOpen: {
    en: "Runs when the popup requests to open.",
    ko: "팝업 열기 요청이 있을 때 호출됩니다.",
  },
  open: {
    en: "Controls visibility. Handle open and close requests in the parent.",
    ko: "열림 상태를 제어합니다. 상위 요소에서 열기와 닫기 요청을 처리합니다.",
  },
  openOnFocus: {
    en: "Opens the list when the input receives focus.",
    ko: "입력 요소에 포커스가 오면 목록을 엽니다.",
  },
  openText: {
    en: "Accessible label for the button that opens the popup.",
    ko: "팝업을 여는 버튼의 접근 가능한 이름입니다.",
  },
  options: {
    en: "Array of available choices. For objects, provide a label or getOptionLabel.",
    ko: "선택할 수 있는 항목 배열입니다. 객체에는 label 속성이나 getOptionLabel을 제공하세요.",
  },
  popupIcon: {
    en: "Replaces the icon that toggles the suggestion list.",
    ko: "후보 목록을 여닫는 아이콘을 교체합니다.",
  },
  renderGroup: {
    en: "Renders a group from its key, heading and option children.",
    ko: "그룹 키와 제목, 옵션 자식 요소를 받아 그룹을 렌더링합니다.",
  },
  renderOption: {
    en: "Renders a suggestion with its selection state. Apply the supplied props to the option element.",
    ko: "선택 상태를 받아 후보를 표시합니다. 전달받은 속성을 옵션 요소에 적용합니다.",
  },
  renderTags: {
    en: "Customizes selected items in multiple mode. Use getTagProps for each index.",
    ko: "다중 선택된 항목의 표시 방식을 바꿉니다. 각 인덱스에 getTagProps를 사용합니다.",
  },
  selectOnFocus: {
    en: "Selects the current text when focus enters the field.",
    ko: "입력 필드에 포커스가 오면 현재 텍스트를 선택합니다.",
  },
  unstable_classNamePrefix: {
    en: "Experimental prefix for the hook’s state classes. Leave unchanged with the packaged CSS.",
    ko: "훅의 상태 클래스에 붙는 실험적 접두사입니다. 기본 CSS를 사용할 때는 유지하세요.",
  },
  unstable_isActiveElementInListbox: {
    en: "Experimental check for focus inside a custom listbox. Receives its ref.",
    ko: "사용자 정의 목록 내부에 포커스가 있는지 검사하는 실험적 함수입니다. 목록 ref를 받습니다.",
  },
  error: {
    en: "Applies the error state. Use a linked helper message to explain what to correct.",
    ko: "오류 상태를 적용합니다. 연결된 도움말에 수정할 내용을 설명하세요.",
  },
  id: {
    en: "Identifies the field for labels and accessible descriptions.",
    ko: "레이블과 접근성 설명에 연결할 필드 ID입니다.",
  },
  onClick: {
    en: "Receives a click on the interactive element.",
    ko: "상호작용 요소의 클릭 이벤트를 받습니다.",
  },
  onKeyDown: {
    en: "Receives the keyboard event when a key is pressed in the field.",
    ko: "입력 요소에서 키를 누를 때 이벤트를 받습니다.",
  },
  onKeyUp: {
    en: "Receives the keyboard event when a key is released in the field.",
    ko: "입력 요소에서 키를 뗄 때 이벤트를 받습니다.",
  },
  type: {
    en: "Sets the HTML input type. Choose email, password or another supported type.",
    ko: "HTML 입력 타입을 지정합니다. email이나 password 등을 사용합니다.",
  },
  minRows: {
    en: "Minimum number of visible text rows.",
    ko: "표시할 텍스트의 최소 줄 수입니다.",
  },
  maxRows: {
    en: "Maximum visible rows before the text area scrolls.",
    ko: "스크롤을 시작하기 전까지 표시할 최대 줄 수입니다.",
  },
  accordionId: {
    en: "ID used to connect the summary button and its details region.",
    ko: "요약 버튼과 세부 영역을 연결하는 ID입니다.",
  },
  active: {
    en: "Marks the current step. Update this when navigation changes.",
    ko: "현재 단계를 표시합니다. 단계 이동 시 갱신합니다.",
  },
  alt: {
    en: "Alternative text on the image. The first character can appear as a fallback.",
    ko: "이미지의 대체 텍스트입니다. 이미지를 표시할 수 없으면 첫 글자가 대신 나타날 수 있습니다.",
  },
  badgeContent: {
    en: "Number or node rendered inside the badge. A zero count is hidden unless showZero is set.",
    ko: "배지 안에 넣을 숫자나 요소입니다. 0은 showZero를 지정해야 표시됩니다.",
  },
  badgeInset: {
    en: "Adjusts the badge’s distance from the edges. Use a CSS inset value or a number of pixels.",
    ko: "배지와 가장자리 사이의 거리를 CSS inset 값이나 픽셀 단위 숫자로 지정합니다.",
  },
  borderAxis: {
    en: "Chooses horizontal, vertical or both sets of cell borders. Between variants omit outside edges.",
    ko: "셀 테두리의 방향을 정합니다. Between으로 끝나는 값은 바깥쪽 테두리를 생략합니다.",
  },
  buttonFlex: {
    en: "Sets the flex value for child buttons. Use 1 for equal shares of available space.",
    ko: "자식 버튼의 flex 값을 지정합니다. 1이면 남는 공간을 균등하게 나눕니다.",
  },
  columnSpacing: {
    en: "Sets the horizontal gap between grid items, overriding spacing on this axis.",
    ko: "그리드 열 사이 간격입니다. 가로 방향의 spacing보다 우선합니다.",
  },
  columns: {
    en: "Number of columns available to children at each breakpoint.",
    ko: "중단점별로 자식 항목이 사용할 수 있는 전체 열 수를 지정합니다.",
  },
  completed: {
    en: "Marks a finished step. Supply the finished icon in indicator.",
    ko: "완료된 단계를 표시합니다. 완료 아이콘은 indicator로 전달합니다.",
  },
  container: {
    en: "Target element for the portal, or a function that returns it. Defaults to the document body.",
    ko: "포털을 추가할 요소 또는 그 요소를 반환하는 함수입니다. 기본 위치는 문서의 body입니다.",
  },
  defaultExpanded: {
    en: "Opens this section initially in uncontrolled mode.",
    ko: "비제어 방식에서 처음부터 이 영역을 펼칩니다.",
  },
  direction: {
    en: "Sets the text direction for positioning or keyboard navigation.",
    ko: "배치나 키보드 탐색에 사용할 텍스트 방향입니다.",
  },
  disableDivider: {
    en: "Removes the separator between adjacent sections.",
    ko: "인접한 영역 사이의 구분선을 없앱니다.",
  },
  disableGutters: {
    en: "Removes horizontal padding at both edges.",
    ko: "양쪽 가장자리의 가로 안쪽 여백을 제거합니다.",
  },
  disableIndicator: {
    en: "Hides the line identifying the active tab.",
    ko: "활성 탭을 나타내는 선을 숨깁니다.",
  },
  disableUnderline: {
    en: "Removes the line beneath the tab list.",
    ko: "탭 목록의 밑줄을 제거합니다.",
  },
  divider: {
    en: "Inserts this node between adjacent children.",
    ko: "인접한 자식 요소 사이에 이 요소를 삽입합니다.",
  },
  endAction: {
    en: "Places a secondary action after the row content.",
    ko: "행 내용 뒤에 보조 동작을 배치합니다.",
  },
  expanded: {
    en: "Controls whether the details are visible. Update it from onChange.",
    ko: "세부 내용의 표시 여부를 제어합니다. onChange에서 값을 갱신합니다.",
  },
  fixed: {
    en: "Uses breakpoint widths rather than continuously growing with the viewport.",
    ko: "화면 너비가 중단점을 지날 때마다 컨테이너 너비를 단계적으로 바꿉니다.",
  },
  flex: {
    en: "Lets the media frame grow or shrink as a flex item.",
    ko: "미디어 영역이 flex 항목으로 늘어나거나 줄어들 수 있게 합니다.",
  },
  fontSize: {
    en: "Sets the icon’s font size using the typography scale or inherited text size.",
    ko: "타이포그래피 단계나 상속한 글자 크기로 아이콘의 font-size를 설정합니다.",
  },
  gutterBottom: {
    en: "Adds space below the text block.",
    ko: "텍스트 블록 아래에 여백을 추가합니다.",
  },
  height: {
    en: "Explicit placeholder height. Numeric values use pixels.",
    ko: "자리 표시자의 높이입니다. 숫자는 픽셀로 해석합니다.",
  },
  hoverRow: {
    en: "Highlights the row under the pointer.",
    ko: "포인터가 있는 행을 강조합니다.",
  },
  htmlColor: {
    en: "Sets the SVG color attribute directly.",
    ko: "SVG의 color 속성에 값을 직접 지정합니다.",
  },
  indicatorInset: {
    en: "Insets the active line from both ends of the tab.",
    ko: "활성 표시선을 탭의 양 끝에서 안쪽으로 줄입니다.",
  },
  indicatorPlacement: {
    en: "Positions the active line on an edge. The default follows the parent tabs’ orientation.",
    ko: "활성 표시선의 위치를 설정합니다. 기본 위치는 상위 탭의 배치 방향을 따릅니다.",
  },
  inheritViewBox: {
    en: "Uses the supplied SVG component’s own viewBox.",
    ko: "전달한 SVG 컴포넌트의 자체 viewBox를 사용합니다.",
  },
  inset: {
    en: "Aligns the separator with nearby content or lets it span the full width.",
    ko: "구분선을 주변 내용에 맞춰 들여쓰거나 전체 너비로 표시합니다.",
  },
  invertedColors: {
    en: "Adjusts the colors of descendants for contrast on a soft or solid surface.",
    ko: "soft나 solid 배경에서 대비를 확보하도록 하위 컴포넌트의 색상을 조정합니다.",
  },
  invisible: {
    en: "Hides the badge while retaining its child.",
    ko: "자식 요소를 유지하고 배지만 숨깁니다.",
  },
  level: {
    en: "Selects the text style, including size, weight and line height.",
    ko: "크기, 굵기와 줄 높이를 포함한 텍스트 단계를 선택합니다.",
  },
  levelMapping: {
    en: "Maps typography levels to HTML tags. An explicit component takes precedence.",
    ko: "타이포그래피 단계별 HTML 태그를 지정합니다. component를 직접 지정하면 그 값이 우선합니다.",
  },
  marker: {
    en: "CSS list marker such as disc or decimal.",
    ko: "disc나 decimal 같은 CSS 목록 표식입니다.",
  },
  max: {
    en: "Largest selectable number.",
    ko: "선택할 수 있는 최댓값입니다.",
  },
  maxHeight: {
    en: "Caps the media height even when the requested ratio would be taller.",
    ko: "지정한 비율로 계산한 높이가 더 크더라도 이 값으로 제한합니다.",
  },
  maxWidth: {
    en: "Caps the dialog width. Use a breakpoint key, a number in pixels or a CSS width.",
    ko: "대화상자의 최대 너비를 중단점 키, 픽셀 단위 숫자 또는 CSS 너비로 지정합니다.",
  },
  min: {
    en: "Smallest selectable number and origin for step increments.",
    ko: "선택할 수 있는 최솟값이자 step 간격의 기준점입니다.",
  },
  minHeight: {
    en: "Keeps the media at least this tall when the container narrows.",
    ko: "컨테이너가 좁아져도 미디어가 유지할 최소 높이입니다.",
  },
  minWidth: {
    en: "Sets the minimum dialog width using a breakpoint key, a number in pixels or a CSS width.",
    ko: "대화상자의 최소 너비를 중단점 키, 픽셀 단위 숫자 또는 CSS 너비로 지정합니다.",
  },
  nested: {
    en: "Prepares a list item to contain a nested list.",
    ko: "목록 항목 안에 다른 목록을 넣을 수 있도록 배치를 조정합니다.",
  },
  noWrap: {
    en: "Keeps text on one line and truncates overflow when width is constrained.",
    ko: "너비가 제한된 경우 텍스트를 한 줄로 유지하고 넘치는 부분을 생략합니다.",
  },
  objectFit: {
    en: "Controls how the first image or video fills its frame. Cover crops and contain preserves the entire image.",
    ko: "첫 이미지나 동영상이 영역을 채우는 방식입니다. cover는 일부를 자르고 contain은 전체를 보여줍니다.",
  },
  offset: {
    en: "Moves the grid item by a column count. Auto consumes available space before the item.",
    ko: "그리드 항목 앞에 지정한 열 수만큼 공간을 둡니다. auto는 남는 공간을 사용합니다.",
  },
  orientation: {
    en: "Sets the layout axis for this component.",
    ko: "컴포넌트의 가로 또는 세로 배치 방향을 정합니다.",
  },
  ratio: {
    en: "Width divided by height. Pass a number or a proportion such as 16 / 9.",
    ko: "너비를 높이로 나눈 값입니다. 숫자나 16 / 9 같은 비율 문자열을 지정합니다.",
  },
  rowSpacing: {
    en: "Sets the vertical gap between grid items, overriding spacing on this axis.",
    ko: "그리드 행 사이 간격입니다. 세로 방향의 spacing보다 우선합니다.",
  },
  selected: {
    en: "Applies selected styling. Manage the selected item in your application.",
    ko: "선택 스타일을 적용합니다. 선택한 항목은 앱에서 관리합니다.",
  },
  selectionFollowsFocus: {
    en: "Activates a tab when it receives focus. Otherwise use Enter or Space to activate it.",
    ko: "포커스가 이동한 탭을 바로 활성화합니다. 끄면 Enter나 Space로 활성화합니다.",
  },
  separator: {
    en: "Element or text placed between path segments.",
    ko: "경로 항목 사이에 넣을 요소나 문자열입니다.",
  },
  shapeRendering: {
    en: "Sets the SVG shape-rendering hint for edge smoothing.",
    ko: "SVG 도형 가장자리의 렌더링 방식을 지정합니다.",
  },
  showZero: {
    en: "Displays the badge when its numeric content is zero.",
    ko: "숫자가 0일 때도 배지를 표시합니다.",
  },
  spacing: {
    en: "Gap between children in 8px units or CSS lengths. Arrays start at 0px and follow all breakpoints in ascending order.",
    ko: "8px 단위 숫자 또는 CSS 길이로 자식 요소 사이의 간격을 지정합니다. 배열은 0px부터 전체 중단점을 너비순으로 따릅니다.",
  },
  src: {
    en: "URL of the image displayed inside the avatar.",
    ko: "아바타에 표시할 이미지 URL입니다.",
  },
  srcSet: {
    en: "Image candidates for different resolutions or widths.",
    ko: "해상도나 너비에 따라 선택할 이미지 후보 목록입니다.",
  },
  startAction: {
    en: "Places a secondary action before the row content.",
    ko: "행 내용 앞에 보조 동작을 배치합니다.",
  },
  sticky: {
    en: "Keeps this element visible at the edge of a scrolling region.",
    ko: "스크롤 영역 가장자리에 이 요소를 고정합니다.",
  },
  stickyFooter: {
    en: "Pins the footer to the bottom of the scroll container.",
    ko: "표 바닥글을 스크롤 영역 하단에 고정합니다.",
  },
  stickyHeader: {
    en: "Pins the header to the top of the scroll container.",
    ko: "표 머리글을 스크롤 영역 상단에 고정합니다.",
  },
  stripe: {
    en: "Shades alternating body rows. Choose odd or even to select the starting row.",
    ko: "본문 행을 번갈아 강조합니다. odd는 홀수 행, even은 짝수 행을 사용합니다.",
  },
  tabFlex: {
    en: "Sets the flex value of each tab. Use 1 for equal widths.",
    ko: "각 탭의 flex 값을 지정합니다. 1이면 너비가 같아집니다.",
  },
  textColor: {
    en: "Overrides the displayed text color with a CSS color.",
    ko: "텍스트 색상을 CSS 색상값으로 바꿉니다.",
  },
  titleAccess: {
    en: "Inserts an SVG title for an accessible name. Omit for decorative icons.",
    ko: "접근 가능한 이름을 제공하는 SVG title을 추가합니다. 장식용 아이콘은 생략합니다.",
  },
  underline: {
    en: "Shows the underline always, on hover or never.",
    ko: "밑줄을 항상 표시하거나 포인터를 올렸을 때만 표시하거나 숨깁니다.",
  },
  underlinePlacement: {
    en: "Chooses which edge of the tab list has an underline.",
    ko: "탭 목록에서 밑줄을 표시할 가장자리를 선택합니다.",
  },
  unstable_level: {
    en: "Internal nesting depth used to share parent grid settings. Leave it to Grid for normal layouts.",
    ko: "상위 그리드 설정을 공유하기 위한 내부 중첩 깊이입니다. 보통 Grid가 결정하도록 둡니다.",
  },
  useFlexGap: {
    en: "Uses CSS gap in place of margins between children.",
    ko: "자식 사이의 여백을 CSS gap으로 적용합니다.",
  },
  viewBox: {
    en: "SVG coordinate system in min-x, min-y, width and height order.",
    ko: "최소 x, 최소 y, 너비, 높이 순서로 지정하는 SVG 좌표계입니다.",
  },
  width: {
    en: "Explicit placeholder width. Numeric values use pixels.",
    ko: "자리 표시자의 너비입니다. 숫자는 픽셀로 해석합니다.",
  },
  wrap: {
    en: "Controls whether overflowing items can continue on a new line.",
    ko: "한 줄을 넘긴 항목을 다음 줄에 배치할지 결정합니다.",
  },
  actions: {
    en: "Ref to the menu’s dispatch(action) and resetHighlight() functions.",
    ko: "메뉴의 dispatch(action)과 resetHighlight() 함수를 받는 ref입니다.",
  },
  anchor: {
    en: "Edge of the viewport from which the drawer opens.",
    ko: "서랍 패널을 열 때 기준이 되는 화면 가장자리입니다.",
  },
  anchorEl: {
    en: "Element or virtual reference used to position the popup. A Dropdown normally supplies the trigger.",
    ko: "팝업 위치를 정할 요소 또는 가상 기준점입니다. 보통 Dropdown의 트리거를 사용합니다.",
  },
  anchorOrigin: {
    en: "Combines vertical and horizontal positions to choose the anchor point.",
    ko: "세로 위치와 가로 위치를 함께 지정해 기준점을 정합니다.",
  },
  animation: {
    en: "Chooses a pulse or wave effect. Pass false to turn animation off.",
    ko: "맥박이나 물결 효과를 선택합니다. false를 전달하면 움직임을 끕니다.",
  },
  animationDuration: {
    en: "Animation length in milliseconds. The snackbar waits this long before unmounting.",
    ko: "애니메이션 시간입니다. 닫은 뒤 지정한 밀리초만큼 기다렸다가 요소를 제거합니다.",
  },
  "aria-label": {
    en: "Accessible name for a single thumb. Use getAriaLabel for ranges.",
    ko: "단일 손잡이의 접근 가능한 이름입니다. 범위에는 getAriaLabel을 사용합니다.",
  },
  "aria-labelledby": {
    en: "ID of the visible label for the slider.",
    ko: "슬라이더의 보이는 레이블을 가리키는 ID입니다.",
  },
  "aria-valuetext": {
    en: "Human-readable description of the current value for assistive technology.",
    ko: "보조 기술이 읽을 수 있도록 현재 값을 설명하는 문자열입니다.",
  },
  arrow: {
    en: "Shows an arrow pointing from the tooltip toward its trigger.",
    ko: "도움말에서 트리거 쪽을 가리키는 화살표를 표시합니다.",
  },
  autoHideDuration: {
    en: "Milliseconds until an automatic close request. Null disables the timer.",
    ko: "자동 닫기 요청까지의 시간입니다. 밀리초 단위이며 null이면 타이머를 끕니다.",
  },
  classes: {
    en: "Class-name overrides declared by the slider hook. Prefer slotProps for targeting individual parts.",
    ko: "슬라이더 훅에 정의된 클래스 이름 설정입니다. 개별 요소의 스타일에는 slotProps를 권장합니다.",
  },
  defaultOpen: {
    en: "Initial open state when the popup is uncontrolled.",
    ko: "비제어 팝업의 초기 열림 상태입니다.",
  },
  describeChild: {
    en: "Treats the title as a description instead of the trigger’s accessible name. Name the trigger separately.",
    ko: "title을 트리거의 접근성 설명으로 사용합니다. 트리거 이름은 별도로 지정합니다.",
  },
  determinate: {
    en: "Shows the percentage supplied in value. Turn off for work with unknown duration.",
    ko: "value에 지정한 진행률을 표시합니다. 소요 시간을 알 수 없는 작업에서는 끕니다.",
  },
  disableAutoFocus: {
    en: "Skips moving focus inside on open. Provide an accessible initial focus target if overriding this behavior.",
    ko: "열릴 때 내부로 포커스를 이동하지 않습니다. 직접 초기 포커스를 지정할 때 사용합니다.",
  },
  disableEnforceFocus: {
    en: "Allows focus to leave the open modal. Keep focus contained for modal interactions.",
    ko: "모달이 열린 상태에서 바깥으로 포커스 이동을 허용합니다. 일반적인 모달에서는 기본 동작을 유지하세요.",
  },
  disableEscapeKeyDown: {
    en: "Prevents Escape from requesting close. Provide a visible close action.",
    ko: "Escape 키로 닫기를 요청하지 않게 합니다. 화면에 닫기 동작을 제공하세요.",
  },
  disableFocusListener: {
    en: "Prevents focus from opening the tooltip.",
    ko: "포커스로 도움말이 열리지 않게 합니다.",
  },
  disableHoverListener: {
    en: "Prevents pointer hover from opening the tooltip.",
    ko: "포인터를 올려도 도움말을 열지 않습니다.",
  },
  disableInteractive: {
    en: "Closes the tooltip as the pointer leaves the trigger, even when moving onto the tooltip.",
    ko: "트리거에서 도움말로 포인터를 옮겨도 도움말을 닫습니다.",
  },
  disablePortal: {
    en: "Keeps the popup under its parent in the DOM. Watch for clipping by overflow.",
    ko: "팝업을 DOM의 상위 요소 안에 유지합니다. overflow로 잘리는지 확인하세요.",
  },
  disableRestoreFocus: {
    en: "Skips restoring focus to the previous element after closing.",
    ko: "닫은 뒤 원래 요소로 포커스를 되돌리지 않습니다.",
  },
  disableScrollLock: {
    en: "Allows the page behind the modal to scroll while it is open.",
    ko: "모달이 열려 있어도 뒷페이지 스크롤을 허용합니다.",
  },
  disableSwap: {
    en: "Prevents the active thumb from crossing another thumb when adjusting a range.",
    ko: "범위를 조절할 때 움직이는 손잡이가 다른 손잡이를 넘어가지 않게 합니다.",
  },
  disableTouchListener: {
    en: "Disables long-press activation on touch screens.",
    ko: "터치 화면에서 길게 눌러 도움말을 여는 동작을 끕니다.",
  },
  disableWindowBlurListener: {
    en: "Keeps the auto-hide timer running while the browser window lacks focus.",
    ko: "브라우저 창에서 포커스가 사라져도 자동 닫기 타이머를 유지합니다.",
  },
  enterDelay: {
    en: "Delay in milliseconds before showing the tooltip.",
    ko: "도움말이 나타나기 전까지 기다리는 시간입니다. 밀리초 단위입니다.",
  },
  enterNextDelay: {
    en: "Shorter or longer opening delay in milliseconds when another tooltip was recently shown.",
    ko: "다른 도움말을 최근에 표시했다면 이 대기 시간으로 바꿉니다. 밀리초 단위입니다.",
  },
  enterTouchDelay: {
    en: "Time in milliseconds to hold a touch before opening.",
    ko: "터치로 열기 위해 누르고 있어야 하는 시간입니다. 밀리초 단위입니다.",
  },
  followCursor: {
    en: "Positions the tooltip near the moving pointer.",
    ko: "도움말이 포인터의 움직임을 따라가도록 합니다.",
  },
  getAriaLabel: {
    en: "Returns the accessible name of each thumb by its zero-based index.",
    ko: "0부터 시작하는 인덱스별로 각 손잡이의 접근 가능한 이름을 반환합니다.",
  },
  getAriaValueText: {
    en: "Formats a value and thumb index for a screen reader. Include units if meaningful.",
    ko: "값과 손잡이 인덱스를 받아 화면 읽기 프로그램용 문구를 반환합니다. 필요하면 단위를 포함합니다.",
  },
  hideBackdrop: {
    en: "Removes the backdrop without removing the modal content.",
    ko: "모달 내용은 유지하고 배경 덮개를 숨깁니다.",
  },
  isRtl: {
    en: "Reverses horizontal movement for right-to-left layouts.",
    ko: "오른쪽에서 왼쪽으로 읽는 레이아웃에 맞게 가로 이동을 반대로 바꿉니다.",
  },
  keepMounted: {
    en: "Keeps hidden content in the DOM, preserving its local state.",
    ko: "숨긴 내용을 DOM에 남겨 내부 상태를 유지합니다.",
  },
  key: {
    en: "Give consecutive messages distinct React keys so each receives a fresh timer.",
    ko: "연속된 알림마다 다른 React 키를 지정해 타이머를 새로 시작합니다.",
  },
  layout: {
    en: "Centers the dialog or stretches it across the viewport.",
    ko: "대화상자를 가운데 놓거나 화면 전체로 확장합니다.",
  },
  leaveDelay: {
    en: "Delay in milliseconds before hiding the tooltip on pointer exit.",
    ko: "포인터가 벗어난 뒤 도움말을 숨기기까지의 밀리초 단위 시간입니다.",
  },
  leaveTouchDelay: {
    en: "Delay in milliseconds before hiding the tooltip after touch ends.",
    ko: "터치를 마친 뒤 도움말을 숨기기까지의 밀리초 단위 시간입니다.",
  },
  marks: {
    en: "True adds a mark at each step. Supply an array of values and optional labels for custom marks.",
    ko: "true이면 각 간격에 눈금을 표시합니다. 사용자 정의 눈금은 값과 선택적 레이블이 있는 배열로 전달합니다.",
  },
  modifiers: {
    en: "Popper modifiers for placement, offsets or overflow handling.",
    ko: "팝업 위치와 간격, 넘침 처리를 조정할 Popper 수정자 배열입니다.",
  },
  onChangeCommitted: {
    en: "Receives the final value when an adjustment finishes, such as pointer release.",
    ko: "포인터를 놓는 등 값 조절을 마쳤을 때 최종값을 받습니다.",
  },
  onDelete: {
    en: "Called by clicking the delete button or using its deletion keys. Remove the item in the parent.",
    ko: "삭제 버튼이나 삭제 키로 호출합니다. 상위 요소의 상태에서 항목을 제거하세요.",
  },
  onItemsChange: {
    en: "Receives the registered menu item IDs when the list changes.",
    ko: "목록이 바뀌면 등록된 메뉴 항목의 ID 배열을 받습니다.",
  },
  onOpenChange: {
    en: "Receives the triggering event and the requested open state.",
    ko: "동작을 일으킨 이벤트와 변경할 열림 상태를 받습니다.",
  },
  onUnmount: {
    en: "Runs after the closing animation when the notification leaves the DOM.",
    ko: "닫기 애니메이션을 마치고 알림을 DOM에서 제거할 때 호출됩니다.",
  },
  placement: {
    en: "Preferred position relative to the trigger. The popup may flip near the viewport edge.",
    ko: "트리거 기준으로 선호하는 위치입니다. 화면 가장자리에서는 반대쪽에 나타날 수 있습니다.",
  },
  popperOptions: {
    en: "Additional Popper configuration, including strategy and modifiers.",
    ko: "위치 계산 전략이나 수정자 같은 추가 Popper 설정입니다.",
  },
  popperRef: {
    en: "Receives the underlying Popper instance for manual position updates.",
    ko: "위치를 직접 갱신할 수 있도록 Popper 인스턴스를 받습니다.",
  },
  resumeHideDuration: {
    en: "Delay after user interaction ends. Defaults to half of autoHideDuration when a timer is enabled.",
    ko: "사용자 조작이 끝난 후부터 닫기까지의 시간입니다. 타이머를 쓰면 기본값은 autoHideDuration의 절반입니다.",
  },
  role: {
    en: "ARIA role for the message. Use status for less urgent announcements.",
    ko: "메시지의 ARIA 역할입니다. 덜 긴급한 안내에는 status를 사용합니다.",
  },
  rootRef: {
    en: "Ref to the slider root element used for interaction geometry.",
    ko: "조작 위치를 계산할 슬라이더 루트 요소의 ref입니다.",
  },
  scale: {
    en: "Maps a raw value to the displayed scale, for example to convert units.",
    ko: "원래 값을 표시할 척도로 변환합니다. 단위 변환에 사용할 수 있습니다.",
  },
  shiftStep: {
    en: "Larger increment for Shift with arrows or Page Up and Page Down.",
    ko: "Shift와 방향키를 함께 누르거나 Page Up과 Page Down을 사용할 때의 이동 간격입니다.",
  },
  step: {
    en: "Increment between valid values. With marks, null limits selection to those marks.",
    ko: "선택 가능한 값 사이의 간격입니다. 눈금이 있는 경우 null을 지정하면 눈금 값만 선택합니다.",
  },
  thickness: {
    en: "Thickness of the progress stroke in pixels.",
    ko: "진행 표시선의 두께를 픽셀 단위로 지정합니다.",
  },
  title: {
    en: "Content shown in the tooltip. Empty content does not open it.",
    ko: "도움말 내용입니다. 내용이 비어 있으면 열리지 않습니다.",
  },
  track: {
    en: "Shows the normal or inverted filled portion. False hides the filled track.",
    ko: "기본 구간이나 반대 구간을 채웁니다. false이면 채움 표시를 숨깁니다.",
  },
  transition: {
    en: "Enables Popper transition lifecycle handling when the popup opens or closes.",
    ko: "팝업을 여닫을 때 Popper의 전환 처리를 활성화합니다.",
  },
  valueLabelDisplay: {
    en: "Shows a value label always, on interaction or never.",
    ko: "값 레이블을 항상 표시하거나 조작할 때만 표시하거나 숨깁니다.",
  },
  valueLabelFormat: {
    en: "Text or formatter for a value label. Functions receive the value and thumb index.",
    ko: "값 레이블의 텍스트나 형식 지정 함수입니다. 함수는 값과 손잡이 인덱스를 받습니다.",
  },
};

export const overrides: Record<string, Translation> = {
  "Checkbox.color": {
    en: "When omitted, uses neutral when clear and primary when checked or mixed. FormControl can supply a color or danger for errors.",
    ko: "생략하면 해제 시 neutral, 선택 또는 일부 선택 시 primary입니다. FormControl의 색상이나 오류 상태의 danger를 상속할 수 있습니다.",
  },
  "Checkbox.variant": {
    en: "Uses outlined when clear and solid when checked or mixed. Setting a variant keeps it across all states.",
    ko: "해제 시 outlined, 선택 또는 일부 선택 시 solid입니다. 값을 지정하면 모든 상태에서 유지됩니다.",
  },
  "Checkbox.onChange": {
    en: "Read event.target.checked for the boolean selection and event.target.value for the form value.",
    ko: "event.target.checked에서 선택 여부를, event.target.value에서 제출값을 읽습니다.",
  },
  "Checkbox.value": {
    en: 'Value included in form submission when checked. Browsers use "on" if omitted.',
    ko: '선택했을 때 제출할 값입니다. 생략하면 브라우저는 "on"을 사용합니다.',
  },
  "Select.value": {
    en: "Single selection accepts T or null. Multiple selection takes T[]. Clear with null or an empty array respectively.",
    ko: "단일 선택은 T 또는 null, 다중 선택은 T[]를 받습니다. 각각 null이나 빈 배열로 선택을 해제합니다.",
  },
  "Select.onChange": {
    en: "The second argument is T or null for one selection and T[] for multiple selections. The event may be null.",
    ko: "두 번째 인자는 단일 선택에서 T 또는 null, 다중 선택에서 T[]입니다. 이벤트는 null일 수 있습니다.",
  },
  "Select.children": {
    en: "Provide Option elements with distinct values.",
    ko: "서로 다른 값을 가진 Option 요소를 넣습니다.",
  },
  "Select.action": {
    en: "Calling action.current?.focusVisible() focuses the internal button. The normal ref points to the outer div.",
    ko: "action.current?.focusVisible()은 내부 버튼에 포커스를 줍니다. 일반 ref는 바깥 div를 가리킵니다.",
  },
  "Select.onClose": {
    en: "Runs after onListboxOpenChange(false) when the list closes.",
    ko: "목록을 닫을 때 onListboxOpenChange(false) 다음에 호출됩니다.",
  },
  "Option.value": {
    en: "Value returned to the parent Select. Use a distinct, stable value for each option.",
    ko: "상위 Select로 전달할 값입니다. 옵션마다 변하지 않는 고유한 값을 사용합니다.",
  },
  "Option.label": {
    en: "Display label used by Select. Defaults to string children or the option’s rendered text.",
    ko: "Select에 표시할 레이블입니다. 기본값은 문자열 자식 또는 실제 표시된 텍스트입니다.",
  },
  "Button.color": {
    en: "Sets the button palette. A surrounding ButtonGroup can supply this default.",
    ko: "버튼 색상 팔레트를 지정합니다. 상위 ButtonGroup에서 기본값을 받을 수 있습니다.",
  },
  "Accordion.onChange": {
    en: "Receives the triggering event and the next expanded state. Store that boolean for controlled sections.",
    ko: "이벤트와 펼침 여부를 나타내는 다음 값을 받습니다. 제어 방식에서는 이 불리언 값을 저장합니다.",
  },
  "AccordionGroup.transition": {
    en: "CSS transition duration and easing for all details. Use initial and expanded for separate timings.",
    ko: "모든 세부 영역에 적용할 CSS 전환 시간과 가속도입니다. initial과 expanded로 다른 시간을 지정합니다.",
  },
  "Autocomplete.autoComplete": {
    en: "Displays the suggested completion inline after the typed text.",
    ko: "입력한 문자열 뒤에 완성될 나머지 텍스트를 미리 표시합니다.",
  },
  "Autocomplete.loading": {
    en: "Shows loadingText while the option list is empty. Fetch and update options in your app.",
    ko: "옵션이 없을 때 loadingText를 표시합니다. 데이터 요청과 옵션 갱신은 앱에서 처리합니다.",
  },
  "Autocomplete.onChange": {
    en: "The second argument holds the selection. The reason is createOption, selectOption, removeOption, clear or blur. Details can include the affected option.",
    ko: "두 번째 인자는 선택값입니다. 원인은 createOption, selectOption, removeOption, clear, blur 중 하나입니다. details에는 관련 옵션이 들어갈 수 있습니다.",
  },
  "Autocomplete.onClose": {
    en: "Receives the event and the reason for closing, such as escape, blur, toggleInput or an option change.",
    ko: "이벤트와 닫힌 원인을 받습니다. escape, blur, toggleInput이나 옵션 변경 등이 원인입니다.",
  },
  "Autocomplete.onKeyDown": {
    en: "Runs before the built-in keyboard handler. Set event.defaultMuiPrevented to true to skip its default behavior.",
    ko: "내장 키보드 처리기보다 먼저 실행됩니다. 기본 동작을 건너뛰려면 event.defaultMuiPrevented를 true로 설정합니다.",
  },
  "Autocomplete.onInputChange": {
    en: "Receives text and a reason of input, reset, clear, blur, selectOption or removeOption. Use the input reason to fetch results for typed queries.",
    ko: "입력 문자열과 input, reset, clear, blur, selectOption, removeOption 중 한 가지 원인을 받습니다. 직접 입력한 검색어에는 input을 사용합니다.",
  },
  "Autocomplete.value": {
    en: "T is the option type. Single selection can be null unless disableClearable is true. FreeSolo adds strings and multiple wraps selections in an array.",
    ko: "T는 옵션 타입입니다. 단일 선택은 disableClearable이 true가 아니면 null도 받습니다. freeSolo는 문자열을 추가하고 multiple은 배열을 사용합니다.",
  },
  "Autocomplete.unstable_classNamePrefix": {
    en: "An internal hook setting. This component sets the prefix to tj for the bundled styles.",
    ko: "내부 훅 설정입니다. 컴포넌트가 기본 스타일에 맞게 tj로 지정합니다.",
  },
  "Autocomplete.unstable_isActiveElementInListbox": {
    en: "Focus containment hook. The component supplies its own check for the listbox and its parent.",
    ko: "목록 내부의 포커스를 검사하는 훅입니다. 컴포넌트가 목록과 부모를 확인하는 자체 함수를 전달합니다.",
  },
  "Badge.max": {
    en: "Counts above the limit display the limit followed by a plus sign.",
    ko: "상한을 넘는 숫자는 상한값 뒤에 더하기 기호를 붙여 표시합니다.",
  },
  "Chip.onClick": {
    en: "Supplying this handler makes the chip interactive. Use onDelete on ChipDelete for the separate delete action.",
    ko: "클릭 처리기를 지정하면 칩을 누를 수 있습니다. 삭제 동작은 ChipDelete의 onDelete에 연결합니다.",
  },
  "CircularProgress.value": {
    en: "Determinate percentage from 0 to 100. In the animated mode this controls the visible arc length.",
    ko: "확정 진행률은 0부터 100까지입니다. 반복 애니메이션에서는 보이는 호의 길이를 정합니다.",
  },
  "Container.maxWidth": {
    en: "Caps the width at a named breakpoint. Use false to remove the cap. Removing lg also removes the default cap.",
    ko: "중단점 이름으로 최대 너비를 정합니다. false로 제한을 없앱니다. lg를 삭제하면 기본 제한도 사라집니다.",
  },
  "DialogTitle.level": {
    en: "Chooses the title style. By default it follows the size of the surrounding ModalDialog.",
    ko: "제목 스타일을 정합니다. 기본값은 상위 ModalDialog의 크기를 따릅니다.",
  },
  "Divider.children": {
    en: "Optional content in the line. Supplying content changes the default root from hr to div.",
    ko: "구분선 사이의 내용입니다. 전달하면 기본 루트가 hr에서 div로 바뀝니다.",
  },
  "FormControl.error": {
    en: "Shares the error appearance. Also pass error to Input or Textarea to set aria-invalid on the field.",
    ko: "오류 스타일을 공유합니다. 입력 요소에 aria-invalid가 필요하면 Input이나 Textarea에도 error를 지정합니다.",
  },
  "FormLabel.required": {
    en: "Adds a required mark. Inherits the parent FormControl setting when omitted.",
    ko: "필수 표시를 붙입니다. 생략하면 상위 FormControl의 설정을 따릅니다.",
  },
  "Grid.container": {
    en: "Creates a grid container so direct child Grid items can use its columns and spacing.",
    ko: "직계 Grid 자식이 열과 간격을 사용할 수 있는 그리드 컨테이너로 만듭니다.",
  },
  "Grid.direction": {
    en: "Sets the flex direction of items in a container. It can change at each breakpoint.",
    ko: "컨테이너 항목의 flex 방향을 중단점별로 지정합니다.",
  },
  "Grid.size": {
    en: "Number of columns to span. Use auto for the content width or grow for the remaining space. Responsive keys override smaller breakpoints.",
    ko: "차지할 열 수입니다. auto는 내용 너비, grow는 남는 공간을 사용합니다. 더 큰 중단점의 값으로 바꿀 수 있습니다.",
  },
  "LinearProgress.value": {
    en: "Value from 0 to 100. In indeterminate mode this controls the animated segment’s length.",
    ko: "0부터 100까지의 값입니다. 미확정 모드에서는 움직이는 표시선의 길이를 정합니다.",
  },
  "Menu.open": {
    en: "The menu reads visibility from its Dropdown context. For controlled use set open on Dropdown.",
    ko: "메뉴는 Dropdown 컨텍스트에서 열림 상태를 읽습니다. 직접 제어하려면 Dropdown에 open을 지정합니다.",
  },
  "Menu.onClose": {
    en: "Use Dropdown.onOpenChange to track menu dismissal and update controlled state.",
    ko: "메뉴가 닫히는 시점을 추적하고 상태를 갱신하려면 Dropdown.onOpenChange를 사용합니다.",
  },
  "Modal.children": {
    en: "One React element that can accept a ref. Use a ModalDialog or a ModalOverflow around the dialog.",
    ko: "ref를 받을 수 있는 React 요소 하나를 전달합니다. ModalDialog를 사용하거나 ModalOverflow로 감쌉니다.",
  },
  "Radio.checked": {
    en: "Controls this radio independently. Otherwise a RadioGroup can select it by value.",
    ko: "이 라디오 버튼의 선택 상태를 직접 제어합니다. 생략하면 RadioGroup이 값으로 선택할 수 있습니다.",
  },
  "Radio.color": {
    en: "Unless supplied by the field context, changes from neutral to primary when checked.",
    ko: "폼 컨텍스트에서 정하지 않은 경우 선택하면 neutral에서 primary로 바뀝니다.",
  },
  "Radio.value": {
    en: "Identifies this choice in a RadioGroup and supplies its form value.",
    ko: "RadioGroup에서 이 항목을 구별하며 폼의 제출값으로 사용합니다.",
  },
  "Radio.onChange": {
    en: "Read event.target.checked for the state and event.target.value for the selected choice.",
    ko: "event.target.checked에서 상태를, event.target.value에서 선택한 항목 값을 읽습니다.",
  },
  "RadioGroup.value": {
    en: "Selects the radio with the matching value. A browser change event reports a string.",
    ko: "같은 값을 가진 라디오 버튼을 선택합니다. 브라우저 변경 이벤트에서는 문자열을 받습니다.",
  },
  "Skeleton.loading": {
    en: "Shows a placeholder when true. Switch to false to reveal the children.",
    ko: "true일 때 자리 표시자를 보여줍니다. false로 바꾸면 실제 내용이 나타납니다.",
  },
  "Skeleton.variant": {
    en: "Chooses the shape of the placeholder. Overlay fills a positioned parent.",
    ko: "자리 표시자의 모양을 선택합니다. overlay는 위치 기준이 되는 부모를 채웁니다.",
  },
  "Skeleton.overlay": {
    en: "Positions the placeholder above the content in its parent.",
    ko: "부모 안의 콘텐츠 위에 자리 표시자를 겹쳐 놓습니다.",
  },
  "Slider.onChange": {
    en: "The second argument is a number or an array for a range. The third is the active thumb index.",
    ko: "두 번째 인자는 숫자 또는 범위 배열이고 세 번째는 조작 중인 손잡이의 인덱스입니다.",
  },
  "Slider.value": {
    en: "A number creates a single thumb. An array sets the position of each thumb in a range.",
    ko: "숫자 하나는 손잡이 하나를, 배열은 범위의 각 손잡이 위치를 지정합니다.",
  },
  "Slider.rootRef": {
    en: "The hook’s internal ref parameter. The component supplies its forwarded ref here, so use ref on Slider.",
    ko: "내부 훅의 ref 인자입니다. 컴포넌트가 자신의 ref를 연결하므로 Slider에는 ref를 사용하세요.",
  },
  "Stack.direction": {
    en: "Lays children out in a row or column. Direction and spacing arrays each follow the full breakpoint order.",
    ko: "자식을 행이나 열로 배치합니다. 방향과 간격 배열은 각각 전체 중단점 순서를 따릅니다.",
  },
  "Switch.color": {
    en: "The default changes from neutral to primary when checked. A field color or error can override it.",
    ko: "켜면 기본 색상이 neutral에서 primary로 바뀝니다. 필드의 색상이나 오류 상태가 우선할 수 있습니다.",
  },
  "Switch.onChange": {
    en: "Read event.target.checked for the new on or off state.",
    ko: "event.target.checked에서 새 켜짐 여부를 읽습니다.",
  },
  "Tab.value": {
    en: "Identifies the matching panel. If omitted, the tab gets an index based on its order.",
    ko: "같은 값을 가진 패널을 지정합니다. 생략하면 순서에 따라 인덱스를 받습니다.",
  },
  "Tab.onChange": {
    en: "Receives the triggering event and this tab’s value on selection.",
    ko: "선택 시 이벤트와 이 탭의 값을 받습니다.",
  },
  "TabPanel.value": {
    en: "Displays this panel when the parent Tabs value matches.",
    ko: "상위 Tabs의 선택값과 같을 때 이 패널을 표시합니다.",
  },
  "Tabs.value": {
    en: "Selects the tab and panel with this value. Use null to leave all tabs unselected.",
    ko: "값이 같은 탭과 패널을 선택합니다. 아무 탭도 선택하지 않으려면 null을 지정합니다.",
  },
  "Tabs.onChange": {
    en: "The second argument is the next tab value or null. The event can also be null.",
    ko: "두 번째 인자는 다음 탭 값 또는 null입니다. 이벤트도 null일 수 있습니다.",
  },
  "ToggleButtonGroup.value": {
    en: "Supply a string or null for a single choice and a string array for multiple choices.",
    ko: "단일 선택에는 문자열 또는 null, 다중 선택에는 문자열 배열을 전달합니다.",
  },
  "ToggleButtonGroup.onChange": {
    en: "Receives the click event and next selection. Clearing returns null for a single choice or [] for multiple choices.",
    ko: "클릭 이벤트와 다음 선택값을 받습니다. 모두 해제하면 단일 선택은 null, 다중 선택은 빈 배열입니다.",
  },
  "Tooltip.children": {
    en: "Provide a single element that accepts a ref and the injected event handlers.",
    ko: "ref와 이벤트 처리기를 받을 수 있는 요소 하나를 전달합니다.",
  },
  "Tooltip.id": {
    en: "Connects the tooltip to its trigger. An ID is generated when omitted.",
    ko: "도움말과 트리거를 연결합니다. 생략하면 ID를 자동으로 만듭니다.",
  },
  "Typography.level": {
    en: "Selects the text scale and the default tag from levelMapping. Nested text uses inherit and a span by default.",
    ko: "글자 단계와 levelMapping의 기본 태그를 선택합니다. 중첩된 텍스트는 기본적으로 inherit과 span을 사용합니다.",
  },
};
