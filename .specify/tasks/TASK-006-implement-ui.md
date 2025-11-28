# Task: Implement Calculator UI Components

**Task ID**: TASK-006  
**Priority**: P1  
**Estimated**: 3 hours  
**Status**: Not Started  
**Phase**: Frontend UI  
**Depends On**: TASK-005

---

## Objective

Implementar todos los componentes React de la calculadora.

## Components to Create

### 1. hooks/useCalculator.ts

```typescript
import { useState, useCallback } from 'react';
import { calculatorApi } from '../services/calculatorApi';
import type { CalculatorState, BinaryOperation, UnaryOperation } from '../types/calculator.types';

const initialState: CalculatorState = {
  display: '0',
  currentOperation: null,
  firstOperand: null,
  mode: 'standard',
  hasDecimalPoint: false,
  waitingForSecondOperand: false,
  error: null,
};

export function useCalculator() {
  const [state, setState] = useState<CalculatorState>(initialState);

  const inputDigit = useCallback((digit: string) => {
    setState(prev => {
      if (prev.waitingForSecondOperand) {
        return {
          ...prev,
          display: digit,
          waitingForSecondOperand: false,
          hasDecimalPoint: false,
        };
      }
      
      const newDisplay = prev.display === '0' ? digit : prev.display + digit;
      return { ...prev, display: newDisplay };
    });
  }, []);

  const inputDecimal = useCallback(() => {
    setState(prev => {
      if (prev.hasDecimalPoint) return prev;
      return {
        ...prev,
        display: prev.display + '.',
        hasDecimalPoint: true,
      };
    });
  }, []);

  const clear = useCallback(() => {
    setState(initialState);
  }, []);

  const backspace = useCallback(() => {
    setState(prev => {
      const newDisplay = prev.display.slice(0, -1) || '0';
      return {
        ...prev,
        display: newDisplay,
        hasDecimalPoint: newDisplay.includes('.'),
      };
    });
  }, []);

  const setOperation = useCallback((operation: BinaryOperation) => {
    setState(prev => ({
      ...prev,
      firstOperand: parseFloat(prev.display),
      currentOperation: operation,
      waitingForSecondOperand: true,
    }));
  }, []);

  const calculate = useCallback(async () => {
    const { firstOperand, currentOperation, display } = state;
    if (firstOperand === null || !currentOperation) return;

    try {
      const response = await calculatorApi.calculateBinary({
        operation: currentOperation,
        operand1: firstOperand,
        operand2: parseFloat(display),
      });

      if (response.success) {
        setState(prev => ({
          ...prev,
          display: String(response.result),
          firstOperand: null,
          currentOperation: null,
          hasDecimalPoint: String(response.result).includes('.'),
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          display: 'Error',
          error: response.error || 'Unknown error',
        }));
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        display: 'Error',
        error: 'API Error',
      }));
    }
  }, [state]);

  const executeUnary = useCallback(async (operation: UnaryOperation) => {
    try {
      const response = await calculatorApi.calculateUnary({
        operation,
        operand: parseFloat(state.display),
      });

      if (response.success) {
        setState(prev => ({
          ...prev,
          display: String(response.result),
          hasDecimalPoint: String(response.result).includes('.'),
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          display: 'Error',
          error: response.error || 'Unknown error',
        }));
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        display: 'Error',
        error: 'API Error',
      }));
    }
  }, [state.display]);

  const setMode = useCallback((mode: 'standard' | 'scientific') => {
    setState(prev => ({ ...prev, mode }));
  }, []);

  return {
    state,
    inputDigit,
    inputDecimal,
    clear,
    backspace,
    setOperation,
    calculate,
    executeUnary,
    setMode,
  };
}
```

### 2. components/Display.tsx

```typescript
interface DisplayProps {
  value: string;
  operation?: string | null;
}

export function Display({ value, operation }: DisplayProps) {
  return (
    <div className="display" role="status" aria-live="polite">
      {operation && <div className="operation-indicator">{operation}</div>}
      <div className="display-value">{value}</div>
    </div>
  );
}
```

### 3. components/Button.tsx

```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'number' | 'operator' | 'function' | 'clear';
  ariaLabel?: string;
}

export function Button({ label, onClick, variant = 'number', ariaLabel }: ButtonProps) {
  return (
    <button
      className={`calc-button calc-button--${variant}`}
      onClick={onClick}
      aria-label={ariaLabel || label}
    >
      {label}
    </button>
  );
}
```

### 4. components/Keypad.tsx

Implementar el teclado con todos los botones organizados.

### 5. components/ModeSelector.tsx

```typescript
interface ModeSelectorProps {
  mode: 'standard' | 'scientific';
  onModeChange: (mode: 'standard' | 'scientific') => void;
}

export function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
  return (
    <div className="mode-selector">
      <button
        className={mode === 'standard' ? 'active' : ''}
        onClick={() => onModeChange('standard')}
      >
        Standard
      </button>
      <button
        className={mode === 'scientific' ? 'active' : ''}
        onClick={() => onModeChange('scientific')}
      >
        Scientific
      </button>
    </div>
  );
}
```

### 6. components/Calculator.tsx

Componente principal que ensambla todo.

## Acceptance Criteria

- [ ] Hook useCalculator implementado
- [ ] Todos los componentes creados
- [ ] Display muestra valores correctamente
- [ ] Botones numéricos funcionan
- [ ] Operaciones básicas funcionan
- [ ] Modo científico muestra/oculta botones
- [ ] Clear y backspace funcionan

## Related

- Feature: UserInterface.feature
- Spec: FR-101 to FR-111
