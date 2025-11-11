import React, { useState } from "react";
import { GNB } from "../components/GNB";
import { CasePageHeader } from "../components/CasePageHeader";
import { MDITab } from "../components/MDITab";
import { AreaTab } from "../components/AreaTab";
import {
  SearchFilterPanel,
  SearchRow,
  SearchField,
} from "../components/SearchFilterPanel";
import { TableHeader } from "../components/TableHeader";
import { Table } from "../components/Table";
import { Radio } from "../components/Radio";
import { Dropdown } from "../components/Dropdown";
import { TextField, DatePicker } from "../components/Input";
import { Checkbox } from "../components/Checkbox";
import { Button } from "../components/Button";
import { SearchIcon } from "../components/Icons";
import "./InvestigationPage.css";

const InvestigationPage: React.FC = () => {
  // GNB 상태
  const [activeMenu, setActiveMenu] = useState("investigation");
  const [searchValue, setSearchValue] = useState("");

  // 페이지 헤더 상태
  const [isFavorite, setIsFavorite] = useState(false);

  // MDI 탭 상태
  const [activeMDITab, setActiveMDITab] = useState("case-list");

  // Area 탭 상태
  const [activeTab, setActiveTab] = useState("tab1");

  // 검색 필터 상태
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

  // 테이블 상태
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  // 테이블 데이터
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
  ];

  const menuItems = [
    { key: "investigation", label: "사건수사" },
    { key: "evidence", label: "증거자료수집" },
    { key: "warrant", label: "영장관리" },
  ];

  const mdiTabs = [
    { key: "case-list", label: "담당 사건 목록" },
    { key: "general-case", label: "일반사건" },
  ];

  const handleMenuClick = (key: string) => {
    setActiveMenu(key);
    console.log(`메뉴 클릭: ${key}`);
  };

  const handleSearch = () => {
    console.log(`검색: ${searchValue}`);
  };

  const handleFavoriteClick = () => {
    console.log("즐겨찾기 클릭");
  };

  const handleMenuToggle = () => {
    console.log("햄버거 메뉴 클릭");
  };

  const handlePageFavoriteClick = () => {
    setIsFavorite(!isFavorite);
    console.log("페이지 즐겨찾기:", !isFavorite);
  };

  const handleGuideClick = () => {
    console.log("도움말 클릭");
  };

  const handleSearchClick = () => {
    console.log("검색 실행", {
      progressStatus,
      searchType,
      receiptStart,
      receiptEnd,
      dateStart,
      dateEnd,
      targetType,
      shipType,
      assignmentType,
      crime,
      check1,
      check2,
      check3,
    });
  };

  return (
    <div className="investigation-page">
      {/* GNB */}
      <GNB
        logoText="해양경찰"
        menuItems={menuItems}
        activeMenuKey={activeMenu}
        onMenuClick={handleMenuClick}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onSearch={handleSearch}
        onFavoriteClick={handleFavoriteClick}
        userName="김일남님"
        onMenuToggle={handleMenuToggle}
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
      <div className="investigation-content">
        {/* 페이지 헤더 */}
        <CasePageHeader
          title="담당 사건 목록"
          isFavorite={isFavorite}
          onFavoriteClick={handlePageFavoriteClick}
          breadcrumb={["사건처리", "접수/배당", "사건목록", "담당 사건 목록"]}
          showGuide={true}
          onGuideClick={handleGuideClick}
        />

        {/* Area 탭 */}
        <div className="investigation-tab-area">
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

        {/* 검색 필터 */}
        <SearchFilterPanel>
          {/* 첫 번째 행: 진행상태, 담당구분 */}
          <SearchRow>
            <SearchField label="진행상태">
              <div className="search-filter-radio-group">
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
            </SearchField>

            <SearchField label="담당구분">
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
            </SearchField>
          </SearchRow>

          {/* 두 번째 행: 접수번호/사건번호, 대상자, 선박명 */}
          <SearchRow>
            <SearchField wide>
              <div className="search-filter-tab-radio-group">
                <Radio
                  name="searchType"
                  value="receipt"
                  checked={searchType === "receipt"}
                  onChange={() => setSearchType("receipt")}
                  label=""
                />
                <div className="search-filter-tab-radio-label">
                  <button
                    className={`search-filter-tab-radio-btn ${
                      searchType === "receipt"
                        ? "search-filter-tab-radio-btn--active"
                        : ""
                    }`}
                    onClick={() => setSearchType("receipt")}
                  >
                    접수번호
                  </button>
                  <button
                    className={`search-filter-tab-radio-btn ${
                      searchType === "case"
                        ? "search-filter-tab-radio-btn--active"
                        : ""
                    }`}
                    onClick={() => setSearchType("case")}
                  >
                    사건번호
                  </button>
                </div>
                <div className="search-filter-input-range-group">
                  <TextField
                    placeholder="접수번호"
                    value={receiptStart}
                    onChange={(e) => setReceiptStart(e.target.value)}
                  />
                  <span className="search-filter-range-separator">~</span>
                  <TextField
                    placeholder=""
                    value={receiptEnd}
                    onChange={(e) => setReceiptEnd(e.target.value)}
                  />
                </div>
              </div>
            </SearchField>

            <SearchField label="대상자">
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
            </SearchField>

            <SearchField label="선박명">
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
            </SearchField>
          </SearchRow>

          {/* 세 번째 행: 접수일, 죄명, 체크박스, 검색 버튼 */}
          <SearchRow>
            <SearchField date>
              <div className="search-filter-date-field-group">
                <Radio
                  name="dateType"
                  value="date"
                  checked={true}
                  onChange={() => {}}
                  label=""
                />
                <label className="search-filter-label">접수일</label>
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
            </SearchField>

            <SearchField label="죄명">
              <div className="search-filter-input-with-icon">
                <TextField
                  placeholder=""
                  value={crime}
                  onChange={(e) => setCrime(e.target.value)}
                />
                <button className="search-filter-input-icon-btn">
                  <SearchIcon />
                </button>
              </div>
            </SearchField>

            <SearchField>
              <div className="search-filter-checkbox-group">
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
            </SearchField>

            <div className="search-filter-btn-area">
              <Button
                buttonType="Primary"
                size="h29"
                pattern="mixed"
                icon={<SearchIcon />}
                iconPosition="left"
                onClick={handleSearchClick}
              >
                검색
              </Button>
            </div>
          </SearchRow>
        </SearchFilterPanel>

        {/* 테이블 영역 */}
        <div className="investigation-table-area">
          <TableHeader
            title="사건목록"
            showGuide={true}
            onGuideClick={() => console.log("테이블 도움말 클릭")}
            actions={[
              {
                key: "transfer",
                label: "담당사건인계인수",
                onClick: () => console.log("담당사건인계인수 클릭"),
              },
              {
                key: "upload",
                label: "사건목록엑셀업로드",
                onClick: () => console.log("사건목록엑셀업로드 클릭"),
              },
              {
                key: "download",
                label: "사건엑셀다운로드",
                onClick: () => console.log("사건엑셀다운로드 클릭"),
              },
              {
                key: "new",
                label: "신규",
                onClick: () => console.log("신규 클릭"),
              },
              {
                key: "view",
                label: "조회",
                onClick: () => console.log("조회 클릭"),
              },
              {
                key: "merge",
                label: "사건병합",
                onClick: () => console.log("사건병합 클릭"),
              },
            ]}
          />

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

        {/* 통계 정보 */}
        <div className="investigation-statistics">
          <div className="investigation-statistics-left">
            <span className="investigation-stat-item investigation-stat-item--primary">
              <span className="investigation-stat-badge">진행중</span>
              <span className="investigation-stat-count">601건</span>
            </span>
            <span className="investigation-stat-separator">(</span>
            <span className="investigation-stat-item">
              <span className="investigation-stat-badge">입건</span>
              <span className="investigation-stat-count">309건</span>
            </span>
            <span className="investigation-stat-item">
              <span className="investigation-stat-badge">미입건</span>
              <span className="investigation-stat-count">292건</span>
            </span>
            <span className="investigation-stat-separator">)</span>
            <span className="investigation-stat-item">
              <span className="investigation-stat-badge">3개월 이하</span>
              <span className="investigation-stat-count">267건</span>
            </span>
            <span className="investigation-stat-item">
              <span className="investigation-stat-badge">6개월 이하</span>
              <span className="investigation-stat-count">134건</span>
            </span>
            <span className="investigation-stat-item">
              <span className="investigation-stat-badge">6개월 이상</span>
              <span className="investigation-stat-count">200건</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestigationPage;
