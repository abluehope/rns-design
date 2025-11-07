import { useState } from "react";
import { GNB } from "../components/GNB";
import { MDITab } from "../components/MDITab";
import { AreaTab } from "../components/AreaTab";
import { Radio } from "../components/Radio";
import { TextField } from "../components/Input";
import { DatePicker } from "../components/Input";
import { Dropdown } from "../components/Dropdown";
import { Checkbox } from "../components/Checkbox";
import { Button } from "../components/Button";
import { SearchIcon } from "../components/Icons";
import { Table } from "../components/Table";
import "./CaseListPage.css";

function CaseListPage() {
  // GNB
  const [activeMenu, setActiveMenu] = useState("case");
  const [gnbSearchValue, setGnbSearchValue] = useState("");

  // MDI Tab
  const [activeMDITab, setActiveMDITab] = useState("case-list");
  const [mdiTabs] = useState([
    { key: "case-list", label: "담당 사건 목록" },
    { key: "general-case", label: "일반사건" },
  ]);

  // 검색 영역
  const [progressStatus, setProgressStatus] = useState("all");
  const [searchType, setSearchType] = useState("receipt");
  const [receiptStart, setReceiptStart] = useState("");
  const [receiptEnd, setReceiptEnd] = useState("");
  const [dateStart, setDateStart] = useState("");
  const [dateEnd, setDateEnd] = useState("");
  const [targetType, setTargetType] = useState("");
  const [shipType, setShipType] = useState("");
  const [assignmentType, setAssignmentType] = useState("");
  const [crime, setCrime] = useState("");
  const [check1, setCheck1] = useState(false);
  const [check2, setCheck2] = useState(false);
  const [check3, setCheck3] = useState(false);

  // 탭
  const [activeTab, setActiveTab] = useState("tab1");

  // 테이블
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const tableData = [
    {
      id: 1,
      alarm: "",
      blank: "3",
      progress: "3",
      category: "구분",
      merge: "병합",
      receiptNo: "2023-00679(09-15)",
      caseNo: "2023-000275(09-15)",
      hint: "현행범",
      suspect: "김결정 외 1명",
      crime: "사기",
      victim: "모춘식 외 ...",
      status: "입건",
      ship: "모바일",
    },
    {
      id: 2,
      alarm: "",
      blank: "45",
      progress: "45",
      category: "",
      merge: "",
      receiptNo: "2023-00649(09-14)",
      caseNo: "",
      hint: "현행범",
      suspect: "김피혐 외 1명",
      crime: "폭행",
      victim: "김피해 외 1명",
      status: "배당",
      ship: "내용입니다",
    },
    {
      id: 3,
      alarm: "",
      blank: "5",
      progress: "5",
      category: "",
      merge: "",
      receiptNo: "2023-00645(09-14)",
      caseNo: "",
      hint: "현행범",
      suspect: "선원폭행",
      crime: "특정범죄가중처벌...",
      victim: "김피해 외 1명",
      status: "배당",
      ship: "",
    },
    {
      id: 4,
      alarm: "",
      blank: "5",
      progress: "5",
      category: "",
      merge: "",
      receiptNo: "2023-00644(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "김절도 외 1명",
      crime: "사기",
      victim: "김피해 외 1명",
      status: "배당",
      ship: "",
    },
    {
      id: 5,
      alarm: "",
      blank: "5",
      progress: "5",
      category: "",
      merge: "",
      receiptNo: "2023-00643(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "홍길순",
      crime: "절도",
      victim: "",
      status: "배당",
      ship: "",
    },
    {
      id: 6,
      alarm: "",
      blank: "5",
      progress: "5",
      category: "",
      merge: "",
      receiptNo: "2023-00642(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "김피혐 외 1명",
      crime: "폐기물관리법위반",
      victim: "",
      status: "입건요청",
      ship: "",
    },
    {
      id: 7,
      alarm: "",
      blank: "5",
      progress: "5",
      category: "",
      merge: "",
      receiptNo: "2023-00641(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "김피혐 외 1명",
      crime: "강도",
      victim: "",
      status: "입건요청",
      ship: "",
    },
    {
      id: 8,
      alarm: "",
      blank: "5",
      progress: "5",
      category: "",
      merge: "",
      receiptNo: "2023-00640(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "김절도 외 3명",
      crime: "변사체검시방해",
      victim: "",
      status: "배당",
      ship: "",
    },
    {
      id: 9,
      alarm: "",
      blank: "5",
      progress: "5",
      category: "",
      merge: "",
      receiptNo: "2023-00639(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "",
      crime: "폭행",
      victim: "",
      status: "배당",
      ship: "",
    },
    {
      id: 10,
      alarm: "",
      blank: "6",
      progress: "6",
      category: "",
      merge: "",
      receiptNo: "2023-00638(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "",
      crime: "폭행",
      victim: "",
      status: "입건",
      ship: "",
    },
    {
      id: 11,
      alarm: "",
      blank: "6",
      progress: "6",
      category: "",
      merge: "",
      receiptNo: "2023-00638(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "",
      crime: "절도",
      victim: "",
      status: "입건요청",
      ship: "",
    },
    {
      id: 12,
      alarm: "",
      blank: "6",
      progress: "6",
      category: "",
      merge: "",
      receiptNo: "2023-00638(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "",
      crime: "사기",
      victim: "",
      status: "배당",
      ship: "",
    },
    {
      id: 13,
      alarm: "",
      blank: "7",
      progress: "7",
      category: "",
      merge: "",
      receiptNo: "2023-00638(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "",
      crime: "폭행",
      victim: "김피해 외 50명",
      status: "배당",
      ship: "",
    },
    {
      id: 14,
      alarm: "",
      blank: "",
      progress: "",
      category: "",
      merge: "",
      receiptNo: "2023-00638(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "",
      crime: "폭행",
      victim: "",
      status: "입건",
      ship: "내용입니다",
    },
    {
      id: 15,
      alarm: "",
      blank: "",
      progress: "",
      category: "",
      merge: "",
      receiptNo: "2023-00638(09-13)",
      caseNo: "",
      hint: "현행범",
      suspect: "",
      crime: "절도",
      victim: "",
      status: "입건",
      ship: "",
    },
  ];

  return (
    <div className="case-list-page">
      {/* GNB */}
      <GNB
        logoText="해양경찰"
        menuItems={[
          { key: "case", label: "사건수사" },
          { key: "evidence", label: "증거자료수집" },
          { key: "warrant", label: "영장관리" },
        ]}
        activeMenuKey={activeMenu}
        onMenuClick={setActiveMenu}
        searchValue={gnbSearchValue}
        onSearchChange={setGnbSearchValue}
        onSearch={() => console.log("검색:", gnbSearchValue)}
        onFavoriteClick={() => console.log("즐겨찾기 클릭")}
        userName="김일남님"
        onMenuToggle={() => console.log("메뉴 토글")}
      />

      {/* MDI 탭 */}
      <MDITab
        items={mdiTabs}
        activeKey={activeMDITab}
        onTabClick={setActiveMDITab}
        onTabClose={(key) => console.log("탭 닫기:", key)}
        onPrevClick={() => console.log("이전 탭")}
        onNextClick={() => console.log("다음 탭")}
        onListClick={() => console.log("탭 목록")}
        onCloseAllClick={() => console.log("모두 닫기")}
      />

      {/* 페이지 컨텐츠 */}
      <div className="page-content">
        {/* 타이틀 영역 */}
        <div className="page-header">
          <div className="page-title-area">
            <h1 className="page-title">담당 사건 목록</h1>
            <button className="guide-btn">?</button>
          </div>
          <div className="breadcrumb">
            <span>사건처리</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>접수/배당</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>사건목록</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span className="breadcrumb-active">담당 사건 목록</span>
          </div>
        </div>

        {/* 탭 */}
        <div className="tab-area">
          <AreaTab
            type="main"
            items={[
              { key: "tab1", label: "담당사건" },
              { key: "tab2", label: "입건사건" },
              { key: "tab3", label: "조사중인 사건" },
            ]}
            activeKey={activeTab}
            onChange={setActiveTab}
          />
        </div>

        {/* 검색 영역 */}
        <div className="search-area">
          <div className="search-row">
            {/* 진행상태 */}
            <div className="search-field">
              <label className="search-label">진행상태</label>
              <div className="radio-group">
                <Radio
                  name="progress"
                  value="all"
                  checked={progressStatus === "all"}
                  onChange={() => setProgressStatus("all")}
                  label="전체"
                />
                <Radio
                  name="progress"
                  value="inProgress"
                  checked={progressStatus === "inProgress"}
                  onChange={() => setProgressStatus("inProgress")}
                  label="진행중"
                />
                <Radio
                  name="progress"
                  value="closed"
                  checked={progressStatus === "closed"}
                  onChange={() => setProgressStatus("closed")}
                  label="종결"
                />
                <Radio
                  name="progress"
                  value="paused"
                  checked={progressStatus === "paused"}
                  onChange={() => setProgressStatus("paused")}
                  label="중지"
                />
              </div>
            </div>

            {/* 담당구분 */}
            <div className="search-field">
              <label className="search-label">담당구분</label>
              <Dropdown
                case="select"
                placeholder="전체"
                value={assignmentType}
                onChange={(val) => setAssignmentType(val as string)}
                options={[
                  { value: "all", label: "전체" },
                  { value: "type1", label: "담당1" },
                  { value: "type2", label: "담당2" },
                ]}
              />
            </div>
          </div>

          <div className="search-row">
            {/* 접수번호/사건번호 */}
            <div className="search-field search-field--wide">
              <div className="tab-radio-group">
                <Radio
                  name="searchType"
                  value="receipt"
                  checked={searchType === "receipt"}
                  onChange={() => setSearchType("receipt")}
                  label=""
                />
                <div className="tab-radio-label">
                  <button
                    className={`tab-radio-btn ${
                      searchType === "receipt" ? "tab-radio-btn--active" : ""
                    }`}
                    onClick={() => setSearchType("receipt")}
                  >
                    접수번호
                  </button>
                  <button
                    className={`tab-radio-btn ${
                      searchType === "case" ? "tab-radio-btn--active" : ""
                    }`}
                    onClick={() => setSearchType("case")}
                  >
                    사건번호
                  </button>
                </div>
                <div className="input-range-group">
                  <TextField
                    placeholder="접수번호"
                    value={receiptStart}
                    onChange={(e) => setReceiptStart(e.target.value)}
                  />
                  <span className="range-separator">~</span>
                  <TextField
                    placeholder=""
                    value={receiptEnd}
                    onChange={(e) => setReceiptEnd(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* 대상자 */}
            <div className="search-field">
              <label className="search-label">대상자</label>
              <Dropdown
                case="select"
                placeholder="피의자"
                value={targetType}
                onChange={(val) => setTargetType(val as string)}
                options={[
                  { value: "suspect", label: "피의자" },
                  { value: "reference", label: "참고인" },
                ]}
              />
            </div>

            {/* 선박명 */}
            <div className="search-field">
              <label className="search-label">선박명</label>
              <Dropdown
                case="select"
                placeholder="피의선박"
                value={shipType}
                onChange={(val) => setShipType(val as string)}
                options={[
                  { value: "suspect", label: "피의선박" },
                  { value: "reference", label: "참고선박" },
                ]}
              />
            </div>
          </div>

          <div className="search-row">
            {/* 접수일 */}
            <div className="search-field search-field--date">
              <Radio
                name="dateType"
                value="date"
                checked={true}
                onChange={() => {}}
                label=""
              />
              <div className="date-field-group">
                <label className="search-label">접수일</label>
                <DatePicker
                  split="2split"
                  value={dateStart}
                  endValue={dateEnd}
                  onChange={setDateStart}
                  onEndChange={setDateEnd}
                  onCalendarClick={() => {}}
                  onEndCalendarClick={() => {}}
                />
              </div>
            </div>

            {/* 죄명 */}
            <div className="search-field">
              <label className="search-label">죄명</label>
              <div className="input-with-icon">
                <TextField
                  placeholder=""
                  value={crime}
                  onChange={(e) => setCrime(e.target.value)}
                />
                <button className="input-icon-btn">
                  <SearchIcon />
                </button>
              </div>
            </div>

            {/* 체크박스 그룹 */}
            <div className="search-field">
              <div className="checkbox-group">
                <Checkbox
                  checked={check1}
                  onChange={setCheck1}
                  label="중간통지대상"
                />
                <Checkbox
                  checked={check2}
                  onChange={setCheck2}
                  label="기소중지대상"
                />
                <Checkbox
                  checked={check3}
                  onChange={setCheck3}
                  label="재기수사대상"
                />
              </div>
            </div>

            {/* 검색 버튼 */}
            <div className="search-btn-area">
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
          </div>
        </div>

        {/* 통계 정보 */}
        <div className="statistics-area">
          <div className="statistics-left">
            <span className="stat-item stat-item--primary">
              <span className="stat-badge">진행중</span>
              <span className="stat-count">601건</span>
            </span>
            <span className="stat-separator">(</span>
            <span className="stat-item">
              <span className="stat-badge">입건</span>
              <span className="stat-count">309건</span>
            </span>
            <span className="stat-item">
              <span className="stat-badge">미입건</span>
              <span className="stat-count">292건</span>
            </span>
            <span className="stat-separator">)</span>
            <span className="stat-item">
              <span className="stat-badge">3개월 이하</span>
              <span className="stat-count">267건</span>
            </span>
            <span className="stat-item">
              <span className="stat-badge">6개월 이하</span>
              <span className="stat-count">134건</span>
            </span>
            <span className="stat-item">
              <span className="stat-badge">6개월 이상</span>
              <span className="stat-count">200건</span>
            </span>
          </div>
          <div className="statistics-right">
            <span className="alert-item">
              <span className="alert-icon">🔔</span>
              <span>중간통지 미처리 알림</span>
              <button className="alert-help">?</button>
            </span>
            <span className="stat-separator">(</span>
            <span className="alert-item">중간통지 미처리 알림</span>
          </div>
        </div>

        {/* 테이블 영역 */}
        <div className="table-area">
          {/* 테이블 헤더 */}
          <div className="table-header">
            <div className="table-title-area">
              <h2 className="table-title">사건목록</h2>
              <button className="guide-btn guide-btn--small">?</button>
            </div>
            <div className="table-buttons">
              <Button buttonType="Tertiary" size="h29">
                담당사건인계인수
              </Button>
              <Button buttonType="Tertiary" size="h29">
                사건목록엑셀업로드
              </Button>
              <Button buttonType="Tertiary" size="h29">
                사건엑셀다운로드
              </Button>
              <Button buttonType="Tertiary" size="h29">
                신규
              </Button>
              <Button buttonType="Tertiary" size="h29">
                조회
              </Button>
              <Button buttonType="Tertiary" size="h29">
                사건병합
              </Button>
            </div>
          </div>

          {/* 테이블 */}
          <Table
            columns={[
              {
                key: "alarm",
                header: "알림",
                width: 60,
                align: "center",
              },
              {
                key: "blank",
                header: "",
                width: 40,
                align: "center",
              },
              {
                key: "progress",
                header: "경과",
                width: 40,
                align: "center",
              },
              {
                key: "category",
                header: "구분",
                width: 83,
                align: "center",
              },
              {
                key: "merge",
                header: "병합",
                width: 40,
                align: "center",
              },
              {
                key: "receiptNo",
                header: "접수번호",
                width: 128,
                align: "left",
              },
              {
                key: "caseNo",
                header: "사건번호",
                width: 124,
                align: "left",
              },
              {
                key: "hint",
                header: "접수단서",
                width: 80,
                align: "center",
              },
              {
                key: "suspect",
                header: "피(혐)의자",
                width: 100,
                align: "left",
              },
              {
                key: "crime",
                header: "죄명",
                width: 136,
                align: "left",
              },
              {
                key: "victim",
                header: "피해자",
                width: 100,
                align: "left",
              },
              {
                key: "status",
                header: "진행상태",
                width: 97,
                align: "center",
              },
              {
                key: "ship",
                header: "피의선박",
                width: 97,
                align: "left",
              },
            ]}
            data={tableData}
            checkable
            selectedRows={selectedRows}
            onSelectionChange={setSelectedRows}
            onRowClick={(row) => console.log("행 클릭:", row)}
            height={362}
          />
        </div>
      </div>
    </div>
  );
}

export default CaseListPage;
