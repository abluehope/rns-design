import React, { useState } from "react";
import "./DashboardPage.css";
import KPICard from "../components/KPICard";
import Tab from "../components/Tab";

const DashboardPage: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [activeTab, setActiveTab] = useState("recipe");

  const menuItems = [
    { key: "monitoring-basic", label: "모니터링(기본)" },
    { key: "monitoring-detail", label: "모니터링(상세)" },
    { key: "dashboard", label: "대시보드" },
    { key: "gnb", label: "GNB" },
  ];

  const tabItems = [
    { key: "recipe", label: "레시피" },
    { key: "report-input", label: "리포트/투입" },
    { key: "report-output", label: "리포트/배출" },
    { key: "history", label: "이력 비교" },
  ];

  return (
    <div className="dashboard-page">
      {/* Custom GNB */}
      <div className="dashboard-gnb">
        <div className="dashboard-gnb-left">
          <span className="dashboard-gnb-logo">logo</span>
          <nav className="dashboard-gnb-menu">
            {menuItems.map((item) => (
              <button
                key={item.key}
                className={`dashboard-gnb-menu-item ${
                  activeMenu === item.key
                    ? "dashboard-gnb-menu-item--active"
                    : ""
                }`}
                onClick={() => setActiveMenu(item.key)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="dashboard-gnb-right">
          <span className="dashboard-gnb-user">홍길동</span>
          <span className="dashboard-gnb-divider">|</span>
          <button className="dashboard-gnb-link">알림</button>
          <span className="dashboard-gnb-divider">|</span>
          <button className="dashboard-gnb-link">로그아웃</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* KPI Cards Section */}
        <div className="dashboard-kpi-section">
          <KPICard title="그래프1" />
          <KPICard title="그래프2" />
          <KPICard title="그래프3" />
          <KPICard title="그래프4" />
        </div>

        {/* Debriefing Graph Section */}
        <div className="dashboard-graph-section">
          <div className="dashboard-graph-title">
            디브리핑 그래프(이력 비교)
          </div>
          <div className="dashboard-graph-content">
            {/* 그래프 영역 - 추후 차트 라이브러리로 구현 가능 */}
          </div>
        </div>

        {/* Tab Section */}
        <div className="dashboard-tab-section">
          <Tab
            items={tabItems}
            activeKey={activeTab}
            onChange={setActiveTab}
            className="dashboard-tabs"
          />
        </div>

        {/* Detail List Section */}
        <div className="dashboard-detail-section">
          <div className="dashboard-detail-title">상세 목록</div>
          <div className="dashboard-detail-content">
            {/* 상세 목록 내용 - 추후 테이블 컴포넌트로 구현 가능 */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
