import { useState } from "react";
import { Button } from "../components/Button";
import { SearchIcon, CalendarIcon, ExcelIcon } from "../components/Icons";
import { TextField, DatePicker, Search, Spinner } from "../components/Input";
import { Dropdown } from "../components/Dropdown";
import { Checkbox } from "../components/Checkbox";
import { Radio } from "../components/Radio";
import { Table, TableColumn } from "../components/Table";
import "./ComponentsDemoPage.css";

function ComponentsDemoPage() {
  const [textValue, setTextValue] = useState("");
  const [dateValue, setDateValue] = useState("");
  const [dateEndValue, setDateEndValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [spinnerValue, setSpinnerValue] = useState("");
  const [dropdownValue, setDropdownValue] = useState("");
  const [dropdownTextValue, setDropdownTextValue] = useState("");
  const [dropdownMultiValue, setDropdownMultiValue] = useState<string[]>([]);
  const [checkbox1, setCheckbox1] = useState(false);
  const [checkbox2, setCheckbox2] = useState(true);
  const [checkbox3, setCheckbox3] = useState(false);
  const [checkboxRequired, setCheckboxRequired] = useState([
    false,
    false,
    true,
  ]);
  const [radioBasic, setRadioBasic] = useState("option2");
  const [radioRequired, setRadioRequired] = useState("option2");
  const [radioError, setRadioError] = useState("option2");
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const spinnerOptions = [
    { value: "option1", label: "옵션 1" },
    { value: "option2", label: "옵션 2" },
    { value: "option3", label: "옵션 3" },
    { value: "option4", label: "옵션 4" },
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>컴포넌트 가이드</h1>
        <p className="description">
          Figma 디자인을 기반으로 제작된 React 컴포넌트 라이브러리입니다.
          <br />
          버튼과 Input 컴포넌트를 한 페이지에서 모두 확인할 수 있습니다.
        </p>
      </header>

      <main className="app-content">
        {/* Action Button (Large) - h29 */}
        <section className="button-section">
          <h2>Action Button (Large)</h2>
          <p className="section-description">
            중요도 높은 기능이나 별도로 사용을 정의한 화면에 한해 사용
            <br />- 조회영역 및 업무화면 주요 기능 버튼
          </p>

          <div className="button-group">
            <div className="button-column">
              <h3>Primary</h3>
              <div className="button-states">
                <div className="state-item">
                  <span className="state-label">Default</span>
                  <Button buttonType="Primary" size="h29" pattern="text">
                    저장
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Hover</span>
                  <Button
                    buttonType="Primary"
                    size="h29"
                    pattern="text"
                    className="hover-demo"
                  >
                    저장
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Pressed</span>
                  <Button
                    buttonType="Primary"
                    size="h29"
                    pattern="text"
                    className="button--pressed"
                  >
                    저장
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Disabled</span>
                  <Button
                    buttonType="Primary"
                    size="h29"
                    pattern="text"
                    disabled
                  >
                    저장
                  </Button>
                </div>
              </div>
            </div>

            <div className="button-column">
              <h3>Secondary</h3>
              <div className="button-states">
                <div className="state-item">
                  <span className="state-label">Default</span>
                  <Button buttonType="Secondary" size="h29" pattern="text">
                    버튼
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Hover</span>
                  <Button
                    buttonType="Secondary"
                    size="h29"
                    pattern="text"
                    className="hover-demo"
                  >
                    버튼
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Pressed</span>
                  <Button
                    buttonType="Secondary"
                    size="h29"
                    pattern="text"
                    className="button--pressed"
                  >
                    버튼
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Disabled</span>
                  <Button
                    buttonType="Secondary"
                    size="h29"
                    pattern="text"
                    disabled
                  >
                    버튼
                  </Button>
                </div>
              </div>
            </div>

            <div className="button-column">
              <h3>Tertiary</h3>
              <div className="button-states">
                <div className="state-item">
                  <span className="state-label">Default</span>
                  <Button buttonType="Tertiary" size="h29" pattern="text">
                    신규
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Hover</span>
                  <Button
                    buttonType="Tertiary"
                    size="h29"
                    pattern="text"
                    className="hover-demo"
                  >
                    신규
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Pressed</span>
                  <Button
                    buttonType="Tertiary"
                    size="h29"
                    pattern="text"
                    className="button--pressed"
                  >
                    신규
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Disabled</span>
                  <Button
                    buttonType="Tertiary"
                    size="h29"
                    pattern="text"
                    disabled
                  >
                    신규
                  </Button>
                </div>
              </div>
            </div>

            <div className="button-column">
              <h3>Sub</h3>
              <div className="button-states">
                <div className="state-item">
                  <span className="state-label">Default</span>
                  <Button buttonType="Sub" size="h29" pattern="text">
                    전자기록조회
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Hover</span>
                  <Button
                    buttonType="Sub"
                    size="h29"
                    pattern="text"
                    className="hover-demo"
                  >
                    전자기록조회
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Pressed</span>
                  <Button
                    buttonType="Sub"
                    size="h29"
                    pattern="text"
                    className="button--pressed"
                  >
                    전자기록조회
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Disabled</span>
                  <Button buttonType="Sub" size="h29" pattern="text" disabled>
                    전자기록조회
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inner Text Button (Medium) - h27 */}
        <section className="button-section">
          <h2>Inner_Text (Option Button - Medium)</h2>
          <p className="section-description">그리드 내의 기본 기능 버튼</p>

          <div className="button-group">
            <div className="button-column">
              <h3>Inner_text</h3>
              <div className="button-states">
                <div className="state-item">
                  <span className="state-label">Default</span>
                  <Button buttonType="Inner_text" size="h27" pattern="text">
                    이너버튼
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Hover</span>
                  <Button
                    buttonType="Inner_text"
                    size="h27"
                    pattern="text"
                    className="hover-demo"
                  >
                    이너버튼
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Pressed</span>
                  <Button
                    buttonType="Inner_text"
                    size="h27"
                    pattern="text"
                    className="button--pressed"
                  >
                    이너버튼
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Disabled</span>
                  <Button
                    buttonType="Inner_text"
                    size="h27"
                    pattern="text"
                    disabled
                  >
                    이너버튼
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inner Icon Button (Small) - h23 */}
        <section className="button-section">
          <h2>Inner_icon (Option Button - Small)</h2>
          <p className="section-description">인풋(입력필드) 내의 기능 버튼</p>

          <div className="button-group">
            <div className="button-column">
              <h3>Inner_icon - Search</h3>
              <div className="button-states">
                <div className="state-item">
                  <span className="state-label">Default</span>
                  <Button
                    buttonType="Inner_icon"
                    size="h23"
                    pattern="icon"
                    icon={<SearchIcon />}
                  />
                </div>
                <div className="state-item">
                  <span className="state-label">Hover</span>
                  <Button
                    buttonType="Inner_icon"
                    size="h23"
                    pattern="icon"
                    icon={<SearchIcon />}
                    className="hover-demo"
                  />
                </div>
                <div className="state-item">
                  <span className="state-label">Pressed</span>
                  <Button
                    buttonType="Inner_icon"
                    size="h23"
                    pattern="icon"
                    icon={<SearchIcon />}
                    className="button--pressed"
                  />
                </div>
                <div className="state-item">
                  <span className="state-label">Disabled</span>
                  <Button
                    buttonType="Inner_icon"
                    size="h23"
                    pattern="icon"
                    icon={<SearchIcon />}
                    disabled
                  />
                </div>
              </div>
            </div>

            <div className="button-column">
              <h3>Inner_icon - Calendar</h3>
              <div className="button-states">
                <div className="state-item">
                  <span className="state-label">Default</span>
                  <Button
                    buttonType="Inner_icon"
                    size="h23"
                    pattern="icon"
                    icon={<CalendarIcon />}
                  />
                </div>
                <div className="state-item">
                  <span className="state-label">Hover</span>
                  <Button
                    buttonType="Inner_icon"
                    size="h23"
                    pattern="icon"
                    icon={<CalendarIcon />}
                    className="hover-demo"
                  />
                </div>
                <div className="state-item">
                  <span className="state-label">Pressed</span>
                  <Button
                    buttonType="Inner_icon"
                    size="h23"
                    pattern="icon"
                    icon={<CalendarIcon />}
                    className="button--pressed"
                  />
                </div>
                <div className="state-item">
                  <span className="state-label">Disabled</span>
                  <Button
                    buttonType="Inner_icon"
                    size="h23"
                    pattern="icon"
                    icon={<CalendarIcon />}
                    disabled
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 아이콘 버튼 */}
        <section className="button-section">
          <h2>아이콘 버튼</h2>
          <p className="section-description">
            - 마우스호버 시 툴팁 제공
            <br />- 신규 추가 작업 시 툴팁에 노출할 명칭도 함께 퍼블팀에
            전달해야합니다.
          </p>

          <div className="button-group">
            <div className="button-column">
              <h3>Tertiary - icon</h3>
              <div className="button-states">
                <div className="state-item">
                  <span className="state-label">Default</span>
                  <Button
                    buttonType="Tertiary"
                    size="h29"
                    pattern="icon"
                    icon={<ExcelIcon />}
                    title="엑셀 다운로드"
                  />
                </div>
                <div className="state-item">
                  <span className="state-label">Hover</span>
                  <Button
                    buttonType="Tertiary"
                    size="h29"
                    pattern="icon"
                    icon={<ExcelIcon />}
                    className="hover-demo"
                    title="엑셀 다운로드"
                  />
                </div>
                <div className="state-item">
                  <span className="state-label">Pressed</span>
                  <Button
                    buttonType="Tertiary"
                    size="h29"
                    pattern="icon"
                    icon={<ExcelIcon />}
                    className="button--pressed"
                    title="엑셀 다운로드"
                  />
                </div>
                <div className="state-item">
                  <span className="state-label">Disabled</span>
                  <Button
                    buttonType="Tertiary"
                    size="h29"
                    pattern="icon"
                    icon={<ExcelIcon />}
                    disabled
                    title="엑셀 다운로드"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mixed Pattern */}
        <section className="button-section">
          <h2>Tertiary - mixed</h2>
          <p className="section-description">
            텍스트와 아이콘을 함께 사용하는 버튼
          </p>

          <div className="button-group">
            <div className="button-column">
              <h3>Mixed Pattern</h3>
              <div className="button-states">
                <div className="state-item">
                  <span className="state-label">Left Icon</span>
                  <Button
                    buttonType="Tertiary"
                    size="h29"
                    pattern="mixed"
                    icon={<ExcelIcon />}
                    iconPosition="left"
                  >
                    Excel
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Right Icon</span>
                  <Button
                    buttonType="Primary"
                    size="h29"
                    pattern="mixed"
                    icon={<SearchIcon />}
                    iconPosition="right"
                  >
                    검색
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* inner버튼 (h20px) */}
        <section className="button-section">
          <h2>inner버튼 (h20px)</h2>
          <p className="section-description">가장 작은 크기의 버튼</p>

          <div className="button-group">
            <div className="button-column">
              <h3>Size h20</h3>
              <div className="button-states">
                <div className="state-item">
                  <span className="state-label">Default</span>
                  <Button buttonType="Inner_text" size="h20" pattern="text">
                    추가
                  </Button>
                </div>
                <div className="state-item">
                  <span className="state-label">Disabled</span>
                  <Button
                    buttonType="Inner_text"
                    size="h20"
                    pattern="text"
                    disabled
                  >
                    추가
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 반영 예시 */}
        <section className="button-section example-section">
          <h2>반영 예시</h2>
          <div className="example-container">
            <div className="example-group">
              <h3>조회 영역</h3>
              <div className="example-buttons">
                <Button buttonType="Primary" size="h29">
                  조회
                </Button>
                <Button buttonType="Secondary" size="h29">
                  초기화
                </Button>
                <Button buttonType="Tertiary" size="h29">
                  신규
                </Button>
                <Button buttonType="Tertiary" size="h29">
                  저장
                </Button>
                <Button buttonType="Tertiary" size="h29">
                  삭제
                </Button>
              </div>
            </div>

            <div className="example-group">
              <h3>그리드 영역</h3>
              <div className="example-buttons">
                <Button buttonType="Sub" size="h29">
                  전자기록조회
                </Button>
                <Button
                  buttonType="Tertiary"
                  size="h29"
                  pattern="icon"
                  icon={<ExcelIcon />}
                  title="엑셀 다운로드"
                />
                <Button buttonType="Inner_text" size="h27">
                  상세보기
                </Button>
              </div>
            </div>

            <div className="example-group">
              <h3>입력 필드 내</h3>
              <div className="example-buttons">
                <Button
                  buttonType="Inner_icon"
                  size="h23"
                  pattern="icon"
                  icon={<SearchIcon />}
                  title="검색"
                />
                <Button
                  buttonType="Inner_icon"
                  size="h23"
                  pattern="icon"
                  icon={<CalendarIcon />}
                  title="달력"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Input Components Section */}
        <section className="button-section" style={{ marginTop: "80px" }}>
          <h1 style={{ fontSize: "28px", marginBottom: "16px" }}>
            Input Case 컴포넌트
          </h1>
          <p className="section-description">
            사용자 정보를 입력하는데 사용하는 입력 컴포넌트로 정확하게 정보를
            입력할 수 있도록 안내문구(Placeholder)를 제공합니다.
            <br />
            입력 정보에 따라 다양하게 조합한 인풋 컴포넌트입니다. 현재 진행되는
            상황에 맞는 인풋을 사용합니다.
          </p>
        </section>

        {/* Text Field */}
        <section className="button-section">
          <h2>Text Field</h2>
          <p className="section-description">일반 텍스트 입력 필드</p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Default</h3>
              <TextField
                placeholder="입력하세요"
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
              />
            </div>

            <div className="input-demo-item">
              <h3>Focus In (typing)</h3>
              <TextField state="focus-in" value="Text" showClearButton />
            </div>

            <div className="input-demo-item">
              <h3>Focus Out</h3>
              <TextField state="focus-out" value="Text" />
            </div>

            <div className="input-demo-item">
              <h3>Read Only</h3>
              <TextField value="Text" readOnly />
            </div>

            <div className="input-demo-item">
              <h3>Disabled</h3>
              <TextField placeholder="Disabled" disabled />
            </div>

            <div className="input-demo-item">
              <h3>Error</h3>
              <TextField
                state="error"
                value="Error"
                errorMessage="입력 형식이 올바르지 않습니다."
              />
            </div>

            <div className="input-demo-item">
              <h3>Success</h3>
              <TextField
                state="success"
                value="Success"
                successMessage="입력이 완료되었습니다."
              />
            </div>

            <div className="input-demo-item">
              <h3>Necessary (필수입력)</h3>
              <TextField state="necessary" value="필수입력" />
            </div>
          </div>
        </section>

        {/* Date Picker */}
        <section className="button-section">
          <h2>Date Picker</h2>
          <p className="section-description">날짜 선택 입력 필드</p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Default (Single)</h3>
              <DatePicker
                value={dateValue}
                onChange={setDateValue}
                onCalendarClick={() => console.log("Calendar clicked")}
              />
            </div>

            <div className="input-demo-item">
              <h3>Focus In</h3>
              <DatePicker state="focus-in" value="2023-01-31" showClearButton />
            </div>

            <div className="input-demo-item">
              <h3>Focus Out</h3>
              <DatePicker state="focus-out" value="2023-01-31" />
            </div>

            <div className="input-demo-item">
              <h3>Read Only</h3>
              <DatePicker value="2023-01-31" readOnly />
            </div>

            <div className="input-demo-item">
              <h3>Disabled</h3>
              <DatePicker value="2023-01-31" disabled />
            </div>

            <div className="input-demo-item">
              <h3>Error</h3>
              <DatePicker state="error" placeholder="YYYY-MM-DD" />
            </div>

            <div className="input-demo-item">
              <h3>Success</h3>
              <DatePicker state="success" placeholder="YYYY-MM-DD" />
            </div>

            <div className="input-demo-item">
              <h3>Necessary</h3>
              <DatePicker state="necessary" placeholder="YYYY-MM-DD" />
            </div>
          </div>

          <h3 style={{ marginTop: "32px" }}>2 Split (Date Range)</h3>
          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Default</h3>
              <DatePicker
                split="2split"
                value={dateValue}
                endValue={dateEndValue}
                onChange={setDateValue}
                onEndChange={setDateEndValue}
                onCalendarClick={() => console.log("Start calendar clicked")}
                onEndCalendarClick={() => console.log("End calendar clicked")}
              />
            </div>

            <div className="input-demo-item">
              <h3>Focus Out</h3>
              <DatePicker
                split="2split"
                state="focus-out"
                value="2023-01-01"
                endValue="2023-01-31"
              />
            </div>

            <div className="input-demo-item">
              <h3>Error</h3>
              <DatePicker
                split="2split"
                state="error"
                value="2023-01-01"
                endValue="2023-01-31"
              />
            </div>

            <div className="input-demo-item">
              <h3>Success</h3>
              <DatePicker
                split="2split"
                state="success"
                value="2023-01-01"
                endValue="2023-01-31"
              />
            </div>

            <div className="input-demo-item">
              <h3>Necessary</h3>
              <DatePicker
                split="2split"
                state="necessary"
                value="2023-01-01"
                endValue="2023-01-31"
              />
            </div>

            <div className="input-demo-item">
              <h3>Read Only</h3>
              <DatePicker
                split="2split"
                value="2023-01-01"
                endValue="2023-01-31"
                readOnly
              />
            </div>

            <div className="input-demo-item">
              <h3>Disabled</h3>
              <DatePicker
                split="2split"
                value="2023-01-01"
                endValue="2023-01-31"
                disabled
              />
            </div>
          </div>
        </section>

        {/* Search */}
        <section className="button-section">
          <h2>Search</h2>
          <p className="section-description">검색 기능이 포함된 입력 필드</p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Default</h3>
              <Search
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onSearch={(value) => console.log("Search:", value)}
              />
            </div>

            <div className="input-demo-item">
              <h3>Focus In</h3>
              <Search state="focus-in" value="Text" showClearButton />
            </div>

            <div className="input-demo-item">
              <h3>Focus Out</h3>
              <Search state="focus-out" value="Text" />
            </div>

            <div className="input-demo-item">
              <h3>Read Only</h3>
              <Search value="Text" readOnly />
            </div>

            <div className="input-demo-item">
              <h3>Disabled</h3>
              <Search value="Text" disabled />
            </div>

            <div className="input-demo-item">
              <h3>Error</h3>
              <Search state="error" value="Text" />
            </div>

            <div className="input-demo-item">
              <h3>Success</h3>
              <Search state="success" value="Text" />
            </div>

            <div className="input-demo-item">
              <h3>Necessary</h3>
              <Search state="necessary" value="Text" />
            </div>
          </div>
        </section>

        {/* Spinner */}
        <section className="button-section">
          <h2>Spinner (Select)</h2>
          <p className="section-description">드롭다운 선택 필드</p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Default</h3>
              <Spinner
                value={spinnerValue}
                onChange={setSpinnerValue}
                options={spinnerOptions}
              />
            </div>

            <div className="input-demo-item">
              <h3>Disabled</h3>
              <Spinner options={spinnerOptions} disabled />
            </div>
          </div>
        </section>

        {/* Dropdown Section */}
        <section className="button-section" style={{ marginTop: "80px" }}>
          <h1 style={{ fontSize: "28px", marginBottom: "16px" }}>
            Dropdown 컴포넌트
          </h1>
          <p className="section-description">
            선택 가능한 옵션개수가 다수일 경우, 드롭다운 메뉴를 사용해
            노출합니다.
            <br />
            선택 정보에 따라 기본형(선택)과 텍스트를 직접 입력하여 선택할 수
            있는 입력형 케이스를 제공합니다.
          </p>
        </section>

        {/* Dropdown - Select Case */}
        <section className="button-section">
          <h2>Select (선택형)</h2>
          <p className="section-description">
            드롭다운에서 옵션을 선택하는 기본 형태
          </p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Default</h3>
              <Dropdown
                case="select"
                placeholder="선택하세요"
                value={dropdownValue}
                onChange={(val) => setDropdownValue(val as string)}
                options={[
                  { value: "1", label: "선택값1" },
                  { value: "2", label: "선택값2" },
                  { value: "3", label: "선택값3" },
                  { value: "4", label: "선택값4" },
                  { value: "5", label: "선택값5" },
                  { value: "6", label: "선택값6" },
                ]}
              />
            </div>

            <div className="input-demo-item">
              <h3>Focus In</h3>
              <Dropdown
                case="select"
                state="focus-in"
                value="1"
                options={[
                  { value: "1", label: "선택됨" },
                  { value: "2", label: "선택값2" },
                ]}
                showClearButton
              />
            </div>

            <div className="input-demo-item">
              <h3>Focus Out</h3>
              <Dropdown
                case="select"
                state="focus-out"
                value="1"
                options={[
                  { value: "1", label: "선택됨" },
                  { value: "2", label: "선택값2" },
                ]}
              />
            </div>

            <div className="input-demo-item">
              <h3>Read Only</h3>
              <Dropdown
                case="select"
                value="1"
                options={[
                  { value: "1", label: "선택하세요" },
                  { value: "2", label: "선택값2" },
                ]}
                readOnly
              />
            </div>

            <div className="input-demo-item">
              <h3>Disabled</h3>
              <Dropdown
                case="select"
                placeholder="선택하세요"
                options={[]}
                disabled
              />
            </div>

            <div className="input-demo-item">
              <h3>Error</h3>
              <Dropdown
                case="select"
                state="error"
                placeholder="선택하세요"
                options={[
                  { value: "1", label: "선택값1" },
                  { value: "2", label: "선택값2" },
                ]}
              />
            </div>

            <div className="input-demo-item">
              <h3>Success</h3>
              <Dropdown
                case="select"
                state="success"
                value="1"
                options={[
                  { value: "1", label: "Success" },
                  { value: "2", label: "선택값2" },
                ]}
              />
            </div>

            <div className="input-demo-item">
              <h3>Necessary</h3>
              <Dropdown
                case="select"
                state="necessary"
                value="1"
                options={[
                  { value: "1", label: "Success" },
                  { value: "2", label: "선택값2" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Dropdown - Text Case */}
        <section className="button-section">
          <h2>Text (입력형)</h2>
          <p className="section-description">
            직접 입력이 가능하거나 검색할 수 있는 드롭다운
          </p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Default</h3>
              <Dropdown
                case="text"
                placeholder="선택하세요.(직접 입력 가능)"
                value={dropdownTextValue}
                onChange={(val) => setDropdownTextValue(val as string)}
                options={[
                  { value: "1", label: "선택값1" },
                  { value: "2", label: "선택값2" },
                  { value: "3", label: "선택값3" },
                ]}
                searchable
              />
            </div>

            <div className="input-demo-item">
              <h3>Focus In</h3>
              <Dropdown
                case="text"
                state="focus-in"
                value="Text"
                options={[
                  { value: "1", label: "선택값1" },
                  { value: "2", label: "선택값2" },
                ]}
                searchable
                showClearButton
              />
            </div>

            <div className="input-demo-item">
              <h3>Focus Out</h3>
              <Dropdown
                case="text"
                state="focus-out"
                value="선택됨"
                options={[
                  { value: "1", label: "선택됨" },
                  { value: "2", label: "선택값2" },
                ]}
              />
            </div>

            <div className="input-demo-item">
              <h3>Read Only</h3>
              <Dropdown
                case="text"
                placeholder="선택하세요.(직접 입력 가능)"
                options={[
                  { value: "1", label: "선택값1" },
                  { value: "2", label: "선택값2" },
                ]}
                readOnly
              />
            </div>

            <div className="input-demo-item">
              <h3>Disabled</h3>
              <Dropdown
                case="text"
                placeholder="선택하세요.(직접 입력 가능)"
                options={[]}
                disabled
              />
            </div>

            <div className="input-demo-item">
              <h3>Error</h3>
              <Dropdown
                case="text"
                state="error"
                placeholder="선택하세요.(직접 입력 가능)"
                options={[
                  { value: "1", label: "선택값1" },
                  { value: "2", label: "선택값2" },
                ]}
              />
            </div>

            <div className="input-demo-item">
              <h3>Success</h3>
              <Dropdown
                case="text"
                state="success"
                placeholder="선택하세요.(직접 입력 가능)"
                options={[
                  { value: "1", label: "선택값1" },
                  { value: "2", label: "선택값2" },
                ]}
              />
            </div>

            <div className="input-demo-item">
              <h3>Necessary</h3>
              <Dropdown
                case="text"
                state="necessary"
                placeholder="선택하세요.(직접 입력 가능)"
                options={[
                  { value: "1", label: "선택값1" },
                  { value: "2", label: "선택값2" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Dropdown - Multiple Selection */}
        <section className="button-section">
          <h2>다중선택 (체크박스)</h2>
          <p className="section-description">
            체크박스를 통해 여러 옵션을 선택할 수 있는 드롭다운
          </p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Multiple Selection</h3>
              <Dropdown
                case="select"
                placeholder="선택하세요"
                value={dropdownMultiValue}
                onChange={(val) => setDropdownMultiValue(val as string[])}
                options={[
                  { value: "sk_mobile", label: "SK이동전화" },
                  { value: "lgu_mobile", label: "LGU+이동전화" },
                  { value: "kt_mobile", label: "KT이동전화" },
                  { value: "sk_internet", label: "SK인터넷" },
                  { value: "option5", label: "옵션" },
                  { value: "option6", label: "옵션" },
                ]}
                multiple
                width={267}
              />
            </div>

            <div className="input-demo-item">
              <h3>Selected Items</h3>
              <Dropdown
                case="select"
                value={["sk_mobile", "lgu_mobile", "kt_mobile", "sk_internet"]}
                options={[
                  { value: "sk_mobile", label: "SK이동전화" },
                  { value: "lgu_mobile", label: "LGU+이동전화" },
                  { value: "kt_mobile", label: "KT이동전화" },
                  { value: "sk_internet", label: "SK인터넷" },
                ]}
                multiple
                width={267}
              />
            </div>

            <div className="input-demo-item">
              <h3>Searchable Text</h3>
              <Dropdown
                case="text"
                placeholder="검색하세요"
                options={[
                  { value: "sk_mobile", label: "SK이동전화" },
                  { value: "sk_internet", label: "SK인터넷" },
                  { value: "sk_phone", label: "SK전화" },
                  { value: "sk_service", label: "SK서비스" },
                ]}
                searchable
                width={267}
              />
            </div>

            <div className="input-demo-item">
              <h3>Long Text (말줄임)</h3>
              <Dropdown
                case="select"
                value="long_text"
                options={[
                  {
                    value: "long_text",
                    label: "선택값 선택값 선택값 선택값 선택값 선택값",
                  },
                  { value: "2", label: "선택값2" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Checkbox Section */}
        <section className="button-section" style={{ marginTop: "80px" }}>
          <h1 style={{ fontSize: "28px", marginBottom: "16px" }}>
            Checkbox 컴포넌트
          </h1>
          <p className="section-description">
            체크박스는 여러 항목 중 다중 선택 시 주로 사용합니다.
            <br />
            사용자가 다중 선택임을 인지할 수 있도록 안내문구를 사용할 것을
            권장합니다.
          </p>
        </section>

        {/* Checkbox - Basic States */}
        <section className="button-section">
          <h2>기본 상태</h2>
          <p className="section-description">체크박스의 4가지 기본 상태</p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Select (선택됨)</h3>
              <Checkbox checked={true} label="옵션" />
            </div>

            <div className="input-demo-item">
              <h3>Unselect (선택 안됨)</h3>
              <Checkbox checked={false} label="옵션" />
            </div>

            <div className="input-demo-item">
              <h3>Disabled</h3>
              <Checkbox disabled label="옵션" />
            </div>

            <div className="input-demo-item">
              <h3>Disabled (Select)</h3>
              <Checkbox checked={true} disabled label="옵션" />
            </div>
          </div>
        </section>

        {/* Checkbox - Interactive */}
        <section className="button-section">
          <h2>인터랙티브 체크박스</h2>
          <p className="section-description">
            클릭하여 상태를 변경할 수 있는 체크박스
          </p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Basic</h3>
              <div style={{ display: "flex", gap: "12px" }}>
                <Checkbox
                  checked={checkbox1}
                  onChange={setCheckbox1}
                  label="옵션"
                />
                <Checkbox
                  checked={checkbox2}
                  onChange={setCheckbox2}
                  label="옵션"
                />
                <Checkbox
                  checked={checkbox3}
                  onChange={setCheckbox3}
                  label="옵션"
                />
              </div>
            </div>

            <div className="input-demo-item">
              <h3>필수인 경우 (노란색 배경)</h3>
              <div style={{ display: "flex", gap: "12px" }}>
                <Checkbox
                  checked={checkboxRequired[0]}
                  onChange={(checked) =>
                    setCheckboxRequired([
                      checked,
                      checkboxRequired[1],
                      checkboxRequired[2],
                    ])
                  }
                  label="옵션"
                  required
                />
                <Checkbox
                  checked={checkboxRequired[1]}
                  onChange={(checked) =>
                    setCheckboxRequired([
                      checkboxRequired[0],
                      checked,
                      checkboxRequired[2],
                    ])
                  }
                  label="옵션"
                  required
                />
                <Checkbox
                  checked={checkboxRequired[2]}
                  onChange={(checked) =>
                    setCheckboxRequired([
                      checkboxRequired[0],
                      checkboxRequired[1],
                      checked,
                    ])
                  }
                  label="옵션"
                  required
                />
              </div>
            </div>

            <div className="input-demo-item">
              <h3>필수 + 에러 상태 (빨간색 테두리)</h3>
              <div style={{ display: "flex", gap: "12px" }}>
                <Checkbox checked={false} label="옵션" required error />
                <Checkbox checked={true} label="옵션" required error />
              </div>
            </div>
          </div>
        </section>

        {/* Checkbox - Grid Example */}
        <section className="button-section">
          <h2>그리드(테이블) 반영 예시</h2>
          <p className="section-description">
            실제 테이블에서 사용되는 체크박스 예시
          </p>

          <div
            style={{
              border: "1px solid #d9dbe0",
              borderRadius: "4px",
              overflow: "hidden",
              maxWidth: "600px",
            }}
          >
            {/* Table Header */}
            <div
              style={{
                display: "flex",
                backgroundColor: "#f5f6f8",
                borderBottom: "1px solid #d9dbe0",
              }}
            >
              <div
                style={{
                  width: "200px",
                  padding: "10px",
                  borderRight: "1px solid #d9dbe0",
                  fontFamily: "Malgun Gothic",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#515a65",
                  textAlign: "center",
                }}
              >
                Checkbox
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "10px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <Checkbox checked={false} label="옵션" />
                <Checkbox checked={true} label="옵션" />
                <Checkbox checked={false} label="옵션" />
              </div>
            </div>

            {/* Table Row - Required */}
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid #d9dbe0",
              }}
            >
              <div
                style={{
                  width: "200px",
                  padding: "10px",
                  borderRight: "1px solid #d9dbe0",
                  fontFamily: "Malgun Gothic",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#515a65",
                  textAlign: "center",
                  backgroundColor: "#f5f6f8",
                }}
              >
                *Checkbox
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "10px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <Checkbox checked={false} label="옵션" required />
                <Checkbox checked={false} label="옵션" required />
                <Checkbox checked={true} label="옵션" required />
              </div>
            </div>

            {/* Table Row - Required + Error */}
            <div style={{ display: "flex" }}>
              <div
                style={{
                  width: "200px",
                  padding: "10px",
                  borderRight: "1px solid #d9dbe0",
                  fontFamily: "Malgun Gothic",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#515a65",
                  textAlign: "center",
                  backgroundColor: "#f5f6f8",
                }}
              >
                *Checkbox
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "10px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <Checkbox checked={false} label="옵션" required error />
                <Checkbox checked={true} label="옵션" required error />
              </div>
            </div>
          </div>
        </section>

        {/* Radio Section */}
        <section className="button-section" style={{ marginTop: "80px" }}>
          <h1 style={{ fontSize: "28px", marginBottom: "16px" }}>
            Radio button 컴포넌트
          </h1>
          <p className="section-description">
            라디오버튼은 사용자가 여러개의 항목에서 하나의 항목만 선택할 수
            있도록 합니다.
          </p>
        </section>

        {/* Radio - Basic States */}
        <section className="button-section">
          <h2>기본 상태</h2>
          <p className="section-description">라디오 버튼의 4가지 기본 상태</p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Select (선택됨)</h3>
              <Radio checked={true} label="옵션" />
            </div>

            <div className="input-demo-item">
              <h3>Unselect (선택 안됨)</h3>
              <Radio checked={false} label="옵션" />
            </div>

            <div className="input-demo-item">
              <h3>Disabled</h3>
              <Radio disabled label="옵션" />
            </div>

            <div className="input-demo-item">
              <h3>Disabled (Select)</h3>
              <Radio checked={true} disabled label="옵션" />
            </div>
          </div>
        </section>

        {/* Radio - Interactive */}
        <section className="button-section">
          <h2>인터랙티브 라디오 버튼</h2>
          <p className="section-description">
            클릭하여 하나만 선택할 수 있는 라디오 버튼 그룹
          </p>

          <div className="input-demo-grid">
            <div className="input-demo-item">
              <h3>Basic</h3>
              <div style={{ display: "flex", gap: "12px" }}>
                <Radio
                  name="radio-basic"
                  value="option1"
                  checked={radioBasic === "option1"}
                  onChange={() => setRadioBasic("option1")}
                  label="옵션"
                />
                <Radio
                  name="radio-basic"
                  value="option2"
                  checked={radioBasic === "option2"}
                  onChange={() => setRadioBasic("option2")}
                  label="옵션"
                />
                <Radio
                  name="radio-basic"
                  value="option3"
                  checked={radioBasic === "option3"}
                  onChange={() => setRadioBasic("option3")}
                  label="옵션"
                />
                <Radio
                  name="radio-basic"
                  value="option4"
                  checked={radioBasic === "option4"}
                  onChange={() => setRadioBasic("option4")}
                  label="옵션"
                />
              </div>
            </div>

            <div className="input-demo-item">
              <h3>필수인 경우 (노란색 배경)</h3>
              <div style={{ display: "flex", gap: "12px" }}>
                <Radio
                  name="radio-required"
                  value="option1"
                  checked={radioRequired === "option1"}
                  onChange={() => setRadioRequired("option1")}
                  label="옵션"
                  required
                />
                <Radio
                  name="radio-required"
                  value="option2"
                  checked={radioRequired === "option2"}
                  onChange={() => setRadioRequired("option2")}
                  label="옵션"
                  required
                />
              </div>
            </div>

            <div className="input-demo-item">
              <h3>필수 + 에러 상태 (빨간색 테두리)</h3>
              <div style={{ display: "flex", gap: "12px" }}>
                <Radio
                  name="radio-error"
                  value="option1"
                  checked={radioError === "option1"}
                  onChange={() => setRadioError("option1")}
                  label="옵션"
                  required
                  error
                />
                <Radio
                  name="radio-error"
                  value="option2"
                  checked={radioError === "option2"}
                  onChange={() => setRadioError("option2")}
                  label="옵션"
                  required
                  error
                />
              </div>
            </div>
          </div>
        </section>

        {/* Radio - Grid Example */}
        <section className="button-section">
          <h2>그리드(테이블) 반영 예시</h2>
          <p className="section-description">
            실제 테이블에서 사용되는 라디오 버튼 예시
          </p>

          <div
            style={{
              border: "1px solid #d9dbe0",
              borderRadius: "4px",
              overflow: "hidden",
              maxWidth: "600px",
            }}
          >
            {/* Table Header */}
            <div
              style={{
                display: "flex",
                backgroundColor: "#f5f6f8",
                borderBottom: "1px solid #d9dbe0",
              }}
            >
              <div
                style={{
                  width: "200px",
                  padding: "10px",
                  borderRight: "1px solid #d9dbe0",
                  fontFamily: "Malgun Gothic",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#515a65",
                  textAlign: "center",
                }}
              >
                Radio
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "10px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <Radio name="radio-grid-1" checked={false} label="옵션" />
                <Radio name="radio-grid-1" checked={true} label="옵션" />
                <Radio name="radio-grid-1" checked={false} label="옵션" />
                <Radio name="radio-grid-1" checked={false} label="옵션" />
              </div>
            </div>

            {/* Table Row - Required */}
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid #d9dbe0",
              }}
            >
              <div
                style={{
                  width: "200px",
                  padding: "10px",
                  borderRight: "1px solid #d9dbe0",
                  fontFamily: "Malgun Gothic",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#515a65",
                  textAlign: "center",
                  backgroundColor: "#f5f6f8",
                }}
              >
                *Radio
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "10px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <Radio
                  name="radio-grid-2"
                  checked={false}
                  label="옵션"
                  required
                />
                <Radio
                  name="radio-grid-2"
                  checked={true}
                  label="옵션"
                  required
                />
              </div>
            </div>

            {/* Table Row - Required + Error */}
            <div style={{ display: "flex" }}>
              <div
                style={{
                  width: "200px",
                  padding: "10px",
                  borderRight: "1px solid #d9dbe0",
                  fontFamily: "Malgun Gothic",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#515a65",
                  textAlign: "center",
                  backgroundColor: "#f5f6f8",
                }}
              >
                *Radio
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "10px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <Radio
                  name="radio-grid-3"
                  checked={false}
                  label="옵션"
                  required
                  error
                />
                <Radio
                  name="radio-grid-3"
                  checked={true}
                  label="옵션"
                  required
                  error
                />
              </div>
            </div>
          </div>
        </section>

        {/* Input 사용 예시 */}
        <section className="button-section example-section">
          <h2>Input 사용 예시</h2>
          <div className="example-container">
            <div className="example-group">
              <h3>사용자 정보 입력 폼</h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  maxWidth: "400px",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "4px",
                      fontSize: "13px",
                    }}
                  >
                    이름 *
                  </label>
                  <TextField
                    state="necessary"
                    placeholder="이름을 입력하세요"
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "4px",
                      fontSize: "13px",
                    }}
                  >
                    생년월일
                  </label>
                  <DatePicker placeholder="YYYY-MM-DD" />
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "4px",
                      fontSize: "13px",
                    }}
                  >
                    주소 검색
                  </label>
                  <Search
                    placeholder="주소를 검색하세요"
                    onSearch={(value) => alert(`검색: ${value}`)}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "4px",
                      fontSize: "13px",
                    }}
                  >
                    지역
                  </label>
                  <Spinner
                    placeholder="지역을 선택하세요"
                    options={[
                      { value: "seoul", label: "서울" },
                      { value: "busan", label: "부산" },
                      { value: "daegu", label: "대구" },
                      { value: "incheon", label: "인천" },
                    ]}
                  />
                </div>
              </div>
            </div>

            <div className="example-group">
              <h3>검색 조건 설정</h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{ display: "flex", gap: "8px", alignItems: "center" }}
                >
                  <label style={{ fontSize: "13px", minWidth: "80px" }}>
                    기간 선택:
                  </label>
                  <DatePicker
                    split="2split"
                    value="2023-01-01"
                    endValue="2023-12-31"
                  />
                </div>
                <div
                  style={{ display: "flex", gap: "8px", alignItems: "center" }}
                >
                  <label style={{ fontSize: "13px", minWidth: "80px" }}>
                    검색어:
                  </label>
                  <Search placeholder="검색어를 입력하세요" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>© 2024 Component Guide</p>
      </footer>
    </div>
  );
}

export default ComponentsDemoPage;
