@scientific @trigonometry
Feature: Trigonometric Operations
  As a user of the scientific calculator
  I want to perform trigonometric operations
  So that I can calculate angles and ratios

  Scenario: Calculate sine of 0
    Given I have the operand 0
    When I perform the "sin" unary operation
    Then the result should be approximately 0

  Scenario: Calculate sine of PI/2
    Given I have the operand 1.5707963267948966
    When I perform the "sin" unary operation
    Then the result should be approximately 1

  Scenario: Calculate cosine of 0
    Given I have the operand 0
    When I perform the "cos" unary operation
    Then the result should be approximately 1

  Scenario: Calculate cosine of PI
    Given I have the operand 3.141592653589793
    When I perform the "cos" unary operation
    Then the result should be approximately -1

  Scenario: Calculate tangent of 0
    Given I have the operand 0
    When I perform the "tan" unary operation
    Then the result should be approximately 0

  Scenario: Calculate tangent of PI/4
    Given I have the operand 0.7853981633974483
    When I perform the "tan" unary operation
    Then the result should be approximately 1
