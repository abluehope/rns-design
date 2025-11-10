import React from "react";
import "./PageHeader.css";

export interface PageHeaderAction {
  /** 액션 키 */
  key: string;
  /** 액션 라벨 */
  label: string;
  /** 버튼 타입 */
  type?: "primary" | "secondary" | "tertiary";
  /** 아이콘 */
  icon?: React.ReactNode;
  /** 클릭 핸들러 */
  onClick?: () => void;
}

interface PageHeaderProps {
  /** 페이지 제목 */
  title: string;
  /** 브레드크럼 경로 */
  breadcrumb?: string[];
  /** 안내 버튼 표시 여부 */
  showGuide?: boolean;
  /** 안내 버튼 클릭 핸들러 */
  onGuideClick?: () => void;
  /** 액션 버튼들 */
  actions?: PageHeaderAction[];
  /** 추가 콘텐츠 */
  extra?: React.ReactNode;
}

/**
 * PageHeader 컴포넌트
 * 페이지 상단의 제목, 브레드크럼, 액션 버튼을 포함
 */
export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  breadcrumb,
  showGuide = false,
  onGuideClick,
  actions,
  extra,
}) => {
  const getButtonClass = (type?: string) => {
    switch (type) {
      case "primary":
        return "page-header-action-btn page-header-action-btn--primary";
      case "secondary":
        return "page-header-action-btn page-header-action-btn--secondary";
      case "tertiary":
        return "page-header-action-btn page-header-action-btn--tertiary";
      default:
        return "page-header-action-btn";
    }
  };

  return (
    <div className="page-header">
      <div className="page-header-top">
        <div className="page-header-left">
          <div className="page-title-area">
            <h1 className="page-title">{title}</h1>
            {showGuide && (
              <button
                className="guide-btn"
                onClick={onGuideClick}
                title="안내"
              >
                ?
              </button>
            )}
          </div>
          {breadcrumb && breadcrumb.length > 0 && (
            <div className="breadcrumb">
              {breadcrumb.map((item, index) => (
                <React.Fragment key={index}>
                  <span
                    className={
                      index === breadcrumb.length - 1
                        ? "breadcrumb-active"
                        : ""
                    }
                  >
                    {item}
                  </span>
                  {index < breadcrumb.length - 1 && (
                    <span className="breadcrumb-separator">&gt;</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {(actions || extra) && (
          <div className="page-header-right">
            {extra}
            {actions && actions.length > 0 && (
              <div className="page-header-actions">
                {actions.map((action) => (
                  <button
                    key={action.key}
                    className={getButtonClass(action.type)}
                    onClick={action.onClick}
                  >
                    {action.icon && (
                      <span className="page-header-action-icon">
                        {action.icon}
                      </span>
                    )}
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;

