@scientific @advanced
Feature: Advanced Mathematical Operations
  As a user of the scientific calculator
  I want to perform advanced mathematical operations
  So that I can solve complex calculations

  @sqrt
  Scenario Outline: Calculate square root
    Given I have the operand <operand>
    When I perform the "sqrt" unary operation
    Then the result should be approximately <expected>

    Examples:
      | operand | expected |
      | 16      | 4        |
      | 25      | 5        |
      | 144     | 12       |
      | 2       | 1.41421  |

  @sqrt @error
  Scenario: Square root of negative number should fail
    Given I have the operand -16
    When I perform the "sqrt" unary operation
    Then the operation should fail with error "negative"

  @factorial
  Scenario Outline: Calculate factorial
    Given I have the operand <operand>
    When I perform the "factorial" unary operation
    Then the result should be <expected>

    Examples:
      | operand | expected  |
      | 0       | 1         |
      | 1       | 1         |
      | 5       | 120       |
      | 10      | 3628800   |

  @factorial @error
  Scenario: Factorial of negative number should fail
    Given I have the operand -5
    When I perform the "factorial" unary operation
    Then the operation should fail with error "non-negative"

  @logarithm
  Scenario Outline: Calculate natural logarithm
    Given I have the operand <operand>
    When I perform the "ln" unary operation
    Then the result should be approximately <expected>

    Examples:
      | operand           | expected |
      | 1                 | 0        |
      | 2.718281828459045 | 1        |

  @logarithm @error
  Scenario: Natural log of zero should fail
    Given I have the operand 0
    When I perform the "ln" unary operation
    Then the operation should fail with error "positive"

  @exponential
  Scenario Outline: Calculate exponential
    Given I have the operand <operand>
    When I perform the "exp" unary operation
    Then the result should be approximately <expected>

    Examples:
      | operand | expected |
      | 0       | 1        |
      | 1       | 2.71828  |

  @reciprocal
  Scenario Outline: Calculate reciprocal
    Given I have the operand <operand>
    When I perform the "reciprocal" unary operation
    Then the result should be approximately <expected>

    Examples:
      | operand | expected |
      | 4       | 0.25     |
      | 2       | 0.5      |
      | 10      | 0.1      |

  @reciprocal @error
  Scenario: Reciprocal of zero should fail
    Given I have the operand 0
    When I perform the "reciprocal" unary operation
    Then the operation should fail with error "zero"

  @percentage
  Scenario Outline: Calculate percentage
    Given I have the operand <operand>
    When I perform the "percentage" unary operation
    Then the result should be <expected>

    Examples:
      | operand | expected |
      | 50      | 0.5      |
      | 100     | 1        |
      | 25      | 0.25     |

  @power
  Scenario Outline: Calculate power
    Given I have the first operand <base>
    And I have the second operand <exponent>
    When I perform the "power" operation
    Then the result should be <expected>

    Examples:
      | base | exponent | expected |
      | 2    | 10       | 1024     |
      | 3    | 3        | 27       |
      | 5    | 0        | 1        |
