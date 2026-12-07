using Algorithm.BenchmarkFunctions.Algorithm.BenchmarkFunctions;
using Models.Base;
using Models.Enums;

namespace Algorithm.BenchmarkFunctions
{
    public static class BenchmarkFunctionFactory
    {
        public static BenchmarkFunctionBase Create(BenchmarkFunctionsEnum type)
        {
            return type switch
            {
                BenchmarkFunctionsEnum.Sphere => new SphereFunction(),
                BenchmarkFunctionsEnum.Schwefel => new SchwefelFunction(),
                BenchmarkFunctionsEnum.Rosenbrock => new RosenbrockFunction(),
                BenchmarkFunctionsEnum.Step => new StepFunction(),
                BenchmarkFunctionsEnum.QuarticWithNoise => new QuarticWithNoiseFunction(),
                BenchmarkFunctionsEnum.Schwefel226 => new Schwefel226Function(),
                BenchmarkFunctionsEnum.Rastrigin => new RastriginFunction(),
                BenchmarkFunctionsEnum.Ackley => new AckleyFunction(),
                BenchmarkFunctionsEnum.Griewank => new GriewankFunction(),

                _ => throw new ArgumentException($"Benchmark function '{type}' not implemented.")
            };
        }
    }
}