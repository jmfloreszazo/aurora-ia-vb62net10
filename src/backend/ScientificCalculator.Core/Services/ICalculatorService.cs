namespace ScientificCalculator.Core.Services;

using ScientificCalculator.Core.Models;

/// <summary>
/// Service interface for calculator operations
/// </summary>
public interface ICalculatorService
{
    /// <summary>
    /// Execute a binary calculation (two operands)
    /// </summary>
    CalculationResponse CalculateBinary(BinaryCalculationRequest request);
    
    /// <summary>
    /// Execute a unary calculation (one operand)
    /// </summary>
    CalculationResponse CalculateUnary(UnaryCalculationRequest request);
}
