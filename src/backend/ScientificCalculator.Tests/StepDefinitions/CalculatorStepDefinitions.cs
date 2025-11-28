using FluentAssertions;
using ScientificCalculator.Core.Models;
using ScientificCalculator.Core.Services;
using TechTalk.SpecFlow;

namespace ScientificCalculator.Tests.StepDefinitions;

[Binding]
public class CalculatorStepDefinitions
{
    private readonly ICalculatorService _calculator;
    private double _operand1;
    private double _operand2;
    private double _unaryOperand;
    private CalculationResponse? _result;
    private const double Tolerance = 0.0001;

    public CalculatorStepDefinitions()
    {
        _calculator = new CalculatorService();
    }

    #region Given Steps

    [Given(@"I have the first operand (.*)")]
    public void GivenIHaveTheFirstOperand(double operand)
    {
        _operand1 = operand;
    }

    [Given(@"I have the second operand (.*)")]
    public void GivenIHaveTheSecondOperand(double operand)
    {
        _operand2 = operand;
    }

    [Given(@"I have the operand (.*)")]
    public void GivenIHaveTheOperand(double operand)
    {
        _unaryOperand = operand;
    }

    #endregion

    #region When Steps

    [When(@"I perform the ""(.*)"" operation")]
    public void WhenIPerformTheOperation(string operation)
    {
        var request = new BinaryCalculationRequest(operation, _operand1, _operand2);
        _result = _calculator.CalculateBinary(request);
    }

    [When(@"I perform the ""(.*)"" unary operation")]
    public void WhenIPerformTheUnaryOperation(string operation)
    {
        var request = new UnaryCalculationRequest(operation, _unaryOperand);
        _result = _calculator.CalculateUnary(request);
    }

    #endregion

    #region Then Steps

    [Then(@"the result should be (.*)")]
    public void ThenTheResultShouldBe(double expected)
    {
        _result.Should().NotBeNull();
        _result!.Success.Should().BeTrue($"Expected success but got error: {_result.Error}");
        _result.Result.Should().Be(expected);
    }

    [Then(@"the result should be approximately (.*)")]
    public void ThenTheResultShouldBeApproximately(double expected)
    {
        _result.Should().NotBeNull();
        _result!.Success.Should().BeTrue($"Expected success but got error: {_result.Error}");
        _result.Result.Should().BeApproximately(expected, Tolerance);
    }

    [Then(@"the operation should fail with error ""(.*)""")]
    public void ThenTheOperationShouldFailWithError(string expectedErrorPart)
    {
        _result.Should().NotBeNull();
        _result!.Success.Should().BeFalse("Expected operation to fail");
        _result.Error.Should().Contain(expectedErrorPart, 
            $"Expected error to contain '{expectedErrorPart}' but was '{_result.Error}'");
    }

    #endregion
}
