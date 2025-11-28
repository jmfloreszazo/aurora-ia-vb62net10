# Task: Create API Endpoints

**Task ID**: TASK-003  
**Priority**: P1  
**Estimated**: 1 hour  
**Status**: Not Started  
**Phase**: Backend Core  
**Depends On**: TASK-002

---

## Objective

Crear los endpoints de la Minimal API para exponer las operaciones del calculador.

## Files to Create/Modify

### 1. Program.cs

```csharp
using ScientificCalculator.Core.Services;
using ScientificCalculator.Api.Endpoints;

var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "Scientific Calculator API", Version = "v1" });
});
builder.Services.AddScoped<ICalculatorService, CalculatorService>();

// CORS for React frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Configure pipeline
app.UseSwagger();
app.UseSwaggerUI();
app.UseCors("AllowReact");

// Map endpoints
app.MapCalculatorEndpoints();
app.MapGet("/api/health", () => Results.Ok(new { status = "healthy" }));

app.Run();

public partial class Program { } // For integration tests
```

### 2. Endpoints/CalculatorEndpoints.cs

```csharp
namespace ScientificCalculator.Api.Endpoints;

using ScientificCalculator.Core.Models;
using ScientificCalculator.Core.Services;

public static class CalculatorEndpoints
{
    public static void MapCalculatorEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/calculate")
            .WithTags("Calculator");

        group.MapPost("/", HandleBinaryCalculation)
            .WithName("BinaryCalculation")
            .WithOpenApi();

        group.MapPost("/unary", HandleUnaryCalculation)
            .WithName("UnaryCalculation")
            .WithOpenApi();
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
```

## API Contract

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/calculate | Binary operations (add, subtract, multiply, divide, mod, power) |
| POST | /api/calculate/unary | Unary operations (sin, cos, tan, ln, exp, sqrt, factorial, reciprocal, percentage) |
| GET | /api/health | Health check |

## Acceptance Criteria

- [ ] Endpoints responden correctamente
- [ ] Swagger UI funciona en /swagger
- [ ] CORS configurado para React
- [ ] Health endpoint retorna status
- [ ] Errores retornan 400 con mensaje

## Related

- Spec: FR-001 to FR-008
- Plan: API Endpoints section
