import React, { useState, useRef, useEffect } from "react";
import "./Dropdown.css";

export type DropdownCase = "select" | "text";
export type DropdownState =
  | "default"
  | "focus-in"
  | "focus-out"
  | "read-only"
  | "disabled"
  | "error"
  | "success"
  | "necessary";

export interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  /** Dropdown 타입 (선택형/입력형) */
  case?: DropdownCase;
  /** Dropdown 상태 */
  state?: DropdownState;
  /** Placeholder 텍스트 */
  placeholder?: string;
  /** 선택된 값 */
  value?: string | string[];
  /** 옵션 목록 */
  options?: DropdownOption[];
  /** 값 변경 핸들러 */
  onChange?: (value: string | string[]) => void;
  /** 다중 선택 여부 */
  multiple?: boolean;
  /** 검색 가능 여부 (text case에서만) */
  searchable?: boolean;
  /** Clear 버튼 표시 여부 */
  showClearButton?: boolean;
  /** Clear 버튼 클릭 핸들러 */
  onClear?: () => void;
  /** Disabled 상태 */
  disabled?: boolean;
  /** Read only 상태 */
  readOnly?: boolean;
  /** 너비 */
  width?: string | number;
  /** 최대 높이 (드롭다운 목록) */
  maxHeight?: number;
}

/**
 * Dropdown 컴포넌트
 *
 * 선택 가능한 옵션개수가 다수일 경우, 드롭다운 메뉴를 사용해 노출합니다.
 * 선택 정보에 따라 기본형(선택)과 텍스트를 직접 입력하여 선택할 수 있는 입력형 케이스를 제공합니다.
 */
export const Dropdown: React.FC<DropdownProps> = ({
  case: dropdownCase = "select",
  state = "default",
  placeholder = "선택하세요",
  value,
  options = [],
  onChange,
  multiple = false,
  searchable = false,
  showClearButton = false,
  onClear,
  disabled = false,
  readOnly = false,
  width = 245,
  maxHeight = 200,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 실제 상태 결정
  const actualState =
    disabled ? "disabled" : readOnly ? "read-only" : isFocused ? "focus-in" : state;

  const isTextCase = dropdownCase === "text";
  const isMultiple = multiple;

  // 선택된 값 배열로 변환
  const selectedValues = Array.isArray(value) ? value : value ? [value] : [];

  // 필터링된 옵션
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 선택된 옵션의 라벨 가져오기
  const getSelectedLabels = () => {
    if (selectedValues.length === 0) return "";
    if (isMultiple) {
      return selectedValues
        .map((val) => options.find((opt) => opt.value === val)?.label)
        .filter(Boolean)
        .join(", ");
    }
    return options.find((opt) => opt.value === selectedValues[0])?.label || "";
  };

  // 클릭 외부 감지
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => {
    if (disabled || readOnly) return;
    setIsOpen(!isOpen);
    setIsFocused(true);
  };

  const handleOptionClick = (optionValue: string) => {
    if (disabled || readOnly) return;

    if (isMultiple) {
      const newValues = selectedValues.includes(optionValue)
        ? selectedValues.filter((v) => v !== optionValue)
        : [...selectedValues, optionValue];
      onChange?.(newValues);
    } else {
      onChange?.(optionValue);
      setIsOpen(false);
      setIsFocused(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isTextCase || disabled || readOnly) return;
    setSearchTerm(e.target.value);
    if (searchable) {
      setIsOpen(true);
    }
  };

  const handleInputFocus = () => {
    if (disabled || readOnly) return;
    setIsFocused(true);
    if (isTextCase && searchable) {
      setIsOpen(true);
    }
  };

  const handleClear = () => {
    if (disabled || readOnly) return;
    setSearchTerm("");
    onChange?.(isMultiple ? [] : "");
    onClear?.();
    inputRef.current?.focus();
  };

  const containerClasses = [
    "dropdown-container",
    `dropdown-container--${actualState}`,
    isOpen ? "dropdown-container--open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const displayValue = isTextCase && searchable ? searchTerm : getSelectedLabels();

  return (
    <div
      className="dropdown-wrapper"
      style={{ width }}
      ref={containerRef}
    >
      <div className={containerClasses} onClick={handleToggle}>
        {isTextCase ? (
          <input
            ref={inputRef}
            type="text"
            className="dropdown-input"
            value={displayValue}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly || (!searchable && !isOpen)}
          />
        ) : (
          <div className="dropdown-display">
            {displayValue || (
              <span className="dropdown-placeholder">{placeholder}</span>
            )}
          </div>
        )}

        <div className="dropdown-arrow" />

        {showClearButton && (isFocused || isOpen) && displayValue && !disabled && !readOnly && (
          <button
            type="button"
            className="dropdown-clear-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleClear();
            }}
            tabIndex={-1}
          >
            <span className="clear-icon" />
          </button>
        )}
      </div>

      {isOpen && !disabled && !readOnly && (
        <div className="dropdown-popup" style={{ maxHeight }}>
          <div className="dropdown-options">
            {filteredOptions.map((option) => {
              const isSelected = selectedValues.includes(option.value);

              return (
                <div
                  key={option.value}
                  className={`dropdown-option ${
                    isSelected ? "dropdown-option--selected" : ""
                  }`}
                  onClick={() => handleOptionClick(option.value)}
                >
                  {isMultiple && (
                    <div className="dropdown-checkbox">
                      <div
                        className={`checkbox-box ${
                          isSelected ? "checkbox-box--checked" : ""
                        }`}
                      >
                        {isSelected && (
                          <svg
                            width="10"
                            height="8"
                            viewBox="0 0 10 8"
                            fill="none"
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
                    </div>
                  )}
                  <span className="dropdown-option-label">{option.label}</span>
                </div>
              );
            })}
          </div>
          {filteredOptions.length > 6 && (
            <div className="dropdown-scrollbar" />
          )}
        </div>
      )}
    </div>
  );
};

export default Dropdown;

