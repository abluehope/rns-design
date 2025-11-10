import { useState } from "react";
import DashboardPage from "./pages/DashboardPage";
import CaseListPage from "./pages/CaseListPage";
import ComponentsDemoPage from "./pages/ComponentsDemoPage";
import LandingPage from "./pages/LandingPage";
import InvestigationPage from "./pages/InvestigationPage";
import "./App.css";

type PageType =
  | "dashboard"
  | "caseList"
  | "components"
  | "landing"
  | "investigation";

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("landing");

  return (
    <div className="app-container">
      {/* 최상단 페이지 전환 메뉴 */}
      <div className="app-top-menu">
        <button
          className={`app-menu-btn ${
            currentPage === "dashboard" ? "app-menu-btn--active" : ""
          }`}
          onClick={() => setCurrentPage("dashboard")}
        >
          대시보드
        </button>
        <button
          className={`app-menu-btn ${
            currentPage === "caseList" ? "app-menu-btn--active" : ""
          }`}
          onClick={() => setCurrentPage("caseList")}
        >
          사건 목록
        </button>
        <button
          className={`app-menu-btn ${
            currentPage === "components" ? "app-menu-btn--active" : ""
          }`}
          onClick={() => setCurrentPage("components")}
        >
          컴포넌트 가이드
        </button>
        <button
          className={`app-menu-btn ${
            currentPage === "landing" ? "app-menu-btn--active" : ""
          }`}
          onClick={() => setCurrentPage("landing")}
        >
          랜딩 페이지(와이어 프레임 사용)
        </button>
        <button
          className={`app-menu-btn ${
            currentPage === "investigation" ? "app-menu-btn--active" : ""
          }`}
          onClick={() => setCurrentPage("investigation")}
        >
          해경 페이지
        </button>
      </div>

      {/* 페이지 컨텐츠 */}

      {currentPage === "landing" && <LandingPage />}
      {currentPage === "dashboard" && <DashboardPage />}
      {currentPage === "caseList" && <CaseListPage />}
      {currentPage === "components" && <ComponentsDemoPage />}
      {currentPage === "investigation" && <InvestigationPage />}
    </div>
  );
}

export default App;
