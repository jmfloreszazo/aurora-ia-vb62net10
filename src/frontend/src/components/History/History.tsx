import React from 'react';
import styles from './History.module.css';

interface HistoryProps {
  entries: string[];
  onClear: () => void;
}

/**
 * Calculator History Component
 * Shows recent calculations
 */
export const History: React.FC<HistoryProps> = ({ entries, onClear }) => {
  if (entries.length === 0) {
    return null;
  }

  return (
    <div className={styles.history}>
      <div className={styles.header}>
        <span>History</span>
        <button className={styles.clearButton} onClick={onClear}>
          Clear
        </button>
      </div>
      <ul className={styles.list}>
        {entries.map((entry, index) => (
          <li key={index} className={styles.entry}>
            {entry}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default History;
