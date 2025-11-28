import { useState, useCallback } from 'react';
import { calculatorApi } from '../services/calculatorApi';
import type { CalculatorState } from '../types/calculator.types';

const INITIAL_STATE: CalculatorState = {
  display: '0',
  previousValue: null,
  currentOperation: null,
  waitingForOperand: false,
  mode: 'basic',
  history: [],
};

// Map display symbols to API operation names
const OPERATION_MAP: Record<string, string> = {
  '+': 'add',
  '-': 'subtract',
  '×': 'multiply',
  '÷': 'divide',
  '%': 'mod',
  'xʸ': 'power',
  'sin': 'sin',
  'cos': 'cos',
  'tan': 'tan',
  'ln': 'ln',
  'exp': 'exp',
  '√': 'sqrt',
  'n!': 'factorial',
  '1/x': 'reciprocal',
  '%conv': 'percentage',
};

/**
 * Custom hook for calculator logic
 * Handles all calculator operations via the backend API
 */
export function useCalculator() {
  const [state, setState] = useState<CalculatorState>(INITIAL_STATE);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  // Input a digit
  const inputDigit = useCallback((digit: string) => {
    clearError();
    setState(prev => {
      if (prev.waitingForOperand) {
        return {
          ...prev,
          display: digit,
          waitingForOperand: false,
        };
      }
      return {
        ...prev,
        display: prev.display === '0' ? digit : prev.display + digit,
      };
    });
  }, [clearError]);

  // Input decimal point
  const inputDecimal = useCallback(() => {
    clearError();
    setState(prev => {
      if (prev.waitingForOperand) {
        return {
          ...prev,
          display: '0.',
          waitingForOperand: false,
        };
      }
      if (!prev.display.includes('.')) {
        return {
          ...prev,
          display: prev.display + '.',
        };
      }
      return prev;
    });
  }, [clearError]);

  // Clear all
  const clear = useCallback(() => {
    clearError();
    setState(prev => ({
      ...INITIAL_STATE,
      mode: prev.mode,
      history: prev.history,
    }));
  }, [clearError]);

  // Toggle sign
  const toggleSign = useCallback(() => {
    clearError();
    setState(prev => ({
      ...prev,
      display: prev.display.startsWith('-')
        ? prev.display.slice(1)
        : '-' + prev.display,
    }));
  }, [clearError]);

  // Set binary operation
  const setOperation = useCallback((operation: string) => {
    clearError();
    setState(prev => ({
      ...prev,
      previousValue: parseFloat(prev.display),
      currentOperation: operation,
      waitingForOperand: true,
    }));
  }, [clearError]);

  // Execute binary calculation
  const calculate = useCallback(async () => {
    if (state.previousValue === null || state.currentOperation === null) {
      return;
    }

    setIsLoading(true);
    clearError();

    try {
      const operand1 = state.previousValue;
      const operand2 = parseFloat(state.display);
      const apiOperation = OPERATION_MAP[state.currentOperation];

      const response = await calculatorApi.binaryCalculation(
        apiOperation,
        operand1,
        operand2
      );

      const historyEntry = `${operand1} ${state.currentOperation} ${operand2} = ${response.result}`;

      setState(prev => ({
        ...prev,
        display: String(response.result),
        previousValue: null,
        currentOperation: null,
        waitingForOperand: true,
        history: [historyEntry, ...prev.history.slice(0, 9)],
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Calculation failed');
    } finally {
      setIsLoading(false);
    }
  }, [state.previousValue, state.currentOperation, state.display, clearError]);

  // Execute unary calculation
  const unaryOperation = useCallback(async (operation: string) => {
    setIsLoading(true);
    clearError();

    try {
      const operand = parseFloat(state.display);
      const apiOperation = OPERATION_MAP[operation];

      const response = await calculatorApi.unaryCalculation(apiOperation, operand);

      const historyEntry = `${operation}(${operand}) = ${response.result}`;

      setState(prev => ({
        ...prev,
        display: String(response.result),
        waitingForOperand: true,
        history: [historyEntry, ...prev.history.slice(0, 9)],
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Calculation failed');
    } finally {
      setIsLoading(false);
    }
  }, [state.display, clearError]);

  // Toggle calculator mode
  const toggleMode = useCallback(() => {
    setState(prev => ({
      ...prev,
      mode: prev.mode === 'basic' ? 'scientific' : 'basic',
    }));
  }, []);

  // Clear history
  const clearHistory = useCallback(() => {
    setState(prev => ({
      ...prev,
      history: [],
    }));
  }, []);

  return {
    display: state.display,
    mode: state.mode,
    history: state.history,
    currentOperation: state.currentOperation,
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
    clearError,
  };
}

export default useCalculator;
