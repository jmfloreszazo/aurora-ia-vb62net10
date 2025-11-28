import React from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'number' | 'operator' | 'function' | 'equals' | 'clear';
  disabled?: boolean;
  wide?: boolean;
  ariaLabel?: string;
}

// Accessibility: Map symbols to readable descriptions
const ARIA_LABELS: Record<string, string> = {
  '+': 'Add',
  '-': 'Subtract',
  '×': 'Multiply',
  '÷': 'Divide',
  '=': 'Equals',
  'C': 'Clear',
  '±': 'Toggle sign',
  '.': 'Decimal point',
  '√': 'Square root',
  'xʸ': 'Power',
  'n!': 'Factorial',
  '1/x': 'Reciprocal',
  '%': 'Percentage',
  'sin': 'Sine',
  'cos': 'Cosine',
  'tan': 'Tangent',
  'ln': 'Natural logarithm',
  'exp': 'Exponential',
  'mod': 'Modulo',
  'SCI': 'Switch to scientific mode',
  'BASIC': 'Switch to basic mode',
};

/**
 * Calculator Button Component
 * Styled button for calculator operations with full accessibility support
 */
export const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'number',
  disabled = false,
  wide = false,
  ariaLabel,
}) => {
  const accessibleLabel = ariaLabel || ARIA_LABELS[label] || label;
  
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${wide ? styles.wide : ''}`}
      onClick={onClick}
      disabled={disabled}
      type="button"
      aria-label={accessibleLabel}
      aria-disabled={disabled}
    >
      {label}
    </button>
  );
};

export default Button;
