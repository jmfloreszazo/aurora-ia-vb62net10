namespace ScientificCalculator.Core.Operations;

/// <summary>
/// Advanced mathematical operations: ln, exp, sqrt, factorial, reciprocal, percentage
/// </summary>
public static class AdvancedOperations
{
    public static double Ln(double x)
    {
        if (x <= 0) 
            throw new ArgumentException("Logarithm operand must be positive");
        return Math.Log(x);
    }
    
    public static double Exp(double x) => Math.Exp(x);
    
    public static double Sqrt(double x)
    {
        if (x < 0) 
            throw new ArgumentException("Cannot calculate square root of negative number");
        return Math.Sqrt(x);
    }
    
    public static double Factorial(double n)
    {
        if (n < 0 || n != Math.Floor(n))
            throw new ArgumentException("Factorial operand must be a non-negative integer");
        
        if (n > 170) 
            throw new OverflowException("Factorial result too large");
        
        double result = 1;
        for (int i = 2; i <= n; i++)
            result *= i;
        return result;
    }
    
    public static double Reciprocal(double x)
    {
        if (x == 0) 
            throw new DivideByZeroException("Division by zero");
        return 1 / x;
    }
    
    public static double Percentage(double x) => x / 100;
}
