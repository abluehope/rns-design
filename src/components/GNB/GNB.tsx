import React from "react";
import "./GNB.css";

export interface GNBMenuItem {
  /** 메뉴 키 */
  key: string;
  /** 메뉴 라벨 */
  label: string;
}

interface GNBProps {
  /** 로고 이미지 URL */
  logoUrl?: string;
  /** 로고 텍스트 */
  logoText?: string;
  /** 메뉴 항목들 */
  menuItems?: GNBMenuItem[];
  /** 활성 메뉴 키 */
  activeMenuKey?: string;
  /** 메뉴 클릭 핸들러 */
  onMenuClick?: (key: string) => void;
  /** 검색어 */
  searchValue?: string;
  /** 검색어 변경 핸들러 */
  onSearchChange?: (value: string) => void;
  /** 검색 핸들러 */
  onSearch?: () => void;
  /** 즐겨찾기 클릭 핸들러 */
  onFavoriteClick?: () => void;
  /** 사용자명 */
  userName?: string;
  /** 햄버거 메뉴 클릭 핸들러 */
  onMenuToggle?: () => void;
}

/**
 * GNB (Global Navigation Bar) 컴포넌트
 */
export const GNB: React.FC<GNBProps> = ({
  logoUrl,
  logoText = "해양경찰",
  menuItems = [],
  activeMenuKey,
  onMenuClick,
  searchValue = "",
  onSearchChange,
  onSearch,
  onFavoriteClick,
  userName = "김일남님",
  onMenuToggle,
}) => {
  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSearch) {
      onSearch();
    }
  };

  return (
    <div className="gnb-container">
      {/* Logo */}
      <div className="gnb-logo">
        {logoUrl && <img src={logoUrl} alt="logo" className="gnb-logo-image" />}
        <span className="gnb-logo-text">{logoText}</span>
      </div>

      {/* Menu */}
      <nav className="gnb-menu">
        {menuItems.map((item) => (
          <button
            key={item.key}
            className={`gnb-menu-item ${
              activeMenuKey === item.key ? "gnb-menu-item--active" : ""
            }`}
            onClick={() => onMenuClick?.(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Right Section */}
      <div className="gnb-right">
        {/* Search */}
        <div className="gnb-search">
          <input
            type="text"
            className="gnb-search-input"
            placeholder="검색어를 입력해주세요."
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            onKeyPress={handleSearchKeyPress}
          />
          <div className="gnb-search-icon">
            <svg width="13" height="14" viewBox="0 0 13 14" fill="none">
              <circle
                cx="5.8"
                cy="5.8"
                r="5.3"
                stroke="#bbbbbb"
                strokeWidth="1"
                fill="none"
              />
              <line
                x1="9.5"
                y1="10.5"
                x2="12.5"
                y2="13.5"
                stroke="#bbbbbb"
                strokeWidth="1"
              />
            </svg>
          </div>
        </div>

        {/* Favorite */}
        <button className="gnb-favorite" onClick={onFavoriteClick}>
          즐겨찾기
        </button>

        {/* Divider */}
        <div className="gnb-divider" />

        {/* User */}
        <span className="gnb-user">{userName}</span>

        {/* Menu Toggle */}
        <button className="gnb-menu-toggle" onClick={onMenuToggle}>
          <div className="gnb-menu-toggle-line" />
          <div className="gnb-menu-toggle-line" />
          <div className="gnb-menu-toggle-line" />
        </button>
      </div>
    </div>
  );
};

export default GNB;

