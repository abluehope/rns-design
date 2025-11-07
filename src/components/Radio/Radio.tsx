import React from "react";
import "./Radio.css";

export type RadioState = "select" | "unselect" | "disabled" | "disabled-select";

interface RadioProps {
  /** 라디오 버튼 상태 */
  state?: RadioState;
  /** 선택 여부 */
  checked?: boolean;
  /** 라벨 텍스트 */
  label?: string;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 변경 핸들러 */
  onChange?: (checked: boolean) => void;
  /** 클릭 핸들러 */
  onClick?: (e: React.MouseEvent) => void;
  /** 이름 (그룹핑에 사용) */
  name?: string;
  /** 값 */
  value?: string;
  /** ID */
  id?: string;
  /** 필수 여부 (노란색 배경) */
  required?: boolean;
  /** 에러 여부 (빨간색 테두리) */
  error?: boolean;
  /** 클래스명 */
  className?: string;
}

/**
 * Radio 컴포넌트
 *
 * 사용자가 여러개의 항목에서 하나의 항목만 선택할 수 있도록 합니다.
 * 같은 name을 가진 라디오 버튼들은 하나의 그룹으로 동작합니다.
 */
export const Radio: React.FC<RadioProps> = ({
  state,
  checked = false,
  label = "옵션",
  disabled = false,
  onChange,
  onClick,
  name,
  value,
  id,
  required = false,
  error = false,
  className = "",
}) => {
  // 실제 상태 결정
  let actualState = state;
  if (!actualState) {
    if (disabled && checked) {
      actualState = "disabled-select";
    } else if (disabled) {
      actualState = "disabled";
    } else if (checked) {
      actualState = "select";
    } else {
      actualState = "unselect";
    }
  }

  const isChecked = actualState === "select" || actualState === "disabled-select";
  const isDisabled = actualState === "disabled" || actualState === "disabled-select";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isDisabled && onChange) {
      onChange(e.target.checked);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick(e);
    }
  };

  const containerClasses = [
    "radio-container",
    `radio-container--${actualState}`,
    required ? "radio-container--required" : "",
    error ? "radio-container--error" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const radioCircleClasses = [
    "radio-circle",
    `radio-circle--${actualState}`,
  ]
    .filter(Boolean)
    .join(" ");

  const labelClasses = [
    "radio-label",
    isDisabled ? "radio-label--disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={containerClasses} onClick={handleClick}>
      <input
        type="radio"
        className="radio-input"
        checked={isChecked}
        disabled={isDisabled}
        onChange={handleChange}
        name={name}
        value={value}
        id={id}
      />
      <div className={radioCircleClasses}>
        {isChecked && <div className="radio-inner-circle" />}
      </div>
      {label && <span className={labelClasses}>{label}</span>}
    </label>
  );
};

export default Radio;

