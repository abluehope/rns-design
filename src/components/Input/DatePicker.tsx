import React, { InputHTMLAttributes } from 'react';
import { CalendarIcon } from '../Icons';
import './Input.css';

export type DatePickerState = 'default' | 'focus-in' | 'focus-out' | 'read-only' | 'disabled' | 'error' | 'success' | 'necessary';
export type DatePickerSplit = 'default' | '2split';

interface DatePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
  /** DatePicker 타입 (단일/범위) */
  split?: DatePickerSplit;
  /** Input 상태 */
  state?: DatePickerState;
  /** Placeholder 텍스트 */
  placeholder?: string;
  /** 시작 날짜 값 */
  value?: string;
  /** 종료 날짜 값 (2split 모드) */
  endValue?: string;
  /** 값 변경 핸들러 */
  onChange?: (value: string) => void;
  /** 종료 날짜 변경 핸들러 (2split 모드) */
  onEndChange?: (value: string) => void;
  /** 달력 버튼 클릭 핸들러 */
  onCalendarClick?: () => void;
  /** 종료 달력 버튼 클릭 핸들러 (2split 모드) */
  onEndCalendarClick?: () => void;
  /** Clear 버튼 표시 여부 */
  showClearButton?: boolean;
  /** Clear 버튼 클릭 핸들러 */
  onClear?: () => void;
}

/**
 * DatePicker 컴포넌트
 * 
 * 날짜를 입력하거나 선택할 수 있는 입력 컴포넌트입니다.
 * 단일 날짜 또는 날짜 범위 선택을 지원합니다.
 */
export const DatePicker: React.FC<DatePickerProps> = ({
  split = 'default',
  state = 'default',
  placeholder = 'YYYY-MM-DD',
  value = '',
  endValue = '',
  onChange,
  onEndChange,
  onCalendarClick,
  onEndCalendarClick,
  showClearButton = false,
  onClear,
  disabled,
  readOnly,
  className = '',
  ...props
}) => {
  const actualState = disabled 
    ? 'disabled' 
    : readOnly 
    ? 'read-only' 
    : state;

  const containerClasses = [
    'input-container',
    `input-container--${actualState}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  const handleEndChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onEndChange) {
      onEndChange(e.target.value);
    }
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    }
    if (onChange) {
      onChange('');
    }
    if (onEndChange) {
      onEndChange('');
    }
  };

  const displayClearButton = showClearButton && (value || endValue) && !disabled && !readOnly;

  if (split === '2split') {
    return (
      <div className="datepicker-container">
        <div className="datepicker-input-wrapper" style={{ width: 120 }}>
          <div className={containerClasses}>
            <input
              type="text"
              className="input-field"
              value={value}
              onChange={handleChange}
              placeholder={placeholder}
              disabled={disabled}
              readOnly={readOnly}
              {...props}
            />
          </div>
          <button
            type="button"
            className="datepicker-button"
            onClick={onCalendarClick}
            disabled={disabled || readOnly}
            tabIndex={-1}
          >
            <CalendarIcon size={17} color="#ffffff" />
          </button>
        </div>

        <span className="datepicker-separator">~</span>

        <div className="datepicker-input-wrapper" style={{ width: 120 }}>
          <div className={containerClasses}>
            <input
              type="text"
              className="input-field"
              value={endValue}
              onChange={handleEndChange}
              placeholder={placeholder}
              disabled={disabled}
              readOnly={readOnly}
              {...props}
            />
          </div>
          <button
            type="button"
            className="datepicker-button"
            onClick={onEndCalendarClick}
            disabled={disabled || readOnly}
            tabIndex={-1}
          >
            <CalendarIcon size={17} color="#ffffff" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="datepicker-input-wrapper" style={{ width: 120 }}>
      <div className={containerClasses}>
        <input
          type="text"
          className="input-field"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          {...props}
        />
      </div>
      <button
        type="button"
        className="datepicker-button"
        onClick={onCalendarClick}
        disabled={disabled || readOnly}
        tabIndex={-1}
      >
        <CalendarIcon size={17} color="#ffffff" />
      </button>
      {displayClearButton && (
        <button
          type="button"
          className="input-clear-btn"
          onClick={handleClear}
          tabIndex={-1}
          style={{ right: 28 }}
        >
          <span className="clear-icon" />
        </button>
      )}
    </div>
  );
};

export default DatePicker;

