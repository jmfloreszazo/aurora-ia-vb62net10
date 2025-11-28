# language: es
@backend @api @priority-p2 @scientific
Feature: Operaciones Matemáticas Avanzadas
  Como usuario científico de la calculadora
  Quiero usar funciones matemáticas avanzadas
  Para realizar cálculos complejos

  Background:
    Given la API de calculadora está disponible en "/api/calculate/unary"

  # ============================================
  # LOGARITMO NATURAL
  # ============================================
  @logaritmo @happy-path
  Scenario Outline: Cálculo del logaritmo natural
    When envío una solicitud POST con operación "ln" y operando <operand>
    Then la respuesta tiene código HTTP 200
    And el resultado es aproximadamente <expected> con tolerancia 0.0001
    And el campo "success" es true

    Examples:
      | operand          | expected |
      | 2.71828182845905 | 1        |
      | 1                | 0        |
      | 10               | 2.302585 |
      | 100              | 4.60517  |

  @logaritmo @error @dominio-invalido
  Scenario Outline: Logaritmo de números no positivos debe retornar error
    When envío una solicitud POST con operación "ln" y operando <operand>
    Then la respuesta tiene código HTTP 400
    And el campo "success" es false
    And el campo "error" contiene "must be positive"

    Examples:
      | operand |
      | 0       |
      | -1      |
      | -100    |

  # ============================================
  # EXPONENCIAL
  # ============================================
  @exponencial @happy-path
  Scenario Outline: Cálculo de e^x
    When envío una solicitud POST con operación "exp" y operando <operand>
    Then la respuesta tiene código HTTP 200
    And el resultado es aproximadamente <expected> con tolerancia 0.0001
    And el campo "success" es true

    Examples:
      | operand | expected     |
      | 0       | 1            |
      | 1       | 2.71828      |
      | 2       | 7.38906      |
      | -1      | 0.36788      |

  # ============================================
  # RAÍZ CUADRADA
  # ============================================
  @raiz-cuadrada @happy-path
  Scenario Outline: Cálculo de la raíz cuadrada
    When envío una solicitud POST con operación "sqrt" y operando <operand>
    Then la respuesta tiene código HTTP 200
    And el resultado es aproximadamente <expected> con tolerancia 0.0001
    And el campo "success" es true

    Examples:
      | operand | expected |
      | 16      | 4        |
      | 25      | 5        |
      | 2       | 1.41421  |
      | 0       | 0        |
      | 144     | 12       |

  @raiz-cuadrada @error @dominio-invalido
  Scenario: Raíz cuadrada de número negativo debe retornar error
    When envío una solicitud POST con operación "sqrt" y operando -16
    Then la respuesta tiene código HTTP 400
    And el campo "success" es false
    And el campo "error" contiene "Cannot calculate square root of negative number"

  # ============================================
  # FACTORIAL
  # ============================================
  @factorial @happy-path
  Scenario Outline: Cálculo del factorial
    When envío una solicitud POST con operación "factorial" y operando <operand>
    Then la respuesta tiene código HTTP 200
    And el resultado es <expected>
    And el campo "success" es true

    Examples:
      | operand | expected |
      | 0       | 1        |
      | 1       | 1        |
      | 5       | 120      |
      | 10      | 3628800  |
      | 12      | 479001600|

  @factorial @error @dominio-invalido
  Scenario Outline: Factorial de números negativos o decimales debe retornar error
    When envío una solicitud POST con operación "factorial" y operando <operand>
    Then la respuesta tiene código HTTP 400
    And el campo "success" es false
    And el campo "error" contiene "must be a non-negative integer"

    Examples:
      | operand |
      | -5      |
      | 5.5     |
      | -1      |

  # ============================================
  # RECÍPROCO
  # ============================================
  @reciproco @happy-path
  Scenario Outline: Cálculo del recíproco (1/n)
    When envío una solicitud POST con operación "reciprocal" y operando <operand>
    Then la respuesta tiene código HTTP 200
    And el resultado es aproximadamente <expected> con tolerancia 0.0001
    And el campo "success" es true

    Examples:
      | operand | expected |
      | 4       | 0.25     |
      | 2       | 0.5      |
      | 10      | 0.1      |
      | -4      | -0.25    |
      | 0.5     | 2        |

  @reciproco @error @division-por-cero
  Scenario: Recíproco de cero debe retornar error
    When envío una solicitud POST con operación "reciprocal" y operando 0
    Then la respuesta tiene código HTTP 400
    And el campo "success" es false
    And el campo "error" contiene "Division by zero"

  # ============================================
  # PORCENTAJE
  # ============================================
  @porcentaje @happy-path
  Scenario Outline: Cálculo del porcentaje
    When envío una solicitud POST con operación "percentage" y operando <operand>
    Then la respuesta tiene código HTTP 200
    And el resultado es <expected>
    And el campo "success" es true

    Examples:
      | operand | expected |
      | 50      | 0.5      |
      | 100     | 1        |
      | 25      | 0.25     |
      | 200     | 2        |
      | 0       | 0        |

  # ============================================
  # MÓDULO (operación binaria)
  # ============================================
  @modulo @happy-path
  Scenario Outline: Cálculo del módulo
    Given la API de calculadora está disponible en "/api/calculate"
    When envío una solicitud POST con operación "mod", operando1 <operand1> y operando2 <operand2>
    Then la respuesta tiene código HTTP 200
    And el resultado es <expected>
    And el campo "success" es true

    Examples:
      | operand1 | operand2 | expected |
      | 17       | 5        | 2        |
      | 10       | 3        | 1        |
      | 20       | 4        | 0        |
      | 7        | 7        | 0        |

  @modulo @error @division-por-cero
  Scenario: Módulo con divisor cero debe retornar error
    Given la API de calculadora está disponible en "/api/calculate"
    When envío una solicitud POST con operación "mod", operando1 10 y operando2 0
    Then la respuesta tiene código HTTP 400
    And el campo "success" es false
    And el campo "error" contiene "Division by zero"

  # ============================================
  # POTENCIA (operación binaria)
  # ============================================
  @potencia @happy-path
  Scenario Outline: Cálculo de potencia
    Given la API de calculadora está disponible en "/api/calculate"
    When envío una solicitud POST con operación "power", operando1 <base> y operando2 <exponent>
    Then la respuesta tiene código HTTP 200
    And el resultado es <expected>
    And el campo "success" es true

    Examples:
      | base | exponent | expected |
      | 2    | 10       | 1024     |
      | 3    | 3        | 27       |
      | 5    | 0        | 1        |
      | 10   | 2        | 100      |
      | 2    | -1       | 0.5      |
