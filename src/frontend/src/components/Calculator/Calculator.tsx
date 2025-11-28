import React, { useCallback, useEffect } from 'react';
import { Display } from '../Display';
import { Keypad } from '../Keypad';
import { History } from '../History';
import { useCalculator } from '../../hooks/useCalculator';
import styles from './Calculator.module.css';

/**
 * Main Calculator Component
 * Scientific Calculator migrated from VB6 using AURORA-IA methodology
 * Fully accessible with keyboard support
 */
export const Calculator: React.FC = () => {
  const {
    display,
    mode,
    history,
    currentOperation,
    isLoading,
    error,
    inputDigit,
    inputDecimal,
    clear,
    toggleSign,
    setOperation,
    calculate,
    unaryOperation,
    toggleMode,
    clearHistory,
  } = useCalculator();

  // Keyboard support for accessibility
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const key = event.key;
    
    // Prevent default for calculator keys
    if (/^[0-9+\-*/=.,]$/.test(key) || key === 'Enter' || key === 'Escape' || key === 'Backspace') {
      event.preventDefault();
    }

    // Number keys
    if (/^[0-9]$/.test(key)) {
      inputDigit(key);
      return;
    }

    // Operations
    switch (key) {
      case '+':
        setOperation('+');
        break;
      case '-':
        setOperation('-');
        break;
      case '*':
        setOperation('×');
        break;
      case '/':
        setOperation('÷');
        break;
      case '.':
      case ',':
        inputDecimal();
        break;
      case '=':
      case 'Enter':
        calculate();
        break;
      case 'Escape':
      case 'c':
      case 'C':
        clear();
        break;
      case 's':
        if (mode === 'scientific') unaryOperation('sin');
        break;
      case 'q':
        if (mode === 'scientific') unaryOperation('√');
        break;
    }
  }, [inputDigit, setOperation, inputDecimal, calculate, clear, unaryOperation, mode]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <main 
      className={styles.calculator}
      role="application"
      aria-label="Scientific Calculator"
    >
      <div className={styles.header}>
        <h1 className={styles.title}>Scientific Calculator</h1>
        <span className={styles.mode} aria-live="polite">
          {mode === 'scientific' ? '🔬 Scientific' : '🧮 Basic'}
        </span>
      </div>

      <Display
        value={display}
        operation={currentOperation}
        isLoading={isLoading}
        error={error}
      />

      <Keypad
        mode={mode}
        isLoading={isLoading}
        onDigit={inputDigit}
        onDecimal={inputDecimal}
        onClear={clear}
        onToggleSign={toggleSign}
        onOperation={setOperation}
        onEquals={calculate}
        onUnaryOperation={unaryOperation}
        onToggleMode={toggleMode}
      />

      <History entries={history} onClear={clearHistory} />

      <footer className={styles.footer}>
        <p>Migrated from VB6 using AURORA-IA methodology</p>
        <p>.NET 10 Backend + React Frontend</p>
        <p className={styles.a11yHint} aria-hidden="true">
          Keyboard: 0-9, +, -, *, /, =, Enter, Esc
        </p>
      </footer>
    </main>
  );
};

export default Calculator;
