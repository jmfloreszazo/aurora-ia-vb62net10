# Task: Setup React Frontend

**Task ID**: TASK-005  
**Priority**: P1  
**Estimated**: 1 hour  
**Status**: Not Started  
**Phase**: Frontend Setup  
**Depends On**: TASK-003

---

## Objective

Crear la estructura base del proyecto React con Vite y TypeScript.

## Steps

### 1. Crear proyecto con Vite

```bash
cd src/frontend
npm create vite@latest calculator-ui -- --template react-ts
cd calculator-ui
npm install
```

### 2. Instalar dependencias adicionales

```bash
npm install axios
npm install -D @types/node
npm install -D vitest @testing-library/react @testing-library/jest-dom
npm install -D @testing-library/user-event jsdom
```

### 3. Configurar vite.config.ts

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  }
})
```

### 4. Crear estructura de directorios

```
calculator-ui/
├── src/
│   ├── components/
│   │   ├── Calculator.tsx
│   │   ├── Display.tsx
│   │   ├── Keypad.tsx
│   │   ├── Button.tsx
│   │   └── ModeSelector.tsx
│   ├── hooks/
│   │   └── useCalculator.ts
│   ├── services/
│   │   └── calculatorApi.ts
│   ├── types/
│   │   └── calculator.types.ts
│   ├── test/
│   │   └── setup.ts
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### 5. Crear types/calculator.types.ts

```typescript
export type BinaryOperation = 'add' | 'subtract' | 'multiply' | 'divide' | 'mod' | 'power';
export type UnaryOperation = 'sin' | 'cos' | 'tan' | 'ln' | 'exp' | 'sqrt' | 'factorial' | 'reciprocal' | 'percentage';

export interface BinaryCalculationRequest {
  operation: BinaryOperation;
  operand1: number;
  operand2: number;
}

export interface UnaryCalculationRequest {
  operation: UnaryOperation;
  operand: number;
}

export interface CalculationResponse {
  result: number;
  operation: string;
  success: boolean;
  error?: string;
}

export type CalculatorMode = 'standard' | 'scientific';

export interface CalculatorState {
  display: string;
  currentOperation: BinaryOperation | null;
  firstOperand: number | null;
  mode: CalculatorMode;
  hasDecimalPoint: boolean;
  waitingForSecondOperand: boolean;
  error: string | null;
}
```

### 6. Crear services/calculatorApi.ts

```typescript
import axios from 'axios';
import type { 
  BinaryCalculationRequest, 
  UnaryCalculationRequest, 
  CalculationResponse 
} from '../types/calculator.types';

const API_BASE = '/api/calculate';

export const calculatorApi = {
  async calculateBinary(request: BinaryCalculationRequest): Promise<CalculationResponse> {
    const response = await axios.post<CalculationResponse>(API_BASE, request);
    return response.data;
  },

  async calculateUnary(request: UnaryCalculationRequest): Promise<CalculationResponse> {
    const response = await axios.post<CalculationResponse>(`${API_BASE}/unary`, request);
    return response.data;
  }
};
```

## Acceptance Criteria

- [ ] Proyecto React creado con Vite
- [ ] TypeScript configurado
- [ ] Estructura de directorios creada
- [ ] Types definidos
- [ ] API service creado
- [ ] `npm run dev` funciona

## Related

- Plan: Frontend Setup phase
- Spec: FR-101 to FR-111
