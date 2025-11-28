# Task: Integration Testing and Gherkin Contract Runner

**Task ID**: TASK-008  
**Priority**: P1  
**Estimated**: 2 hours  
**Status**: Not Started  
**Phase**: Verification  
**Depends On**: TASK-003, TASK-004

---

## Objective

Crear tests de integración para la API y un runner de contratos Gherkin.

## Files to Create

### 1. Integration/ApiIntegrationTests.cs

```csharp
namespace ScientificCalculator.Tests.Integration;

using System.Net.Http.Json;
using FluentAssertions;
using Microsoft.AspNetCore.Mvc.Testing;
using ScientificCalculator.Core.Models;

public class ApiIntegrationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public ApiIntegrationTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task HealthEndpoint_ReturnsHealthy()
    {
        var response = await _client.GetAsync("/api/health");
        response.IsSuccessStatusCode.Should().BeTrue();
    }

    [Theory]
    [InlineData("add", 5, 3, 8)]
    [InlineData("subtract", 10, 4, 6)]
    [InlineData("multiply", 7, 6, 42)]
    [InlineData("divide", 20, 5, 4)]
    public async Task BinaryCalculation_ReturnsCorrectResult(
        string operation, double op1, double op2, double expected)
    {
        var request = new BinaryCalculationRequest(operation, op1, op2);
        
        var response = await _client.PostAsJsonAsync("/api/calculate", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        response.IsSuccessStatusCode.Should().BeTrue();
        result!.Success.Should().BeTrue();
        result.Result.Should().Be(expected);
    }

    [Fact]
    public async Task DivideByZero_ReturnsBadRequest()
    {
        var request = new BinaryCalculationRequest("divide", 10, 0);
        
        var response = await _client.PostAsJsonAsync("/api/calculate", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        response.StatusCode.Should().Be(System.Net.HttpStatusCode.BadRequest);
        result!.Success.Should().BeFalse();
        result.Error.Should().Contain("Division by zero");
    }

    [Theory]
    [InlineData("sin", 0, 0)]
    [InlineData("cos", 0, 1)]
    [InlineData("sqrt", 16, 4)]
    [InlineData("factorial", 5, 120)]
    public async Task UnaryCalculation_ReturnsCorrectResult(
        string operation, double operand, double expected)
    {
        var request = new UnaryCalculationRequest(operation, operand);
        
        var response = await _client.PostAsJsonAsync("/api/calculate/unary", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        response.IsSuccessStatusCode.Should().BeTrue();
        result!.Success.Should().BeTrue();
        result.Result.Should().BeApproximately(expected, 0.0001);
    }
}
```

### 2. Contract/GherkinContractTests.cs

```csharp
namespace ScientificCalculator.Tests.Contract;

using System.Text.RegularExpressions;
using System.Net.Http.Json;
using FluentAssertions;
using Microsoft.AspNetCore.Mvc.Testing;
using ScientificCalculator.Core.Models;

public class GherkinContractTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public GherkinContractTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    [Theory]
    [MemberData(nameof(GetBasicOperationScenarios))]
    public async Task BasicOperations_FromGherkin(
        string operation, double op1, double op2, double expected)
    {
        var request = new BinaryCalculationRequest(operation, op1, op2);
        var response = await _client.PostAsJsonAsync("/api/calculate", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        result!.Success.Should().BeTrue();
        result.Result.Should().Be(expected);
    }

    public static IEnumerable<object[]> GetBasicOperationScenarios()
    {
        // Parsed from BasicOperations.feature
        yield return new object[] { "add", 5, 3, 8 };
        yield return new object[] { "add", 0, 0, 0 };
        yield return new object[] { "add", -5, 3, -2 };
        yield return new object[] { "subtract", 10, 4, 6 };
        yield return new object[] { "multiply", 7, 6, 42 };
        yield return new object[] { "divide", 20, 5, 4 };
    }
}
```

### 3. Contract/GherkinParser.cs (Optional advanced runner)

```csharp
namespace ScientificCalculator.Tests.Contract;

public class GherkinParser
{
    public record Scenario(string Name, List<Step> Steps);
    public record Step(string Keyword, string Text);

    public IEnumerable<Scenario> Parse(string featureContent)
    {
        var scenarios = new List<Scenario>();
        // Simple regex-based parsing
        var scenarioMatches = Regex.Matches(
            featureContent, 
            @"Scenario(?:\s+Outline)?:\s*(.+?)(?=Scenario|$)", 
            RegexOptions.Singleline);
        
        foreach (Match match in scenarioMatches)
        {
            var name = match.Groups[1].Value.Split('\n')[0].Trim();
            var steps = ParseSteps(match.Value);
            scenarios.Add(new Scenario(name, steps));
        }
        
        return scenarios;
    }

    private List<Step> ParseSteps(string scenarioText)
    {
        var steps = new List<Step>();
        var stepPattern = @"(Given|When|Then|And)\s+(.+)";
        var matches = Regex.Matches(scenarioText, stepPattern);
        
        foreach (Match match in matches)
        {
            steps.Add(new Step(match.Groups[1].Value, match.Groups[2].Value.Trim()));
        }
        
        return steps;
    }
}
```

## Acceptance Criteria

- [ ] Tests de integración pasan
- [ ] Health endpoint verificado
- [ ] Operaciones binarias verificadas via API
- [ ] Operaciones unarias verificadas via API
- [ ] Errores retornan 400 correctamente
- [ ] Contract tests mapean escenarios Gherkin

## Related

- Feature: BasicOperations.feature
- Feature: TrigonometricOperations.feature
- Feature: AdvancedOperations.feature
- Metodología: AURORA-IA Contract Verification
