# language: es
@backend @api @priority-p1
Feature: Operaciones Aritméticas Básicas
  Como usuario de la calculadora científica
  Quiero realizar operaciones matemáticas básicas
  Para resolver cálculos cotidianos

  Background:
    Given la API de calculadora está disponible en "/api/calculate"

  # ============================================
  # SUMA
  # ============================================
  @suma @happy-path
  Scenario Outline: Suma de dos números
    When envío una solicitud POST con operación "add", operando1 <operand1> y operando2 <operand2>
    Then la respuesta tiene código HTTP 200
    And el resultado es <expected>
    And el campo "success" es true

    Examples:
      | operand1 | operand2 | expected |
      | 5        | 3        | 8        |
      | 0        | 0        | 0        |
      | -5       | 3        | -2       |
      | 1.5      | 2.5      | 4        |
      | 100      | 200      | 300      |
      | -10      | -20      | -30      |

  # ============================================
  # RESTA
  # ============================================
  @resta @happy-path
  Scenario Outline: Resta de dos números
    When envío una solicitud POST con operación "subtract", operando1 <operand1> y operando2 <operand2>
    Then la respuesta tiene código HTTP 200
    And el resultado es <expected>
    And el campo "success" es true

    Examples:
      | operand1 | operand2 | expected |
      | 10       | 4        | 6        |
      | 0        | 5        | -5       |
      | -5       | -3       | -2       |
      | 100      | 50       | 50       |
      | 2.5      | 1.5      | 1        |

  # ============================================
  # MULTIPLICACIÓN
  # ============================================
  @multiplicacion @happy-path
  Scenario Outline: Multiplicación de dos números
    When envío una solicitud POST con operación "multiply", operando1 <operand1> y operando2 <operand2>
    Then la respuesta tiene código HTTP 200
    And el resultado es <expected>
    And el campo "success" es true

    Examples:
      | operand1 | operand2 | expected |
      | 7        | 6        | 42       |
      | 0        | 100      | 0        |
      | -4       | 5        | -20      |
      | -3       | -3       | 9        |
      | 2.5      | 4        | 10       |

  # ============================================
  # DIVISIÓN
  # ============================================
  @division @happy-path
  Scenario Outline: División de dos números
    When envío una solicitud POST con operación "divide", operando1 <operand1> y operando2 <operand2>
    Then la respuesta tiene código HTTP 200
    And el resultado es <expected>
    And el campo "success" es true

    Examples:
      | operand1 | operand2 | expected |
      | 20       | 5        | 4        |
      | 10       | 4        | 2.5      |
      | -20      | 5        | -4       |
      | 100      | 100      | 1        |
      | 7        | 2        | 3.5      |

  @division @error @division-por-cero
  Scenario: División por cero debe retornar error
    When envío una solicitud POST con operación "divide", operando1 10 y operando2 0
    Then la respuesta tiene código HTTP 400
    And el campo "success" es false
    And el campo "error" contiene "Division by zero"

  # ============================================
  # OPERACIÓN INVÁLIDA
  # ============================================
  @error @operacion-invalida
  Scenario: Operación desconocida debe retornar error
    When envío una solicitud POST con operación "unknown", operando1 5 y operando2 3
    Then la respuesta tiene código HTTP 400
    And el campo "success" es false
    And el campo "error" contiene "Unknown operation"
