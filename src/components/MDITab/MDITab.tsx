import React from "react";
import "./MDITab.css";

export interface MDITabItem {
  /** 탭 키 */
  key: string;
  /** 탭 라벨 */
  label: string;
}

interface MDITabProps {
  /** 탭 항목들 */
  items: MDITabItem[];
  /** 활성 탭 키 */
  activeKey?: string;
  /** 탭 클릭 핸들러 */
  onTabClick?: (key: string) => void;
  /** 탭 닫기 핸들러 */
  onTabClose?: (key: string) => void;
  /** 왼쪽 화살표 클릭 핸들러 */
  onPrevClick?: () => void;
  /** 오른쪽 화살표 클릭 핸들러 */
  onNextClick?: () => void;
  /** 리스트 버튼 클릭 핸들러 */
  onListClick?: () => void;
  /** 전체 닫기 버튼 클릭 핸들러 */
  onCloseAllClick?: () => void;
}

/**
 * MDI Tab (Multi-Document Interface Tab) 컴포넌트
 * 여러 문서/화면을 탭으로 관리하는 컴포넌트
 */
export const MDITab: React.FC<MDITabProps> = ({
  items = [],
  activeKey,
  onTabClick,
  onTabClose,
  onPrevClick,
  onNextClick,
  onListClick,
  onCloseAllClick,
}) => {
  return (
    <div className="mdi-tab-container">
      {/* 탭 목록 */}
      <div className="mdi-tab-list">
        {items.map((item) => {
          const isActive = activeKey === item.key;
          return (
            <div
              key={item.key}
              className={`mdi-tab-item ${
                isActive ? "mdi-tab-item--active" : ""
              }`}
              onClick={() => onTabClick?.(item.key)}
            >
              <div className="mdi-tab-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <line
                    x1="5.9"
                    y1="7"
                    x2="16.9"
                    y2="18"
                    stroke="#c6cdd5"
                    strokeWidth="1"
                  />
                  <rect
                    x="3"
                    y="4"
                    width="14"
                    height="14"
                    stroke="#3f4651"
                    strokeWidth="1"
                    fill="none"
                  />
                </svg>
              </div>
              <span className="mdi-tab-label">{item.label}</span>
              <button
                className="mdi-tab-close-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onTabClose?.(item.key);
                }}
              >
                ×
              </button>
            </div>
          );
        })}
      </div>

      {/* 컨트롤 버튼들 */}
      <div className="mdi-tab-controls">
        <button
          className="mdi-control-btn"
          onClick={onPrevClick}
          title="이전 탭"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M8 2L4 6L8 10" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        </button>
        <button
          className="mdi-control-btn"
          onClick={onNextClick}
          title="다음 탭"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M4 2L8 6L4 10" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        </button>
        <button
          className="mdi-control-btn"
          onClick={onListClick}
          title="탭 목록"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <rect
              x="0"
              y="0"
              width="12"
              height="3"
              rx="1"
              fill="#ffffff"
            />
            <rect
              x="0"
              y="4"
              width="12"
              height="3"
              rx="1"
              fill="#ffffff"
            />
            <rect
              x="0"
              y="8"
              width="12"
              height="3"
              rx="1"
              fill="#ffffff"
            />
          </svg>
        </button>
        <button
          className="mdi-control-btn mdi-control-btn--close"
          onClick={onCloseAllClick}
          title="모두 닫기"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 2L10 10M10 2L2 10"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MDITab;

