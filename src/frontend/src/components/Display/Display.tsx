import React from 'react';
import styles from './Display.module.css';

interface DisplayProps {
  value: string;
  operation?: string | null;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * Calculator Display Component
 * Shows current value, operation, loading state, and errors
 * Fully accessible with ARIA live regions
 */
export const Display: React.FC<DisplayProps> = ({
  value,
  operation,
  isLoading = false,
  error,
}) => {
  // Format long numbers for display
  const formatDisplay = (val: string): string => {
    const num = parseFloat(val);
    if (isNaN(num)) return val;
    
    // Limit display length
    if (val.length > 15) {
      return num.toExponential(8);
    }
    return val;
  };

  return (
    <div 
      className={styles.displayContainer}
      role="region"
      aria-label="Calculator display"
    >
      {operation && (
        <div className={styles.operation} aria-label={`Current operation: ${operation}`}>
          {operation}
        </div>
      )}
      <div 
        className={`${styles.display} ${isLoading ? styles.loading : ''}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        aria-busy={isLoading}
      >
        {error ? (
          <span className={styles.error} role="alert" aria-live="assertive">
            {error}
          </span>
        ) : (
          <span aria-label={`Display value: ${formatDisplay(value)}`}>
            {formatDisplay(value)}
          </span>
        )}
      </div>
      {isLoading && (
        <div className={styles.loadingIndicator} aria-hidden="true">⏳</div>
      )}
    </div>
  );
};

export default Display;
