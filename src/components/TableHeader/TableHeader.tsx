import React from "react";
import "./TableHeader.css";

export interface TableHeaderAction {
  /** 액션 버튼 키 */
  key: string;
  /** 버튼 라벨 */
  label: string;
  /** 버튼 클릭 핸들러 */
  onClick?: () => void;
}

export interface TableHeaderProps {
  /** 테이블 제목 */
  title: string;
  /** 도움말 버튼 표시 여부 */
  showGuide?: boolean;
  /** 도움말 버튼 클릭 핸들러 */
  onGuideClick?: () => void;
  /** 액션 버튼 목록 */
  actions?: TableHeaderAction[];
  /** 추가 콘텐츠 */
  extra?: React.ReactNode;
}

/**
 * TableHeader 컴포넌트
 * 테이블 상단의 제목, 도움말, 액션 버튼들을 포함
 */
export const TableHeader: React.FC<TableHeaderProps> = ({
  title,
  showGuide = true,
  onGuideClick,
  actions = [],
  extra,
}) => {
  return (
    <div className="table-header">
      <div className="table-header-left">
        <h2 className="table-header-title">{title}</h2>
        {showGuide && (
          <button
            className="table-header-guide"
            onClick={onGuideClick}
            title="도움말"
          >
            ?
          </button>
        )}
      </div>
      {(actions.length > 0 || extra) && (
        <div className="table-header-right">
          {extra}
          {actions.length > 0 && (
            <div className="table-header-actions">
              {actions.map((action) => (
                <button
                  key={action.key}
                  className="table-header-action-btn"
                  onClick={action.onClick}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TableHeader;
