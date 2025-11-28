# Task: Write Unit Tests for Backend

**Task ID**: TASK-004  
**Priority**: P1  
**Estimated**: 2 hours  
**Status**: Not Started  
**Phase**: Backend Core  
**Depends On**: TASK-002

---

## Objective

Crear tests unitarios completos para todas las operaciones matemáticas.

## Files to Create

### 1. Unit/BasicOperationsTests.cs

```csharp
namespace ScientificCalculator.Tests.Unit;

using FluentAssertions;
using ScientificCalculator.Core.Operations;

public class BasicOperationsTests
{
    [Theory]
    [InlineData(5, 3, 8)]
    [InlineData(0, 0, 0)]
    [InlineData(-5, 3, -2)]
    public void Add_ShouldReturnCorrectSum(double a, double b, double expected)
    {
        var result = BasicOperations.Add(a, b);
        result.Should().Be(expected);
    }

    [Theory]
    [InlineData(10, 4, 6)]
    [InlineData(0, 5, -5)]
    public void Subtract_ShouldReturnCorrectDifference(double a, double b, double expected)
    {
        var result = BasicOperations.Subtract(a, b);
        result.Should().Be(expected);
    }

    [Theory]
    [InlineData(7, 6, 42)]
    [InlineData(0, 100, 0)]
    public void Multiply_ShouldReturnCorrectProduct(double a, double b, double expected)
    {
        var result = BasicOperations.Multiply(a, b);
        result.Should().Be(expected);
    }

    [Theory]
    [InlineData(20, 5, 4)]
    [InlineData(10, 4, 2.5)]
    public void Divide_ShouldReturnCorrectQuotient(double a, double b, double expected)
    {
        var result = BasicOperations.Divide(a, b);
        result.Should().Be(expected);
    }

    [Fact]
    public void Divide_ByZero_ShouldThrowException()
    {
        var act = () => BasicOperations.Divide(10, 0);
        act.Should().Throw<DivideByZeroException>();
    }

    [Theory]
    [InlineData(2, 10, 1024)]
    [InlineData(5, 0, 1)]
    public void Power_ShouldReturnCorrectResult(double baseNum, double exp, double expected)
    {
        var result = BasicOperations.Power(baseNum, exp);
        result.Should().Be(expected);
    }
}
```

### 2. Unit/TrigonometricOperationsTests.cs

```csharp
namespace ScientificCalculator.Tests.Unit;

using FluentAssertions;
using ScientificCalculator.Core.Operations;

public class TrigonometricOperationsTests
{
    private const double Tolerance = 0.0001;

    [Theory]
    [InlineData(0, 0)]
    [InlineData(Math.PI / 2, 1)]
    public void Sin_ShouldReturnCorrectValue(double radians, double expected)
    {
        var result = TrigonometricOperations.Sin(radians);
        result.Should().BeApproximately(expected, Tolerance);
    }

    [Theory]
    [InlineData(0, 1)]
    [InlineData(Math.PI, -1)]
    public void Cos_ShouldReturnCorrectValue(double radians, double expected)
    {
        var result = TrigonometricOperations.Cos(radians);
        result.Should().BeApproximately(expected, Tolerance);
    }

    [Theory]
    [InlineData(0, 0)]
    [InlineData(Math.PI / 4, 1)]
    public void Tan_ShouldReturnCorrectValue(double radians, double expected)
    {
        var result = TrigonometricOperations.Tan(radians);
        result.Should().BeApproximately(expected, Tolerance);
    }
}
```

### 3. Unit/AdvancedOperationsTests.cs

```csharp
namespace ScientificCalculator.Tests.Unit;

using FluentAssertions;
using ScientificCalculator.Core.Operations;

public class AdvancedOperationsTests
{
    private const double Tolerance = 0.0001;

    [Theory]
    [InlineData(Math.E, 1)]
    [InlineData(1, 0)]
    public void Ln_ShouldReturnCorrectValue(double x, double expected)
    {
        var result = AdvancedOperations.Ln(x);
        result.Should().BeApproximately(expected, Tolerance);
    }

    [Fact]
    public void Ln_NegativeNumber_ShouldThrowException()
    {
        var act = () => AdvancedOperations.Ln(-1);
        act.Should().Throw<ArgumentException>();
    }

    [Theory]
    [InlineData(16, 4)]
    [InlineData(25, 5)]
    [InlineData(0, 0)]
    public void Sqrt_ShouldReturnCorrectValue(double x, double expected)
    {
        var result = AdvancedOperations.Sqrt(x);
        result.Should().Be(expected);
    }

    [Fact]
    public void Sqrt_NegativeNumber_ShouldThrowException()
    {
        var act = () => AdvancedOperations.Sqrt(-16);
        act.Should().Throw<ArgumentException>();
    }

    [Theory]
    [InlineData(0, 1)]
    [InlineData(5, 120)]
    [InlineData(10, 3628800)]
    public void Factorial_ShouldReturnCorrectValue(double n, double expected)
    {
        var result = AdvancedOperations.Factorial(n);
        result.Should().Be(expected);
    }

    [Theory]
    [InlineData(-5)]
    [InlineData(5.5)]
    public void Factorial_InvalidInput_ShouldThrowException(double n)
    {
        var act = () => AdvancedOperations.Factorial(n);
        act.Should().Throw<ArgumentException>();
    }

    [Theory]
    [InlineData(4, 0.25)]
    [InlineData(2, 0.5)]
    public void Reciprocal_ShouldReturnCorrectValue(double x, double expected)
    {
        var result = AdvancedOperations.Reciprocal(x);
        result.Should().Be(expected);
    }

    [Theory]
    [InlineData(50, 0.5)]
    [InlineData(100, 1)]
    public void Percentage_ShouldReturnCorrectValue(double x, double expected)
    {
        var result = AdvancedOperations.Percentage(x);
        result.Should().Be(expected);
    }
}
```

## Acceptance Criteria

- [ ] Tests para todas las operaciones básicas
- [ ] Tests para operaciones trigonométricas
- [ ] Tests para operaciones avanzadas
- [ ] Tests para casos de error
- [ ] Cobertura > 80%
- [ ] `dotnet test` pasa

## Related

- Feature: BasicOperations.feature
- Feature: TrigonometricOperations.feature
- Feature: AdvancedOperations.feature
