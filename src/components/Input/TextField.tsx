import React, { InputHTMLAttributes, useState, useRef, useEffect } from 'react';
import './Input.css';

export type InputState = 'default' | 'focus-in' | 'focus-out' | 'read-only' | 'disabled' | 'error' | 'success' | 'necessary';

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Input 상태 */
  state?: InputState;
  /** Placeholder 텍스트 */
  placeholder?: string;
  /** Input 값 */
  value?: string;
  /** 값 변경 핸들러 */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Clear 버튼 표시 여부 */
  showClearButton?: boolean;
  /** Clear 버튼 클릭 핸들러 */
  onClear?: () => void;
  /** 에러 메시지 */
  errorMessage?: string;
  /** 성공 메시지 */
  successMessage?: string;
  /** 너비 */
  width?: string | number;
}

/**
 * TextField 컴포넌트
 * 
 * 사용자 정보를 입력하는데 사용하는 입력 컴포넌트로 
 * 정확하게 정보를 입력할 수 있도록 안내문구(Placeholder)를 제공합니다.
 */
export const TextField: React.FC<TextFieldProps> = ({
  state = 'default',
  placeholder = '입력하세요',
  value = '',
  onChange,
  showClearButton = false,
  onClear,
  errorMessage,
  successMessage,
  width = 245,
  disabled,
  readOnly,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  // 실제 상태 결정
  const actualState = disabled 
    ? 'disabled' 
    : readOnly 
    ? 'read-only' 
    : state === 'necessary' 
    ? 'necessary'
    : state === 'error'
    ? 'error'
    : state === 'success'
    ? 'success'
    : isFocused && internalValue
    ? 'focus-in'
    : !isFocused && internalValue
    ? 'focus-out'
    : 'default';

  const containerClasses = [
    'input-container',
    `input-container--${actualState}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalValue(e.target.value);
    if (onChange) {
      onChange(e);
    }
  };

  const handleClear = () => {
    setInternalValue('');
    if (onClear) {
      onClear();
    }
    if (onChange) {
      const syntheticEvent = {
        target: { value: '' },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange(syntheticEvent);
    }
    inputRef.current?.focus();
  };

  const showCursor = isFocused && actualState === 'focus-in';
  const displayClearButton = showClearButton && isFocused && internalValue && !disabled && !readOnly;

  return (
    <div className="input-wrapper" style={{ width }}>
      <div className={containerClasses}>
        <input
          ref={inputRef}
          type="text"
          className="input-field"
          value={internalValue}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          {...props}
        />
        {showCursor && <span className="input-cursor" />}
        
        {displayClearButton && (
          <button
            type="button"
            className="input-clear-btn"
            onClick={handleClear}
            tabIndex={-1}
          >
            <span className="clear-icon" />
          </button>
        )}

        {actualState === 'error' && (
          <div className="input-status-icon input-status-icon--error">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <circle cx="7.5" cy="7.5" r="7" stroke="#ff5a5a" strokeWidth="1"/>
              <line x1="7.5" y1="4" x2="7.5" y2="8" stroke="#ff5a5a" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="7.5" cy="10.5" r="0.75" fill="#ff5a5a"/>
            </svg>
          </div>
        )}

        {actualState === 'success' && (
          <div className="input-status-icon input-status-icon--success">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <circle cx="7.5" cy="7.5" r="7" stroke="#639dfa" strokeWidth="1"/>
              <path d="M4 7.5L6.5 10L11 5.5" stroke="#639dfa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
      </div>

      {errorMessage && actualState === 'error' && (
        <div className="input-message input-message--error">{errorMessage}</div>
      )}
      {successMessage && actualState === 'success' && (
        <div className="input-message input-message--success">{successMessage}</div>
      )}
    </div>
  );
};

export default TextField;

