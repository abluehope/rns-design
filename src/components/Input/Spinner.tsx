import React, { SelectHTMLAttributes } from 'react';
import './Input.css';

export type SpinnerState = 'default' | 'disabled';

interface SpinnerOption {
  value: string;
  label: string;
}

interface SpinnerProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  /** Select 상태 */
  state?: SpinnerState;
  /** Placeholder 텍스트 */
  placeholder?: string;
  /** 선택된 값 */
  value?: string;
  /** 값 변경 핸들러 */
  onChange?: (value: string) => void;
  /** 옵션 목록 */
  options?: SpinnerOption[];
  /** 너비 */
  width?: string | number;
}

/**
 * Spinner (Select) 컴포넌트
 * 
 * 드롭다운 형태로 옵션을 선택할 수 있는 입력 컴포넌트입니다.
 */
export const Spinner: React.FC<SpinnerProps> = ({
  state = 'default',
  placeholder = '선택하세요',
  value = '',
  onChange,
  options = [],
  width = 138,
  disabled,
  className = '',
  ...props
}) => {
  const actualState = disabled ? 'disabled' : state;

  const containerClasses = [
    'input-container',
    'spinner-container',
    `input-container--${actualState}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <div className="input-wrapper" style={{ width }}>
      <div className={containerClasses}>
        <select
          className="input-field spinner-field"
          value={value}
          onChange={handleChange}
          disabled={disabled}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="spinner-arrow" />
      </div>
    </div>
  );
};

export default Spinner;

