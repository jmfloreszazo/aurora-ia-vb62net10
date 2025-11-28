/**
 * Calculator Types - Based on backend API models
 */

export interface BinaryCalculationRequest {
  operation: string;
  operand1: number;
  operand2: number;
}

export interface UnaryCalculationRequest {
  operation: string;
  operand: number;
}

export interface CalculationResponse {
  result: number;
  operation: string;
  success: boolean;
  error?: string;
}

export type CalculatorMode = 'basic' | 'scientific';

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  currentOperation: string | null;
  waitingForOperand: boolean;
  mode: CalculatorMode;
  history: string[];
}
