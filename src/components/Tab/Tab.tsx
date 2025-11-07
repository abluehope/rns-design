import React from "react";
import "./Tab.css";

export interface TabItem {
  /** 탭 키 */
  key: string;
  /** 탭 라벨 */
  label: string;
}

interface TabProps {
  /** 탭 목록 */
  items: TabItem[];
  /** 현재 선택된 탭 키 */
  activeKey: string;
  /** 탭 변경 핸들러 */
  onChange?: (key: string) => void;
  /** 클래스명 */
  className?: string;
}

/**
 * Tab 컴포넌트
 */
export const Tab: React.FC<TabProps> = ({
  items,
  activeKey,
  onChange,
  className = "",
}) => {
  const handleTabClick = (key: string) => {
    if (onChange) {
      onChange(key);
    }
  };

  return (
    <div className={`tab-container ${className}`}>
      {items.map((item) => {
        const isActive = item.key === activeKey;
        return (
          <div
            key={item.key}
            className={`tab-item ${isActive ? "tab-item--active" : ""}`}
            onClick={() => handleTabClick(item.key)}
          >
            {item.label}
          </div>
        );
      })}
    </div>
  );
};

export default Tab;

