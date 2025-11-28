using ScientificCalculator.Api.Endpoints;
using ScientificCalculator.Core.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new()
    {
        Title = "Scientific Calculator API",
        Version = "v1",
        Description = "API for scientific calculator operations - Migrated from VB6 using AURORA-IA methodology"
    });
});

// Performance: Add response compression
builder.Services.AddResponseCompression(options =>
{
    options.EnableForHttps = true;
});

// Performance: Add output caching
builder.Services.AddOutputCache(options =>
{
    options.AddBasePolicy(builder => builder.Expire(TimeSpan.FromSeconds(10)));
});

// Register calculator service as singleton for better performance
builder.Services.AddSingleton<ICalculatorService, CalculatorService>();

// Configure CORS for React frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:3000")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Performance: Enable response compression
app.UseResponseCompression();

// Performance: Enable output caching
app.UseOutputCache();

// Configure the HTTP request pipeline
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Scientific Calculator API v1");
    c.RoutePrefix = "swagger";
});

app.UseCors("AllowReact");

// Map endpoints
app.MapCalculatorEndpoints();

// Health check endpoint
app.MapGet("/api/health", () => Results.Ok(new { status = "healthy", timestamp = DateTime.UtcNow }))
    .WithName("HealthCheck")
    .WithTags("Health");

// Root redirect to Swagger
app.MapGet("/", () => Results.Redirect("/swagger"))
    .ExcludeFromDescription();

app.Run();

// Make Program accessible for integration tests
public partial class Program { }
