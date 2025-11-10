import React from "react";
import "./PageTitle.css";

export interface PageTitleAction {
  /** 버튼 키 */
  key: string;
  /** 버튼 라벨 */
  label: string;
  /** 버튼 타입 */
  type?: "primary" | "secondary" | "tertiary";
  /** 아이콘 (선택적) */
  icon?: React.ReactNode;
}

interface PageTitleProps {
  /** 페이지 제목 */
  title: string;
  /** 페이지 부제목 (선택적) */
  subtitle?: string;
  /** 액션 버튼들 (선택적) */
  actions?: PageTitleAction[];
  /** 액션 버튼 클릭 핸들러 */
  onActionClick?: (key: string) => void;
  /** 브레드크럼 (선택적) */
  breadcrumb?: string[];
  /** 추가 콘텐츠 (선택적) */
  extra?: React.ReactNode;
}

/**
 * PageTitle 컴포넌트
 * 페이지 상단에 표시되는 제목 영역
 */
export const PageTitle: React.FC<PageTitleProps> = ({
  title,
  subtitle,
  actions = [],
  onActionClick,
  breadcrumb,
  extra,
}) => {
  const getButtonClass = (type?: string) => {
    switch (type) {
      case "primary":
        return "page-title-action-btn page-title-action-btn--primary";
      case "secondary":
        return "page-title-action-btn page-title-action-btn--secondary";
      case "tertiary":
        return "page-title-action-btn page-title-action-btn--tertiary";
      default:
        return "page-title-action-btn";
    }
  };

  return (
    <div className="page-title-container">
      {/* 브레드크럼 */}
      {breadcrumb && breadcrumb.length > 0 && (
        <div className="page-title-breadcrumb">
          {breadcrumb.map((item, index) => (
            <React.Fragment key={index}>
              <span className="page-title-breadcrumb-item">{item}</span>
              {index < breadcrumb.length - 1 && (
                <span className="page-title-breadcrumb-separator">/</span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* 메인 영역 */}
      <div className="page-title-main">
        {/* 타이틀 섹션 */}
        <div className="page-title-section">
          <h1 className="page-title-heading">{title}</h1>
          {subtitle && <p className="page-title-subtitle">{subtitle}</p>}
        </div>

        {/* 액션 섹션 */}
        {(actions.length > 0 || extra) && (
          <div className="page-title-actions">
            {extra && <div className="page-title-extra">{extra}</div>}
            {actions.map((action) => (
              <button
                key={action.key}
                className={getButtonClass(action.type)}
                onClick={() => onActionClick?.(action.key)}
              >
                {action.icon && (
                  <span className="page-title-action-icon">{action.icon}</span>
                )}
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageTitle;

