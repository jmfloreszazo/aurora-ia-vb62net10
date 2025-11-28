namespace ScientificCalculator.Api.Endpoints;

using ScientificCalculator.Core.Models;
using ScientificCalculator.Core.Services;

/// <summary>
/// Calculator API endpoints using Minimal API pattern
/// </summary>
public static class CalculatorEndpoints
{
    public static void MapCalculatorEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/calculate")
            .WithTags("Calculator");

        // Binary operations endpoint
        group.MapPost("/", HandleBinaryCalculation)
            .WithName("BinaryCalculation")
            .WithDescription("Perform binary operations: add, subtract, multiply, divide, mod, power")
            .Produces<CalculationResponse>(StatusCodes.Status200OK)
            .Produces<CalculationResponse>(StatusCodes.Status400BadRequest);

        // Unary operations endpoint
        group.MapPost("/unary", HandleUnaryCalculation)
            .WithName("UnaryCalculation")
            .WithDescription("Perform unary operations: sin, cos, tan, ln, exp, sqrt, factorial, reciprocal, percentage")
            .Produces<CalculationResponse>(StatusCodes.Status200OK)
            .Produces<CalculationResponse>(StatusCodes.Status400BadRequest);
    }

    private static IResult HandleBinaryCalculation(
        BinaryCalculationRequest request,
        ICalculatorService calculator)
    {
        var result = calculator.CalculateBinary(request);
        return result.Success 
            ? Results.Ok(result) 
            : Results.BadRequest(result);
    }

    private static IResult HandleUnaryCalculation(
        UnaryCalculationRequest request,
        ICalculatorService calculator)
    {
        var result = calculator.CalculateUnary(request);
        return result.Success 
            ? Results.Ok(result) 
            : Results.BadRequest(result);
    }
}
