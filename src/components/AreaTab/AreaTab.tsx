import React from "react";
import "./AreaTab.css";

export interface AreaTabItem {
  /** 탭 키 */
  key: string;
  /** 탭 라벨 */
  label: string;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 닫기 버튼 표시 여부 (Main Tab에서만) */
  closable?: boolean;
}

interface AreaTabProps {
  /** 탭 타입 */
  type?: "main" | "sub";
  /** 탭 항목들 */
  items: AreaTabItem[];
  /** 활성 탭 키 */
  activeKey?: string;
  /** 탭 클릭 핸들러 */
  onChange?: (key: string) => void;
  /** 탭 닫기 핸들러 (Main Tab에서만) */
  onClose?: (key: string) => void;
}

/**
 * Area Tab (화면 영역 제어 탭) 컴포넌트
 * 화면 내 영역을 제어할때 사용하며 콘텐츠 구분 시 사용하는 탭
 * Main Tab / Sub Tab 두 가지 타입으로 사용
 */
export const AreaTab: React.FC<AreaTabProps> = ({
  type = "main",
  items = [],
  activeKey,
  onChange,
  onClose,
}) => {
  return (
    <div className={`area-tab-container area-tab-container--${type}`}>
      {items.map((item) => {
        const isActive = activeKey === item.key;
        const isDisabled = item.disabled;

        return (
          <div
            key={item.key}
            className={`area-tab-item area-tab-item--${type} ${
              isActive ? "area-tab-item--active" : ""
            } ${isDisabled ? "area-tab-item--disabled" : ""}`}
            onClick={() => {
              if (!isDisabled && onChange) {
                onChange(item.key);
              }
            }}
          >
            <span className="area-tab-label">{item.label}</span>
            {type === "main" && isActive && item.closable !== false && (
              <button
                className="area-tab-close"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onClose) {
                    onClose(item.key);
                  }
                }}
              >
                ×
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AreaTab;

