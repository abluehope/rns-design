import React from "react";
import "./Checkbox.css";

export type CheckboxState = "select" | "unselect" | "disabled" | "disabled-select";

interface CheckboxProps {
  /** 체크박스 상태 */
  state?: CheckboxState;
  /** 체크 여부 */
  checked?: boolean;
  /** 라벨 텍스트 */
  label?: string;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 변경 핸들러 */
  onChange?: (checked: boolean) => void;
  /** 클릭 핸들러 */
  onClick?: (e: React.MouseEvent) => void;
  /** 이름 */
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
 * Checkbox 컴포넌트
 *
 * 여러 항목 중 다중 선택 시 주로 사용합니다.
 * 사용자가 다중 선택임을 인지할 수 있도록 안내문구를 사용할 것을 권장합니다.
 */
export const Checkbox: React.FC<CheckboxProps> = ({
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
    "checkbox-container",
    `checkbox-container--${actualState}`,
    required ? "checkbox-container--required" : "",
    error ? "checkbox-container--error" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const checkboxBoxClasses = [
    "checkbox-box",
    `checkbox-box--${actualState}`,
  ]
    .filter(Boolean)
    .join(" ");

  const labelClasses = [
    "checkbox-label",
    isDisabled ? "checkbox-label--disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={containerClasses} onClick={handleClick}>
      <input
        type="checkbox"
        className="checkbox-input"
        checked={isChecked}
        disabled={isDisabled}
        onChange={handleChange}
        name={name}
        value={value}
        id={id}
      />
      <div className={checkboxBoxClasses}>
        {isChecked && (
          <svg
            width="10"
            height="8"
            viewBox="0 0 10 8"
            fill="none"
            className="checkbox-checkmark"
          >
            <path
              d="M1 4L3.5 6.5L9 1"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      {label && <span className={labelClasses}>{label}</span>}
    </label>
  );
};

export default Checkbox;

