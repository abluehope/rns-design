import React, { InputHTMLAttributes, useState } from 'react';
import { SearchIcon } from '../Icons';
import './Input.css';

export type SearchState = 'default' | 'focus-in' | 'focus-out' | 'read-only' | 'disabled' | 'error' | 'success' | 'necessary';

interface SearchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Input 상태 */
  state?: SearchState;
  /** Placeholder 텍스트 */
  placeholder?: string;
  /** Input 값 */
  value?: string;
  /** 값 변경 핸들러 */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 검색 버튼 클릭 핸들러 */
  onSearch?: (value: string) => void;
  /** Clear 버튼 표시 여부 */
  showClearButton?: boolean;
  /** Clear 버튼 클릭 핸들러 */
  onClear?: () => void;
  /** 너비 */
  width?: string | number;
}

/**
 * Search 컴포넌트
 * 
 * 검색 기능이 포함된 입력 컴포넌트입니다.
 * 검색 아이콘 버튼을 통해 검색을 실행할 수 있습니다.
 */
export const Search: React.FC<SearchProps> = ({
  state = 'default',
  placeholder = '검색하세요',
  value = '',
  onChange,
  onSearch,
  showClearButton = false,
  onClear,
  width = 245,
  disabled,
  readOnly,
  className = '',
  ...props
}) => {
  const [internalValue, setInternalValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);

  const actualState = disabled 
    ? 'disabled' 
    : readOnly 
    ? 'read-only' 
    : isFocused && internalValue
    ? 'focus-in'
    : state;

  const containerClasses = [
    'input-container',
    'search-container',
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

  const handleSearch = () => {
    if (onSearch && !disabled && !readOnly) {
      onSearch(internalValue);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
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
  };

  const displayClearButton = showClearButton && isFocused && internalValue && !disabled && !readOnly;

  return (
    <div className="input-wrapper" style={{ width }}>
      <div className={containerClasses}>
        <input
          type="text"
          className="input-field"
          value={internalValue}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          style={{ paddingRight: 32 }}
          {...props}
        />
        
        <button
          type="button"
          className="search-button"
          onClick={handleSearch}
          disabled={disabled || readOnly}
          tabIndex={-1}
        >
          <SearchIcon size={17} color="#ffffff" />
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
    </div>
  );
};

export default Search;

