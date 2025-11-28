namespace ScientificCalculator.Core.Operations;

/// <summary>
/// Basic arithmetic operations: add, subtract, multiply, divide, mod, power
/// </summary>
public static class BasicOperations
{
    public static double Add(double a, double b) => a + b;
    
    public static double Subtract(double a, double b) => a - b;
    
    public static double Multiply(double a, double b) => a * b;
    
    public static double Divide(double a, double b)
    {
        if (b == 0) 
            throw new DivideByZeroException("Division by zero");
        return a / b;
    }
    
    public static double Mod(double a, double b)
    {
        if (b == 0) 
            throw new DivideByZeroException("Division by zero");
        return a % b;
    }
    
    public static double Power(double baseNum, double exponent) 
        => Math.Pow(baseNum, exponent);
}
