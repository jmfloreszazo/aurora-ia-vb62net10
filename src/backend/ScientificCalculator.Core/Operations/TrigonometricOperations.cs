namespace ScientificCalculator.Core.Operations;

/// <summary>
/// Trigonometric operations: sin, cos, tan
/// All operations expect angles in radians
/// </summary>
public static class TrigonometricOperations
{
    public static double Sin(double radians) => Math.Sin(radians);
    
    public static double Cos(double radians) => Math.Cos(radians);
    
    public static double Tan(double radians) => Math.Tan(radians);
}
