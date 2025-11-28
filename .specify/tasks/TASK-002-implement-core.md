# Task: Implement Calculator Core Domain

**Task ID**: TASK-002  
**Priority**: P1  
**Estimated**: 2 hours  
**Status**: Not Started  
**Phase**: Backend Core  
**Depends On**: TASK-001

---

## Objective

Implementar la lógica de dominio del calculador con todas las operaciones matemáticas.

## Files to Create

### 1. Models/CalculationRequest.cs

```csharp
namespace ScientificCalculator.Core.Models;

public record BinaryCalculationRequest(
    string Operation,
    double Operand1,
    double Operand2
);

public record UnaryCalculationRequest(
    string Operation,
    double Operand
);

public record CalculationResponse(
    double Result,
    string Operation,
    bool Success,
    string? Error = null
)
{
    public static CalculationResponse Ok(double result, string operation) 
        => new(result, operation, true);
    
    public static CalculationResponse Fail(string error, string operation) 
        => new(0, operation, false, error);
}
```

### 2. Operations/BasicOperations.cs

```csharp
namespace ScientificCalculator.Core.Operations;

public static class BasicOperations
{
    public static double Add(double a, double b) => a + b;
    public static double Subtract(double a, double b) => a - b;
    public static double Multiply(double a, double b) => a * b;
    
    public static double Divide(double a, double b)
    {
        if (b == 0) throw new DivideByZeroException("Division by zero");
        return a / b;
    }
    
    public static double Mod(double a, double b)
    {
        if (b == 0) throw new DivideByZeroException("Division by zero");
        return a % b;
    }
    
    public static double Power(double baseNum, double exponent) 
        => Math.Pow(baseNum, exponent);
}
```

### 3. Operations/TrigonometricOperations.cs

```csharp
namespace ScientificCalculator.Core.Operations;

public static class TrigonometricOperations
{
    public static double Sin(double radians) => Math.Sin(radians);
    public static double Cos(double radians) => Math.Cos(radians);
    public static double Tan(double radians) => Math.Tan(radians);
}
```

### 4. Operations/AdvancedOperations.cs

```csharp
namespace ScientificCalculator.Core.Operations;

public static class AdvancedOperations
{
    public static double Ln(double x)
    {
        if (x <= 0) throw new ArgumentException("Logarithm operand must be positive");
        return Math.Log(x);
    }
    
    public static double Exp(double x) => Math.Exp(x);
    
    public static double Sqrt(double x)
    {
        if (x < 0) throw new ArgumentException("Cannot calculate square root of negative number");
        return Math.Sqrt(x);
    }
    
    public static double Factorial(double n)
    {
        if (n < 0 || n != Math.Floor(n))
            throw new ArgumentException("Factorial operand must be a non-negative integer");
        
        if (n > 170) throw new OverflowException("Factorial too large");
        
        double result = 1;
        for (int i = 2; i <= n; i++)
            result *= i;
        return result;
    }
    
    public static double Reciprocal(double x)
    {
        if (x == 0) throw new DivideByZeroException("Division by zero");
        return 1 / x;
    }
    
    public static double Percentage(double x) => x / 100;
}
```

### 5. Services/ICalculatorService.cs

```csharp
namespace ScientificCalculator.Core.Services;

using ScientificCalculator.Core.Models;

public interface ICalculatorService
{
    CalculationResponse CalculateBinary(BinaryCalculationRequest request);
    CalculationResponse CalculateUnary(UnaryCalculationRequest request);
}
```

### 6. Services/CalculatorService.cs

Implementar la orquestación de todas las operaciones.

## Acceptance Criteria

- [ ] Todas las operaciones básicas implementadas
- [ ] Todas las operaciones trigonométricas implementadas
- [ ] Todas las operaciones avanzadas implementadas
- [ ] Manejo de errores para casos edge
- [ ] Service implementado con switch expression

## Related

- Feature: BasicOperations.feature
- Feature: TrigonometricOperations.feature
- Feature: AdvancedOperations.feature
