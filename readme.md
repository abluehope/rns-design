# 컴포넌트 라이브러리 가이드

Figma 디자인을 기반으로 제작된 React 컴포넌트 라이브러리입니다.

## 특징

### Button 컴포넌트
- **다양한 버튼 타입**: Primary, Secondary, Tertiary, Sub, Inner_text, Inner_icon
- **여러 크기 지원**: h29(29px), h27(27px), h23(23px), h20(20px)
- **상태 관리**: Default, Hover, Pressed, Disabled
- **패턴**: text, mixed(텍스트+아이콘), icon

### Input 컴포넌트
- **TextField**: 일반 텍스트 입력 필드
- **DatePicker**: 날짜 선택 (단일/범위)
- **Search**: 검색 기능 포함 입력 필드
- **Spinner**: 드롭다운 선택 필드
- **다양한 상태**: Default, Focus in, Focus out, Read only, Disabled, Error, Success, Necessary

### Dropdown 컴포넌트
- **Select (선택형)**: 드롭다운에서 옵션을 선택하는 기본 형태
- **Text (입력형)**: 직접 입력이 가능하거나 검색할 수 있는 드롭다운
- **다중 선택**: 체크박스를 통한 여러 옵션 선택 지원
- **검색 기능**: 옵션 필터링 가능
- **다양한 상태**: Default, Focus in, Focus out, Read only, Disabled, Error, Success, Necessary

### Checkbox 컴포넌트
- **다중 선택**: 여러 항목 중 다중 선택 시 주로 사용
- **4가지 상태**: Select, Unselect, Disabled, Disabled(Select)
- **특수 상태**: 필수(노란색 배경), 에러(빨간색 테두리)
- **그리드 지원**: 테이블 내에서 사용 가능

### Radio 컴포넌트
- **단일 선택**: 여러개의 항목에서 하나의 항목만 선택 가능
- **4가지 상태**: Select, Unselect, Disabled, Disabled(Select)
- **특수 상태**: 필수(노란색 배경), 에러(빨간색 테두리)
- **그룹 관리**: 같은 name을 가진 라디오 버튼들은 하나의 그룹으로 동작

### Table 컴포넌트
- **데이터 표시**: 검색 및 조회 후 결과값을 보여주는 테이블
- **체크박스**: 행 선택 및 전체 선택 기능
- **정렬**: 컬럼별 정렬 기능 (오름차순/내림차순)
- **커스텀 렌더링**: 각 셀의 커스텀 렌더 함수 지원
- **행 병합**: rowSpan을 통한 행 병합 지원
- **빈 상태**: 데이터가 없을 때 커스텀 메시지 표시

### Tab 컴포넌트
- **탭 전환**: 여러 탭 중 하나를 선택하여 전환
- **선택 상태**: 선택된 탭은 파란색 배경, 미선택 탭은 연한 파란색 배경

### GNB 컴포넌트
- **Global Navigation Bar**: 전역 네비게이션 바
- **로고 영역**: 로고 이미지 및 텍스트 표시
- **메뉴 네비게이션**: 활성 메뉴 하이라이트
- **검색**: 통합 검색 기능
- **사용자 정보**: 로그인한 사용자명 표시
- **햄버거 메뉴**: 추가 메뉴 토글

### MDI Tab 컴포넌트
- **Multi-Document Interface**: 여러 문서/화면을 탭으로 관리
- **탭 전환**: 클릭으로 탭 전환
- **탭 닫기**: 각 탭별 닫기 버튼
- **네비게이션 컨트롤**: 이전/다음 탭, 탭 목록, 모두 닫기
- **활성 상태**: 활성 탭 강조 표시

### Area Tab 컴포넌트 (화면 영역 제어 탭)
- **화면 영역 제어**: 화면 내 영역을 제어하고 콘텐츠를 구분하는 탭
- **Main Tab**: 배경색이 있는 탭, 활성 탭에 닫기 버튼 표시
- **Sub Tab**: 텍스트 기반 탭, 활성 탭에 하단 밑줄 표시
- **상태 지원**: Select, Unselect, Hover, Disabled
- **경량화**: 화면 내 콘텐츠 구분에 최적화

### 공통 특징
- **TypeScript 지원**: 완전한 타입 정의
- **접근성**: 키보드 네비게이션 및 ARIA 속성 지원
- **Figma 디자인 일치**: 디자인 시스템과 완벽하게 일치

## 설치

```bash
npm install
```

## 실행

```bash
# 개발 서버 실행
npm run dev

# 브라우저에서 열기
http://localhost:5173
```

한 페이지에서 버튼 컴포넌트와 Input 컴포넌트를 모두 확인할 수 있습니다!

## 사용 예시

### 기본 버튼

```tsx
import { Button } from './components/Button';

function App() {
  return (
    <div>
      <Button buttonType="Primary" size="h29">
        저장
      </Button>
      
      <Button buttonType="Secondary" size="h29">
        버튼
      </Button>
      
      <Button buttonType="Tertiary" size="h29">
        신규
      </Button>
      
      <Button buttonType="Sub" size="h29">
        전자기록조회
      </Button>
    </div>
  );
}
```

### 아이콘 버튼

```tsx
import { Button } from './components/Button';
import { SearchIcon, CalendarIcon, ExcelIcon } from './components/Icons';

function App() {
  return (
    <div>
      {/* 아이콘만 */}
      <Button 
        buttonType="Tertiary" 
        size="h29" 
        pattern="icon"
        icon={<ExcelIcon />}
        title="엑셀 다운로드"
      />
      
      {/* 텍스트 + 아이콘 */}
      <Button 
        buttonType="Primary" 
        size="h29" 
        pattern="mixed"
        icon={<SearchIcon />}
        iconPosition="left"
      >
        검색
      </Button>
    </div>
  );
}
```

### Inner 버튼

```tsx
import { Button } from './components/Button';
import { SearchIcon } from './components/Icons';

function App() {
  return (
    <div>
      {/* 그리드 내부 버튼 */}
      <Button buttonType="Inner_text" size="h27">
        이너버튼
      </Button>
      
      {/* 입력 필드 내부 아이콘 버튼 */}
      <Button 
        buttonType="Inner_icon" 
        size="h23" 
        pattern="icon"
        icon={<SearchIcon />}
      />
    </div>
  );
}
```

### Disabled 상태

```tsx
<Button buttonType="Primary" size="h29" disabled>
  저장
</Button>
```

## Input 컴포넌트 사용법

### TextField (텍스트 입력 필드)

```tsx
import { TextField } from './components/Input';

function App() {
  const [value, setValue] = useState('');

  return (
    <div>
      {/* 기본 입력 필드 */}
      <TextField
        placeholder="입력하세요"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      {/* 에러 상태 */}
      <TextField
        state="error"
        value="Error"
        errorMessage="입력 형식이 올바르지 않습니다."
      />

      {/* 성공 상태 */}
      <TextField
        state="success"
        value="Success"
        successMessage="입력이 완료되었습니다."
      />

      {/* 필수 입력 */}
      <TextField
        state="necessary"
        placeholder="필수입력"
      />
    </div>
  );
}
```

### DatePicker (날짜 선택)

```tsx
import { DatePicker } from './components/Input';

function App() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  return (
    <div>
      {/* 단일 날짜 */}
      <DatePicker
        value={startDate}
        onChange={setStartDate}
        onCalendarClick={() => console.log('Calendar opened')}
      />

      {/* 날짜 범위 */}
      <DatePicker
        split="2split"
        value={startDate}
        endValue={endDate}
        onChange={setStartDate}
        onEndChange={setEndDate}
        onCalendarClick={() => console.log('Start calendar')}
        onEndCalendarClick={() => console.log('End calendar')}
      />
    </div>
  );
}
```

### Search (검색)

```tsx
import { Search } from './components/Input';

function App() {
  const [searchValue, setSearchValue] = useState('');

  return (
    <Search
      placeholder="검색하세요"
      value={searchValue}
      onChange={(e) => setSearchValue(e.target.value)}
      onSearch={(value) => console.log('Search:', value)}
      showClearButton
    />
  );
}
```

### Spinner (선택)

```tsx
import { Spinner } from './components/Input';

function App() {
  const [selected, setSelected] = useState('');

  return (
    <Spinner
      placeholder="선택하세요"
      value={selected}
      onChange={setSelected}
      options={[
        { value: 'option1', label: '옵션 1' },
        { value: 'option2', label: '옵션 2' },
        { value: 'option3', label: '옵션 3' },
      ]}
    />
  );
}
```

### Dropdown (드롭다운)

```tsx
import { Dropdown } from './components/Dropdown';

function App() {
  const [selected, setSelected] = useState('');
  const [multipleSelected, setMultipleSelected] = useState<string[]>([]);

  return (
    <div>
      {/* 기본 선택형 */}
      <Dropdown
        case="select"
        placeholder="선택하세요"
        value={selected}
        onChange={(val) => setSelected(val as string)}
        options={[
          { value: '1', label: '선택값1' },
          { value: '2', label: '선택값2' },
          { value: '3', label: '선택값3' },
        ]}
      />

      {/* 입력형 (검색 가능) */}
      <Dropdown
        case="text"
        placeholder="선택하세요.(직접 입력 가능)"
        value={selected}
        onChange={(val) => setSelected(val as string)}
        options={[
          { value: '1', label: '선택값1' },
          { value: '2', label: '선택값2' },
        ]}
        searchable
        showClearButton
      />

      {/* 다중 선택 */}
      <Dropdown
        case="select"
        placeholder="선택하세요"
        value={multipleSelected}
        onChange={(val) => setMultipleSelected(val as string[])}
        options={[
          { value: 'sk', label: 'SK이동전화' },
          { value: 'kt', label: 'KT이동전화' },
          { value: 'lgu', label: 'LGU+이동전화' },
        ]}
        multiple
      />

      {/* 에러 상태 */}
      <Dropdown
        case="select"
        state="error"
        placeholder="선택하세요"
        options={[
          { value: '1', label: '선택값1' },
          { value: '2', label: '선택값2' },
        ]}
      />

      {/* 필수 입력 */}
      <Dropdown
        case="select"
        state="necessary"
        placeholder="선택하세요"
        options={[
          { value: '1', label: '선택값1' },
          { value: '2', label: '선택값2' },
        ]}
      />
    </div>
  );
}
```

### Checkbox (체크박스)

```tsx
import { Checkbox } from './components/Checkbox';

function App() {
  const [checked, setChecked] = useState(false);

  return (
    <div>
      {/* 기본 체크박스 */}
      <Checkbox
        checked={checked}
        onChange={setChecked}
        label="옵션"
      />

      {/* 선택됨 */}
      <Checkbox
        checked={true}
        label="옵션"
      />

      {/* 비활성화 */}
      <Checkbox
        disabled
        label="옵션"
      />

      {/* 비활성화 + 선택됨 */}
      <Checkbox
        checked={true}
        disabled
        label="옵션"
      />

      {/* 필수 입력 (노란색 배경) */}
      <Checkbox
        checked={checked}
        onChange={setChecked}
        label="옵션"
        required
      />

      {/* 필수 + 에러 상태 (빨간색 테두리) */}
      <Checkbox
        checked={false}
        label="옵션"
        required
        error
      />
    </div>
  );
}
```

### Radio (라디오 버튼)

```tsx
import { Radio } from './components/Radio';

function App() {
  const [selected, setSelected] = useState('option1');

  return (
    <div>
      {/* 기본 라디오 버튼 그룹 */}
      <Radio
        name="radio-group"
        value="option1"
        checked={selected === 'option1'}
        onChange={() => setSelected('option1')}
        label="옵션 1"
      />
      <Radio
        name="radio-group"
        value="option2"
        checked={selected === 'option2'}
        onChange={() => setSelected('option2')}
        label="옵션 2"
      />
      <Radio
        name="radio-group"
        value="option3"
        checked={selected === 'option3'}
        onChange={() => setSelected('option3')}
        label="옵션 3"
      />

      {/* 선택됨 */}
      <Radio
        checked={true}
        label="옵션"
      />

      {/* 비활성화 */}
      <Radio
        disabled
        label="옵션"
      />

      {/* 비활성화 + 선택됨 */}
      <Radio
        checked={true}
        disabled
        label="옵션"
      />

      {/* 필수 입력 (노란색 배경) */}
      <Radio
        name="required-group"
        value="option1"
        checked={selected === 'option1'}
        onChange={() => setSelected('option1')}
        label="옵션"
        required
      />

      {/* 필수 + 에러 상태 (빨간색 테두리) */}
      <Radio
        checked={false}
        label="옵션"
        required
        error
      />
    </div>
  );
}
```

### Table (테이블)

```tsx
import { Table } from './components/Table';

function App() {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  return (
    <div>
      {/* 기본 테이블 */}
      <Table
        columns={[
          {
            key: 'id',
            header: 'ID',
            width: 80,
            align: 'center',
          },
          {
            key: 'name',
            header: '이름',
            width: 120,
            align: 'left',
            sortable: true,
          },
          {
            key: 'email',
            header: '이메일',
            width: 200,
            align: 'left',
          },
          {
            key: 'status',
            header: '상태',
            width: 100,
            align: 'center',
            render: (value) => (
              <span style={{ 
                padding: '4px 8px',
                borderRadius: '4px',
                backgroundColor: value === '활성' ? '#e8f0fe' : '#f5f6f8'
              }}>
                {value}
              </span>
            ),
          },
        ]}
        data={[
          { id: 1, name: '홍길동', email: 'hong@example.com', status: '활성' },
          { id: 2, name: '김철수', email: 'kim@example.com', status: '대기' },
          { id: 3, name: '이영희', email: 'lee@example.com', status: '활성' },
        ]}
        checkable
        selectedRows={selectedRows}
        onSelectionChange={setSelectedRows}
        onSort={(column, direction) => console.log('정렬:', column, direction)}
        onRowClick={(row, index) => console.log('행 클릭:', row)}
        height={400}
      />

      {/* 빈 테이블 */}
      <Table
        columns={[
          { key: 'id', header: 'ID', width: 80 },
          { key: 'name', header: '이름', width: 120 },
        ]}
        data={[]}
        emptyMessage="조회된 데이터가 없습니다."
        height={200}
      />
    </div>
  );
}
```

### Tab (탭)

```tsx
import { Tab } from './components/Tab';

function App() {
  const [activeTab, setActiveTab] = useState('receipt');

  return (
    <div>
      <Tab
        items={[
          { key: 'receipt', label: '접수번호' },
          { key: 'case', label: '사건번호' },
        ]}
        activeKey={activeTab}
        onChange={setActiveTab}
      />
    </div>
  );
}
```

### GNB (Global Navigation Bar)

```tsx
import { GNB } from './components/GNB';

function App() {
  const [activeMenu, setActiveMenu] = useState('case');
  const [searchValue, setSearchValue] = useState('');

  return (
    <div>
      <GNB
        logoText="해양경찰"
        menuItems={[
          { key: 'case', label: '사건수사' },
          { key: 'evidence', label: '증거자료수집' },
          { key: 'warrant', label: '영장관리' },
        ]}
        activeMenuKey={activeMenu}
        onMenuClick={setActiveMenu}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onSearch={() => console.log('검색:', searchValue)}
        onFavoriteClick={() => console.log('즐겨찾기 클릭')}
        userName="김일남님"
        onMenuToggle={() => console.log('메뉴 토글')}
      />
    </div>
  );
}
```

### MDI Tab (Multi-Document Interface Tab)

```tsx
import { MDITab } from './components/MDITab';

function App() {
  const [activeTab, setActiveTab] = useState('case-list');
  const [tabs] = useState([
    { key: 'case-list', label: '담당 사건 목록' },
    { key: 'general-case', label: '일반사건' },
  ]);

  return (
    <div>
      <MDITab
        items={tabs}
        activeKey={activeTab}
        onTabClick={setActiveTab}
        onTabClose={(key) => console.log('탭 닫기:', key)}
        onPrevClick={() => console.log('이전 탭')}
        onNextClick={() => console.log('다음 탭')}
        onListClick={() => console.log('탭 목록')}
        onCloseAllClick={() => console.log('모두 닫기')}
      />
    </div>
  );
}
```

### Area Tab (화면 영역 제어 탭)

```tsx
import { AreaTab } from './components/AreaTab';

function App() {
  const [activeMainTab, setActiveMainTab] = useState('tab1');
  const [activeSubTab, setActiveSubTab] = useState('sub1');

  return (
    <div>
      {/* Main Tab */}
      <AreaTab
        type="main"
        items={[
          { key: 'tab1', label: '기본 정보' },
          { key: 'tab2', label: '상세 정보' },
          { key: 'tab3', label: '첨부 파일' },
        ]}
        activeKey={activeMainTab}
        onChange={setActiveMainTab}
        onClose={(key) => console.log('탭 닫기:', key)}
      />

      {/* Sub Tab */}
      <AreaTab
        type="sub"
        items={[
          { key: 'sub1', label: '전체' },
          { key: 'sub2', label: '진행중' },
          { key: 'sub3', label: '완료' },
          { key: 'sub4', label: '대기', disabled: true },
        ]}
        activeKey={activeSubTab}
        onChange={setActiveSubTab}
      />
    </div>
  );
}
```

## 버튼 타입별 사용 가이드

### Action Button (Large) - h29

중요도 높은 기능이나 별도로 사용을 정의한 화면에 한해 사용
- 조회영역 및 업무화면 주요 기능 버튼

**타입:**
- **Primary**: 가장 중요한 액션 (저장, 확인 등)
- **Secondary**: 두 번째 중요도의 액션
- **Tertiary**: 일반적인 액션 (신규, 수정, 삭제 등)
- **Sub**: 보조 기능 (전자기록조회 등)

### Option Button (Medium) - h27

그리드 내의 기본 기능 버튼
- **Inner_text**: 그리드나 테이블 내부에서 사용

### Option Button (Small) - h23

인풋(입력필드) 내의 기능 버튼
- **Inner_icon**: 검색 아이콘, 달력 아이콘 등

### inner버튼 (h20px)

가장 작은 크기의 버튼

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `buttonType` | `'Primary' \| 'Secondary' \| 'Tertiary' \| 'Sub' \| 'Inner_text' \| 'Inner_icon'` | `'Primary'` | 버튼 타입 |
| `size` | `'h29' \| 'h27' \| 'h23' \| 'h20'` | `'h29'` | 버튼 크기 |
| `pattern` | `'text' \| 'mixed' \| 'icon'` | `'text'` | 버튼 패턴 |
| `iconClass` | `string` | - | 아이콘 클래스명 |
| `icon` | `ReactNode` | - | 아이콘 컴포넌트 |
| `iconPosition` | `'left' \| 'right'` | `'left'` | 아이콘 위치 (mixed 패턴) |
| `disabled` | `boolean` | `false` | disabled 상태 |
| `onClick` | `(e: React.MouseEvent) => void` | - | 클릭 핸들러 |
| `children` | `ReactNode` | - | 버튼 텍스트 또는 컨텐츠 |

## 디자인 원칙

- 버튼의 의미와 우선 순위 및 상황, 사용처에 따라 제공합니다.
- 버튼의 크기는 배치상황과 환경에 따라 유연하게 사용 가능합니다.
- 마우스 호버 시 툴팁 제공
- 신규 추가 작업 시 툴팁에 노출할 명칭도 함께 퍼블팀에 전달해야합니다.

## 기술 스택

- React 18
- TypeScript
- Vite
- CSS Modules

## 라이선스

MIT
"# rns-design" 
# rns-design
