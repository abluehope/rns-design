/**
 * SearchFilterPanel 사용 예시
 *
 * 이 파일은 SearchFilterPanel 컴포넌트 사용법을 보여주는 예시입니다.
 */

import React, { useState } from "react";
import { SearchFilterPanel, SearchRow, SearchField } from "./SearchFilterPanel";
import { Radio } from "../Radio";
import { Dropdown } from "../Dropdown";
import { TextField, DatePicker } from "../Input";
import { Checkbox } from "../Checkbox";
import { Button } from "../Button";
import { SearchIcon } from "../Icons";

export const SearchFilterPanelExample: React.FC = () => {
  // State 관리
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

  return (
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
          >
            검색
          </Button>
        </div>
      </SearchRow>
    </SearchFilterPanel>
  );
};

export default SearchFilterPanelExample;
