namespace ScientificCalculator.Tests.Unit;

using FluentAssertions;
using ScientificCalculator.Core.Operations;

/// <summary>
/// Unit tests for TrigonometricOperations - Based on Gherkin scenarios in TrigonometricOperations.feature
/// </summary>
public class TrigonometricOperationsTests
{
    private const double Tolerance = 0.0001;
    
    #region Sine Tests
    
    [Theory]
    [InlineData(0, 0)]
    [InlineData(Math.PI / 2, 1)]
    [InlineData(Math.PI, 0)]
    public void Sin_ShouldReturnCorrectValue(double radians, double expected)
    {
        // When
        var result = TrigonometricOperations.Sin(radians);
        
        // Then
        result.Should().BeApproximately(expected, Tolerance);
    }
    
    [Fact]
    public void Sin_Of30Degrees_ShouldReturn0Point5()
    {
        // Given: 30 degrees = π/6 radians
        var radians = Math.PI / 6;
        
        // When
        var result = TrigonometricOperations.Sin(radians);
        
        // Then
        result.Should().BeApproximately(0.5, Tolerance);
    }
    
    #endregion
    
    #region Cosine Tests
    
    [Theory]
    [InlineData(0, 1)]
    [InlineData(Math.PI, -1)]
    [InlineData(Math.PI / 2, 0)]
    public void Cos_ShouldReturnCorrectValue(double radians, double expected)
    {
        // When
        var result = TrigonometricOperations.Cos(radians);
        
        // Then
        result.Should().BeApproximately(expected, Tolerance);
    }
    
    [Fact]
    public void Cos_Of60Degrees_ShouldReturn0Point5()
    {
        // Given: 60 degrees = π/3 radians
        var radians = Math.PI / 3;
        
        // When
        var result = TrigonometricOperations.Cos(radians);
        
        // Then
        result.Should().BeApproximately(0.5, Tolerance);
    }
    
    #endregion
    
    #region Tangent Tests
    
    [Theory]
    [InlineData(0, 0)]
    [InlineData(Math.PI / 4, 1)]
    public void Tan_ShouldReturnCorrectValue(double radians, double expected)
    {
        // When
        var result = TrigonometricOperations.Tan(radians);
        
        // Then
        result.Should().BeApproximately(expected, Tolerance);
    }
    
    [Fact]
    public void Tan_NearPiOver2_ShouldReturnVeryLargeValue()
    {
        // Given: π/2 radians (tangent approaches infinity)
        var radians = Math.PI / 2;
        
        // When
        var result = TrigonometricOperations.Tan(radians);
        
        // Then: Result should be very large (practically infinite)
        Math.Abs(result).Should().BeGreaterThan(1000000);
    }
    
    #endregion
}
