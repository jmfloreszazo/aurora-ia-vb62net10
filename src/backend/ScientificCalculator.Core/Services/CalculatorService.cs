namespace ScientificCalculator.Core.Services;

using ScientificCalculator.Core.Models;
using ScientificCalculator.Core.Operations;

/// <summary>
/// Calculator service implementation that orchestrates all operations
/// </summary>
public class CalculatorService : ICalculatorService
{
    public CalculationResponse CalculateBinary(BinaryCalculationRequest request)
    {
        try
        {
            var result = request.Operation.ToLowerInvariant() switch
            {
                "add" => BasicOperations.Add(request.Operand1, request.Operand2),
                "subtract" => BasicOperations.Subtract(request.Operand1, request.Operand2),
                "multiply" => BasicOperations.Multiply(request.Operand1, request.Operand2),
                "divide" => BasicOperations.Divide(request.Operand1, request.Operand2),
                "mod" => BasicOperations.Mod(request.Operand1, request.Operand2),
                "power" => BasicOperations.Power(request.Operand1, request.Operand2),
                _ => throw new ArgumentException($"Unknown operation: {request.Operation}")
            };

            return CalculationResponse.Ok(result, request.Operation);
        }
        catch (DivideByZeroException ex)
        {
            return CalculationResponse.Fail(ex.Message, request.Operation);
        }
        catch (ArgumentException ex)
        {
            return CalculationResponse.Fail(ex.Message, request.Operation);
        }
        catch (Exception ex)
        {
            return CalculationResponse.Fail($"Calculation error: {ex.Message}", request.Operation);
        }
    }

    public CalculationResponse CalculateUnary(UnaryCalculationRequest request)
    {
        try
        {
            var result = request.Operation.ToLowerInvariant() switch
            {
                "sin" => TrigonometricOperations.Sin(request.Operand),
                "cos" => TrigonometricOperations.Cos(request.Operand),
                "tan" => TrigonometricOperations.Tan(request.Operand),
                "ln" => AdvancedOperations.Ln(request.Operand),
                "exp" => AdvancedOperations.Exp(request.Operand),
                "sqrt" => AdvancedOperations.Sqrt(request.Operand),
                "factorial" => AdvancedOperations.Factorial(request.Operand),
                "reciprocal" => AdvancedOperations.Reciprocal(request.Operand),
                "percentage" => AdvancedOperations.Percentage(request.Operand),
                _ => throw new ArgumentException($"Unknown operation: {request.Operation}")
            };

            return CalculationResponse.Ok(result, request.Operation);
        }
        catch (DivideByZeroException ex)
        {
            return CalculationResponse.Fail(ex.Message, request.Operation);
        }
        catch (ArgumentException ex)
        {
            return CalculationResponse.Fail(ex.Message, request.Operation);
        }
        catch (OverflowException ex)
        {
            return CalculationResponse.Fail(ex.Message, request.Operation);
        }
        catch (Exception ex)
        {
            return CalculationResponse.Fail($"Calculation error: {ex.Message}", request.Operation);
        }
    }
}
