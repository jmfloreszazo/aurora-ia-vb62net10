namespace ScientificCalculator.Core.Models;

/// <summary>
/// Request for binary operations (two operands)
/// </summary>
public record BinaryCalculationRequest(
    string Operation,
    double Operand1,
    double Operand2
);

/// <summary>
/// Request for unary operations (one operand)
/// </summary>
public record UnaryCalculationRequest(
    string Operation,
    double Operand
);

/// <summary>
/// Response for all calculation operations
/// </summary>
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
