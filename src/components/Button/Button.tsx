import React, { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonType =
  | "Primary"
  | "Secondary"
  | "Tertiary"
  | "Sub"
  | "Inner_text"
  | "Inner_icon";
export type ButtonSize = "h29" | "h27" | "h23" | "h20";
export type ButtonPattern = "text" | "mixed" | "icon";
export type ButtonState = "Default" | "Hover" | "Pressed" | "Disabled";

interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  /** 버튼 타입 */
  buttonType?: ButtonType;
  /** 버튼 크기 */
  size?: ButtonSize;
  /** 버튼 패턴 */
  pattern?: ButtonPattern;
  /** 아이콘 클래스 */
  iconClass?: string;
  /** 버튼 텍스트 또는 컨텐츠 */
  children?: ReactNode;
  /** 아이콘 (mixed 패턴 사용 시) */
  icon?: ReactNode;
  /** 아이콘 위치 (mixed 패턴 사용 시) */
  iconPosition?: "left" | "right";
  /** disabled 상태 */
  disabled?: boolean;
  /** onClick 핸들러 */
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

/**
 * Button 컴포넌트
 *
 * - 버튼의 의미와 우선 순위 및 상황, 사용처에 따라 제공합니다.
 * - 버튼의 크기는 배치상황과 환경에 따라 유연하게 사용 가능합니다.
 */
export const Button: React.FC<ButtonProps> = ({
  buttonType = "Primary",
  size = "h29",
  pattern = "text",
  iconClass,
  children,
  icon,
  iconPosition = "left",
  disabled = false,
  onClick,
  className = "",
  ...props
}) => {
  const buttonClasses = [
    "button",
    `button--${buttonType.toLowerCase()}`,
    `button--${size}`,
    `button--${pattern}`,
    disabled ? "button--disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || !onClick) return;
    onClick(e);
  };

  const renderContent = () => {
    if (pattern === "icon") {
      return (
        <span
          className={`button__icon ${iconClass ? `icon-${iconClass}` : ""}`}
        >
          {icon || children}
        </span>
      );
    }

    if (pattern === "mixed" && icon) {
      return (
        <>
          {iconPosition === "left" && (
            <span
              className={`button__icon ${iconClass ? `icon-${iconClass}` : ""}`}
            >
              {icon}
            </span>
          )}
          <span className="button__text">{children}</span>
          {iconPosition === "right" && (
            <span
              className={`button__icon ${iconClass ? `icon-${iconClass}` : ""}`}
            >
              {icon}
            </span>
          )}
        </>
      );
    }

    return <span className="button__text">{children}</span>;
  };

  return (
    <button
      className={buttonClasses}
      disabled={disabled}
      onClick={handleClick}
      {...props}
    >
      {renderContent()}
    </button>
  );
};

export default Button;
