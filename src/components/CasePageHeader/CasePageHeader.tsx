import React from "react";
import "./CasePageHeader.css";

export interface CasePageHeaderProps {
  /** 페이지 제목 */
  title: string;
  /** 즐겨찾기 활성 여부 */
  isFavorite?: boolean;
  /** 즐겨찾기 클릭 핸들러 */
  onFavoriteClick?: () => void;
  /** 브레드크럼 경로 */
  breadcrumb?: string[];
  /** 도움말 버튼 표시 여부 */
  showGuide?: boolean;
  /** 도움말 버튼 클릭 핸들러 */
  onGuideClick?: () => void;
}

/**
 * CasePageHeader 컴포넌트
 * 사건 페이지 상단의 제목, 즐겨찾기, 브레드크럼, 도움말을 포함
 */
export const CasePageHeader: React.FC<CasePageHeaderProps> = ({
  title,
  isFavorite = false,
  onFavoriteClick,
  breadcrumb,
  showGuide = true,
  onGuideClick,
}) => {
  return (
    <div className="case-page-header">
      {/* 좌측: 제목 + 별표 */}
      <div className="case-page-header-left">
        <h1 className="case-page-header-title">{title}</h1>
        {onFavoriteClick && (
          <button
            className={`case-page-header-favorite ${
              isFavorite ? "case-page-header-favorite--active" : ""
            }`}
            onClick={onFavoriteClick}
            title={isFavorite ? "즐겨찾기 해제" : "즐겨찾기"}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 1.66699L12.575 6.88366L18.3333 7.72533L14.1667 11.7837L15.15 17.517L10 14.8087L4.85 17.517L5.83333 11.7837L1.66667 7.72533L7.425 6.88366L10 1.66699Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill={isFavorite ? "currentColor" : "none"}
              />
            </svg>
          </button>
        )}
      </div>

      {/* 우측: 브레드크럼 + 도움말 */}
      <div className="case-page-header-right">
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="case-page-header-breadcrumb">
            {breadcrumb.map((item, index) => (
              <React.Fragment key={index}>
                <span
                  className={`case-page-header-breadcrumb-item ${
                    index === breadcrumb.length - 1
                      ? "case-page-header-breadcrumb-item--active"
                      : ""
                  }`}
                >
                  {item}
                </span>
                {index < breadcrumb.length - 1 && (
                  <span className="case-page-header-breadcrumb-separator">
                    &gt;
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
        {showGuide && (
          <button
            className="case-page-header-guide"
            onClick={onGuideClick}
            title="도움말"
          >
            ?
          </button>
        )}
      </div>
    </div>
  );
};

export default CasePageHeader;
