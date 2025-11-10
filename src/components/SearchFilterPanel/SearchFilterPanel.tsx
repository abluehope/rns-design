import React from "react";
import "./SearchFilterPanel.css";

export interface SearchFilterPanelProps {
  /** 검색 영역 내용 */
  children: React.ReactNode;
  /** 추가 CSS 클래스 */
  className?: string;
}

export interface SearchRowProps {
  /** 행 내용 */
  children: React.ReactNode;
  /** 추가 CSS 클래스 */
  className?: string;
}

export interface SearchFieldProps {
  /** 필드 라벨 */
  label?: string;
  /** 필드 내용 */
  children: React.ReactNode;
  /** 넓은 필드 여부 */
  wide?: boolean;
  /** 날짜 필드 여부 */
  date?: boolean;
  /** 추가 CSS 클래스 */
  className?: string;
}

/**
 * SearchFilterPanel 컴포넌트
 * 검색 필터 영역을 감싸는 패널
 */
export const SearchFilterPanel: React.FC<SearchFilterPanelProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`search-filter-panel ${className}`.trim()}>{children}</div>
  );
};

/**
 * SearchRow 컴포넌트
 * 검색 필드들을 한 행으로 배치
 */
export const SearchRow: React.FC<SearchRowProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`search-filter-row ${className}`.trim()}>{children}</div>
  );
};

/**
 * SearchField 컴포넌트
 * 개별 검색 필드
 */
export const SearchField: React.FC<SearchFieldProps> = ({
  label,
  children,
  wide = false,
  date = false,
  className = "",
}) => {
  const fieldClass = [
    "search-filter-field",
    wide && "search-filter-field--wide",
    date && "search-filter-field--date",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={fieldClass}>
      {label && <label className="search-filter-label">{label}</label>}
      {children}
    </div>
  );
};

export default SearchFilterPanel;
