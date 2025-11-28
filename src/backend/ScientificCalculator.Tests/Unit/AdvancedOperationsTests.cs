namespace ScientificCalculator.Tests.Unit;

using FluentAssertions;
using ScientificCalculator.Core.Operations;

/// <summary>
/// Unit tests for AdvancedOperations - Based on Gherkin scenarios in AdvancedOperations.feature
/// </summary>
public class AdvancedOperationsTests
{
    private const double Tolerance = 0.0001;
    
    #region Logarithm Natural Tests
    
    [Theory]
    [InlineData(Math.E, 1)]
    [InlineData(1, 0)]
    [InlineData(10, 2.302585)]
    [InlineData(100, 4.60517)]
    public void Ln_ShouldReturnCorrectValue(double x, double expected)
    {
        // When
        var result = AdvancedOperations.Ln(x);
        
        // Then
        result.Should().BeApproximately(expected, Tolerance);
    }
    
    [Theory]
    [InlineData(0)]
    [InlineData(-1)]
    [InlineData(-100)]
    public void Ln_NonPositiveNumber_ShouldThrowArgumentException(double x)
    {
        // When
        var act = () => AdvancedOperations.Ln(x);
        
        // Then
        act.Should().Throw<ArgumentException>()
           .WithMessage("*must be positive*");
    }
    
    #endregion
    
    #region Exponential Tests
    
    [Theory]
    [InlineData(0, 1)]
    [InlineData(1, 2.71828)]
    [InlineData(2, 7.38906)]
    [InlineData(-1, 0.36788)]
    public void Exp_ShouldReturnCorrectValue(double x, double expected)
    {
        // When
        var result = AdvancedOperations.Exp(x);
        
        // Then
        result.Should().BeApproximately(expected, Tolerance);
    }
    
    #endregion
    
    #region Square Root Tests
    
    [Theory]
    [InlineData(16, 4)]
    [InlineData(25, 5)]
    [InlineData(2, 1.41421)]
    [InlineData(0, 0)]
    [InlineData(144, 12)]
    public void Sqrt_ShouldReturnCorrectValue(double x, double expected)
    {
        // When
        var result = AdvancedOperations.Sqrt(x);
        
        // Then
        result.Should().BeApproximately(expected, Tolerance);
    }
    
    [Fact]
    public void Sqrt_NegativeNumber_ShouldThrowArgumentException()
    {
        // When
        var act = () => AdvancedOperations.Sqrt(-16);
        
        // Then
        act.Should().Throw<ArgumentException>()
           .WithMessage("*Cannot calculate square root of negative number*");
    }
    
    #endregion
    
    #region Factorial Tests
    
    [Theory]
    [InlineData(0, 1)]
    [InlineData(1, 1)]
    [InlineData(5, 120)]
    [InlineData(10, 3628800)]
    [InlineData(12, 479001600)]
    public void Factorial_ShouldReturnCorrectValue(double n, double expected)
    {
        // When
        var result = AdvancedOperations.Factorial(n);
        
        // Then
        result.Should().Be(expected);
    }
    
    [Theory]
    [InlineData(-5)]
    [InlineData(-1)]
    public void Factorial_NegativeNumber_ShouldThrowArgumentException(double n)
    {
        // When
        var act = () => AdvancedOperations.Factorial(n);
        
        // Then
        act.Should().Throw<ArgumentException>()
           .WithMessage("*must be a non-negative integer*");
    }
    
    [Fact]
    public void Factorial_DecimalNumber_ShouldThrowArgumentException()
    {
        // When
        var act = () => AdvancedOperations.Factorial(5.5);
        
        // Then
        act.Should().Throw<ArgumentException>()
           .WithMessage("*must be a non-negative integer*");
    }
    
    [Fact]
    public void Factorial_VeryLargeNumber_ShouldThrowOverflowException()
    {
        // When
        var act = () => AdvancedOperations.Factorial(171);
        
        // Then
        act.Should().Throw<OverflowException>();
    }
    
    #endregion
    
    #region Reciprocal Tests
    
    [Theory]
    [InlineData(4, 0.25)]
    [InlineData(2, 0.5)]
    [InlineData(10, 0.1)]
    [InlineData(-4, -0.25)]
    [InlineData(0.5, 2)]
    public void Reciprocal_ShouldReturnCorrectValue(double x, double expected)
    {
        // When
        var result = AdvancedOperations.Reciprocal(x);
        
        // Then
        result.Should().BeApproximately(expected, Tolerance);
    }
    
    [Fact]
    public void Reciprocal_Zero_ShouldThrowDivideByZeroException()
    {
        // When
        var act = () => AdvancedOperations.Reciprocal(0);
        
        // Then
        act.Should().Throw<DivideByZeroException>();
    }
    
    #endregion
    
    #region Percentage Tests
    
    [Theory]
    [InlineData(50, 0.5)]
    [InlineData(100, 1)]
    [InlineData(25, 0.25)]
    [InlineData(200, 2)]
    [InlineData(0, 0)]
    public void Percentage_ShouldReturnCorrectValue(double x, double expected)
    {
        // When
        var result = AdvancedOperations.Percentage(x);
        
        // Then
        result.Should().Be(expected);
    }
    
    #endregion
}
