import React from "react";
import "./KPICard.css";

interface KPICardProps {
  /** 카드 제목 */
  title: string;
  /** KPI 값 */
  value?: string | number;
  /** 추가 클래스명 */
  className?: string;
}

/**
 * KPI 카드 컴포넌트
 */
export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  className = "",
}) => {
  return (
    <div className={`kpi-card ${className}`}>
      <div className="kpi-card-title">{title}</div>
      <div className="kpi-card-content">
        {value !== undefined ? (
          <div className="kpi-card-value">{value}</div>
        ) : (
          <div className="kpi-card-placeholder">KPI</div>
        )}
      </div>
    </div>
  );
};

export default KPICard;

