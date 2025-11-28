import type {
  BinaryCalculationRequest,
  UnaryCalculationRequest,
  CalculationResponse
} from '../types/calculator.types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5044';

/**
 * Calculator API Service
 * Communicates with the .NET backend for all calculations
 */
class CalculatorApiService {
  private async post<T>(endpoint: string, body: object): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Calculation failed');
    }

    return data as T;
  }

  /**
   * Perform a binary operation (add, subtract, multiply, divide, mod, power)
   */
  async binaryCalculation(
    operation: string,
    operand1: number,
    operand2: number
  ): Promise<CalculationResponse> {
    const request: BinaryCalculationRequest = {
      operation,
      operand1,
      operand2,
    };
    return this.post<CalculationResponse>('/api/calculate', request);
  }

  /**
   * Perform a unary operation (sin, cos, tan, ln, exp, sqrt, factorial, reciprocal, percentage)
   */
  async unaryCalculation(
    operation: string,
    operand: number
  ): Promise<CalculationResponse> {
    const request: UnaryCalculationRequest = {
      operation,
      operand,
    };
    return this.post<CalculationResponse>('/api/calculate/unary', request);
  }

  /**
   * Check API health
   */
  async checkHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`);
      return response.ok;
    } catch {
      return false;
    }
  }
}

export const calculatorApi = new CalculatorApiService();
export default calculatorApi;
