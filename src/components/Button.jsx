import React from "react";
import "./Button.css";

/**
 * Reusable Button Component
 * variants: primary | light | outline
 * sizes: sm | md | lg
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
}) {
  const classNames = `btn btn-${variant} btn-${size}`;

  // Render link if href exists
  if (href) {
    return (
      <a href={href} className={classNames}>
        {children}
      </a>
    );
  }

  return (
    <button className={classNames} onClick={onClick}>
      {children}
    </button>
  );
}
