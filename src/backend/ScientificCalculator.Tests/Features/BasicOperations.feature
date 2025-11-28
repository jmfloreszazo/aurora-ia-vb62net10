@basic
Feature: Basic Arithmetic Operations
  As a user of the scientific calculator
  I want to perform basic arithmetic operations
  So that I can calculate numbers

  @addition
  Scenario Outline: Add two numbers
    Given I have the first operand <operand1>
    And I have the second operand <operand2>
    When I perform the "add" operation
    Then the result should be <expected>

    Examples:
      | operand1 | operand2 | expected |
      | 5        | 3        | 8        |
      | 10       | 20       | 30       |
      | 0        | 0        | 0        |
      | -5       | 3        | -2       |
      | 100      | 200      | 300      |

  @subtraction
  Scenario Outline: Subtract two numbers
    Given I have the first operand <operand1>
    And I have the second operand <operand2>
    When I perform the "subtract" operation
    Then the result should be <expected>

    Examples:
      | operand1 | operand2 | expected |
      | 10       | 4        | 6        |
      | 100      | 50       | 50       |
      | 0        | 5        | -5       |

  @multiplication
  Scenario Outline: Multiply two numbers
    Given I have the first operand <operand1>
    And I have the second operand <operand2>
    When I perform the "multiply" operation
    Then the result should be <expected>

    Examples:
      | operand1 | operand2 | expected |
      | 7        | 6        | 42       |
      | 0        | 100      | 0        |
      | -4       | 5        | -20      |

  @division
  Scenario Outline: Divide two numbers
    Given I have the first operand <operand1>
    And I have the second operand <operand2>
    When I perform the "divide" operation
    Then the result should be <expected>

    Examples:
      | operand1 | operand2 | expected |
      | 20       | 5        | 4        |
      | 10       | 4        | 2.5      |
      | 100      | 100      | 1        |

  @division @error
  Scenario: Division by zero should fail
    Given I have the first operand 10
    And I have the second operand 0
    When I perform the "divide" operation
    Then the operation should fail with error "Division by zero"
