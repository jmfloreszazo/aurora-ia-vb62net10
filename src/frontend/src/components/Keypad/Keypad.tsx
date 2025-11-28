import React from 'react';
import { Button } from '../Button';
import type { CalculatorMode } from '../../types/calculator.types';
import styles from './Keypad.module.css';

interface KeypadProps {
  mode: CalculatorMode;
  isLoading: boolean;
  onDigit: (digit: string) => void;
  onDecimal: () => void;
  onClear: () => void;
  onToggleSign: () => void;
  onOperation: (op: string) => void;
  onEquals: () => void;
  onUnaryOperation: (op: string) => void;
  onToggleMode: () => void;
}

/**
 * Calculator Keypad Component
 * Renders all calculator buttons based on current mode
 */
export const Keypad: React.FC<KeypadProps> = ({
  mode,
  isLoading,
  onDigit,
  onDecimal,
  onClear,
  onToggleSign,
  onOperation,
  onEquals,
  onUnaryOperation,
  onToggleMode,
}) => {
  return (
    <div className={styles.keypad}>
      {/* Mode toggle and clear row */}
      <div className={styles.row}>
        <Button
          label={mode === 'basic' ? 'SCI' : 'BASIC'}
          onClick={onToggleMode}
          variant="function"
        />
        <Button label="C" onClick={onClear} variant="clear" />
        <Button label="±" onClick={onToggleSign} variant="operator" disabled={isLoading} />
        <Button label="÷" onClick={() => onOperation('÷')} variant="operator" disabled={isLoading} />
      </div>

      {/* Scientific functions row (when in scientific mode) */}
      {mode === 'scientific' && (
        <>
          <div className={styles.row}>
            <Button label="sin" onClick={() => onUnaryOperation('sin')} variant="function" disabled={isLoading} />
            <Button label="cos" onClick={() => onUnaryOperation('cos')} variant="function" disabled={isLoading} />
            <Button label="tan" onClick={() => onUnaryOperation('tan')} variant="function" disabled={isLoading} />
            <Button label="xʸ" onClick={() => onOperation('xʸ')} variant="function" disabled={isLoading} />
          </div>
          <div className={styles.row}>
            <Button label="ln" onClick={() => onUnaryOperation('ln')} variant="function" disabled={isLoading} />
            <Button label="exp" onClick={() => onUnaryOperation('exp')} variant="function" disabled={isLoading} />
            <Button label="√" onClick={() => onUnaryOperation('√')} variant="function" disabled={isLoading} />
            <Button label="n!" onClick={() => onUnaryOperation('n!')} variant="function" disabled={isLoading} />
          </div>
          <div className={styles.row}>
            <Button label="1/x" onClick={() => onUnaryOperation('1/x')} variant="function" disabled={isLoading} />
            <Button label="%" onClick={() => onUnaryOperation('%conv')} variant="function" disabled={isLoading} />
            <Button label="mod" onClick={() => onOperation('%')} variant="function" disabled={isLoading} />
            <Button label="×" onClick={() => onOperation('×')} variant="operator" disabled={isLoading} />
          </div>
        </>
      )}

      {/* Basic mode: multiplication in first number row */}
      {mode === 'basic' && (
        <div className={styles.row}>
          <Button label="7" onClick={() => onDigit('7')} variant="number" disabled={isLoading} />
          <Button label="8" onClick={() => onDigit('8')} variant="number" disabled={isLoading} />
          <Button label="9" onClick={() => onDigit('9')} variant="number" disabled={isLoading} />
          <Button label="×" onClick={() => onOperation('×')} variant="operator" disabled={isLoading} />
        </div>
      )}

      {/* Number rows */}
      {mode === 'scientific' && (
        <div className={styles.row}>
          <Button label="7" onClick={() => onDigit('7')} variant="number" disabled={isLoading} />
          <Button label="8" onClick={() => onDigit('8')} variant="number" disabled={isLoading} />
          <Button label="9" onClick={() => onDigit('9')} variant="number" disabled={isLoading} />
          <Button label="-" onClick={() => onOperation('-')} variant="operator" disabled={isLoading} />
        </div>
      )}

      <div className={styles.row}>
        <Button label="4" onClick={() => onDigit('4')} variant="number" disabled={isLoading} />
        <Button label="5" onClick={() => onDigit('5')} variant="number" disabled={isLoading} />
        <Button label="6" onClick={() => onDigit('6')} variant="number" disabled={isLoading} />
        <Button label="-" onClick={() => onOperation('-')} variant="operator" disabled={isLoading} />
      </div>

      <div className={styles.row}>
        <Button label="1" onClick={() => onDigit('1')} variant="number" disabled={isLoading} />
        <Button label="2" onClick={() => onDigit('2')} variant="number" disabled={isLoading} />
        <Button label="3" onClick={() => onDigit('3')} variant="number" disabled={isLoading} />
        <Button label="+" onClick={() => onOperation('+')} variant="operator" disabled={isLoading} />
      </div>

      <div className={styles.row}>
        <Button label="0" onClick={() => onDigit('0')} variant="number" disabled={isLoading} wide />
        <Button label="." onClick={onDecimal} variant="number" disabled={isLoading} />
        <Button label="=" onClick={onEquals} variant="equals" disabled={isLoading} />
      </div>
    </div>
  );
};

export default Keypad;
