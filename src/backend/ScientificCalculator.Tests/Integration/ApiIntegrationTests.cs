namespace ScientificCalculator.Tests.Integration;

using System.Net;
using System.Net.Http.Json;
using FluentAssertions;
using Microsoft.AspNetCore.Mvc.Testing;
using ScientificCalculator.Core.Models;

/// <summary>
/// Integration tests for the Calculator API endpoints
/// </summary>
public class ApiIntegrationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public ApiIntegrationTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    #region Health Endpoint

    [Fact]
    public async Task HealthEndpoint_ShouldReturnHealthy()
    {
        // When
        var response = await _client.GetAsync("/api/health");
        
        // Then
        response.IsSuccessStatusCode.Should().BeTrue();
    }

    #endregion

    #region Binary Operations

    [Theory]
    [InlineData("add", 5, 3, 8)]
    [InlineData("subtract", 10, 4, 6)]
    [InlineData("multiply", 7, 6, 42)]
    [InlineData("divide", 20, 5, 4)]
    [InlineData("mod", 17, 5, 2)]
    [InlineData("power", 2, 10, 1024)]
    public async Task BinaryCalculation_ShouldReturnCorrectResult(
        string operation, double op1, double op2, double expected)
    {
        // Given
        var request = new BinaryCalculationRequest(operation, op1, op2);
        
        // When
        var response = await _client.PostAsJsonAsync("/api/calculate", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        // Then
        response.StatusCode.Should().Be(HttpStatusCode.OK);
        result!.Success.Should().BeTrue();
        result.Result.Should().Be(expected);
        result.Operation.Should().Be(operation);
    }

    [Fact]
    public async Task DivideByZero_ShouldReturnBadRequest()
    {
        // Given
        var request = new BinaryCalculationRequest("divide", 10, 0);
        
        // When
        var response = await _client.PostAsJsonAsync("/api/calculate", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        // Then
        response.StatusCode.Should().Be(HttpStatusCode.BadRequest);
        result!.Success.Should().BeFalse();
        result.Error.Should().Contain("Division by zero");
    }

    [Fact]
    public async Task UnknownBinaryOperation_ShouldReturnBadRequest()
    {
        // Given
        var request = new BinaryCalculationRequest("unknown", 5, 3);
        
        // When
        var response = await _client.PostAsJsonAsync("/api/calculate", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        // Then
        response.StatusCode.Should().Be(HttpStatusCode.BadRequest);
        result!.Success.Should().BeFalse();
        result.Error.Should().Contain("Unknown operation");
    }

    #endregion

    #region Unary Operations

    [Theory]
    [InlineData("sin", 0, 0)]
    [InlineData("cos", 0, 1)]
    [InlineData("sqrt", 16, 4)]
    [InlineData("factorial", 5, 120)]
    [InlineData("reciprocal", 4, 0.25)]
    [InlineData("percentage", 50, 0.5)]
    public async Task UnaryCalculation_ShouldReturnCorrectResult(
        string operation, double operand, double expected)
    {
        // Given
        var request = new UnaryCalculationRequest(operation, operand);
        
        // When
        var response = await _client.PostAsJsonAsync("/api/calculate/unary", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        // Then
        response.StatusCode.Should().Be(HttpStatusCode.OK);
        result!.Success.Should().BeTrue();
        result.Result.Should().BeApproximately(expected, 0.0001);
    }

    [Fact]
    public async Task Exp_ShouldReturnCorrectResult()
    {
        // Given
        var request = new UnaryCalculationRequest("exp", 1);
        
        // When
        var response = await _client.PostAsJsonAsync("/api/calculate/unary", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        // Then
        response.StatusCode.Should().Be(HttpStatusCode.OK);
        result!.Success.Should().BeTrue();
        result.Result.Should().BeApproximately(Math.E, 0.0001);
    }

    [Fact]
    public async Task Ln_OfE_ShouldReturn1()
    {
        // Given
        var request = new UnaryCalculationRequest("ln", Math.E);
        
        // When
        var response = await _client.PostAsJsonAsync("/api/calculate/unary", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        // Then
        response.StatusCode.Should().Be(HttpStatusCode.OK);
        result!.Success.Should().BeTrue();
        result.Result.Should().BeApproximately(1, 0.0001);
    }

    [Fact]
    public async Task SqrtNegative_ShouldReturnBadRequest()
    {
        // Given
        var request = new UnaryCalculationRequest("sqrt", -16);
        
        // When
        var response = await _client.PostAsJsonAsync("/api/calculate/unary", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        // Then
        response.StatusCode.Should().Be(HttpStatusCode.BadRequest);
        result!.Success.Should().BeFalse();
        result.Error.Should().Contain("negative");
    }

    [Fact]
    public async Task LnZero_ShouldReturnBadRequest()
    {
        // Given
        var request = new UnaryCalculationRequest("ln", 0);
        
        // When
        var response = await _client.PostAsJsonAsync("/api/calculate/unary", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        // Then
        response.StatusCode.Should().Be(HttpStatusCode.BadRequest);
        result!.Success.Should().BeFalse();
        result.Error.Should().Contain("positive");
    }

    [Fact]
    public async Task FactorialNegative_ShouldReturnBadRequest()
    {
        // Given
        var request = new UnaryCalculationRequest("factorial", -5);
        
        // When
        var response = await _client.PostAsJsonAsync("/api/calculate/unary", request);
        var result = await response.Content.ReadFromJsonAsync<CalculationResponse>();
        
        // Then
        response.StatusCode.Should().Be(HttpStatusCode.BadRequest);
        result!.Success.Should().BeFalse();
        result.Error.Should().Contain("non-negative integer");
    }

    #endregion
}
