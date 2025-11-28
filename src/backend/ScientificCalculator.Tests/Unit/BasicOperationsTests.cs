namespace ScientificCalculator.Tests.Unit;

using FluentAssertions;
using ScientificCalculator.Core.Operations;

/// <summary>
/// Unit tests for BasicOperations - Based on Gherkin scenarios in BasicOperations.feature
/// </summary>
public class BasicOperationsTests
{
    #region Addition Tests
    
    [Theory]
    [InlineData(5, 3, 8)]
    [InlineData(0, 0, 0)]
    [InlineData(-5, 3, -2)]
    [InlineData(1.5, 2.5, 4)]
    [InlineData(100, 200, 300)]
    [InlineData(-10, -20, -30)]
    public void Add_ShouldReturnCorrectSum(double a, double b, double expected)
    {
        // When
        var result = BasicOperations.Add(a, b);
        
        // Then
        result.Should().Be(expected);
    }
    
    #endregion
    
    #region Subtraction Tests
    
    [Theory]
    [InlineData(10, 4, 6)]
    [InlineData(0, 5, -5)]
    [InlineData(-5, -3, -2)]
    [InlineData(100, 50, 50)]
    [InlineData(2.5, 1.5, 1)]
    public void Subtract_ShouldReturnCorrectDifference(double a, double b, double expected)
    {
        // When
        var result = BasicOperations.Subtract(a, b);
        
        // Then
        result.Should().Be(expected);
    }
    
    #endregion
    
    #region Multiplication Tests
    
    [Theory]
    [InlineData(7, 6, 42)]
    [InlineData(0, 100, 0)]
    [InlineData(-4, 5, -20)]
    [InlineData(-3, -3, 9)]
    [InlineData(2.5, 4, 10)]
    public void Multiply_ShouldReturnCorrectProduct(double a, double b, double expected)
    {
        // When
        var result = BasicOperations.Multiply(a, b);
        
        // Then
        result.Should().Be(expected);
    }
    
    #endregion
    
    #region Division Tests
    
    [Theory]
    [InlineData(20, 5, 4)]
    [InlineData(10, 4, 2.5)]
    [InlineData(-20, 5, -4)]
    [InlineData(100, 100, 1)]
    [InlineData(7, 2, 3.5)]
    public void Divide_ShouldReturnCorrectQuotient(double a, double b, double expected)
    {
        // When
        var result = BasicOperations.Divide(a, b);
        
        // Then
        result.Should().Be(expected);
    }
    
    [Fact]
    public void Divide_ByZero_ShouldThrowDivideByZeroException()
    {
        // When
        var act = () => BasicOperations.Divide(10, 0);
        
        // Then
        act.Should().Throw<DivideByZeroException>()
           .WithMessage("*Division by zero*");
    }
    
    #endregion
    
    #region Modulo Tests
    
    [Theory]
    [InlineData(17, 5, 2)]
    [InlineData(10, 3, 1)]
    [InlineData(20, 4, 0)]
    [InlineData(7, 7, 0)]
    public void Mod_ShouldReturnCorrectRemainder(double a, double b, double expected)
    {
        // When
        var result = BasicOperations.Mod(a, b);
        
        // Then
        result.Should().Be(expected);
    }
    
    [Fact]
    public void Mod_ByZero_ShouldThrowDivideByZeroException()
    {
        // When
        var act = () => BasicOperations.Mod(10, 0);
        
        // Then
        act.Should().Throw<DivideByZeroException>();
    }
    
    #endregion
    
    #region Power Tests
    
    [Theory]
    [InlineData(2, 10, 1024)]
    [InlineData(3, 3, 27)]
    [InlineData(5, 0, 1)]
    [InlineData(10, 2, 100)]
    [InlineData(2, -1, 0.5)]
    public void Power_ShouldReturnCorrectResult(double baseNum, double exponent, double expected)
    {
        // When
        var result = BasicOperations.Power(baseNum, exponent);
        
        // Then
        result.Should().Be(expected);
    }
    
    #endregion
}
