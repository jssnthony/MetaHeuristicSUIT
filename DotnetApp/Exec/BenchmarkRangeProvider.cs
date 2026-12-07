using Models.Enums;

namespace Executable
{
    public static class BenchmarkRangeProvider
    {
        public static (double Min, double Max) GetRange(
            BenchmarkFunctionsEnum benchmark)
        {
            return benchmark switch
            {
                BenchmarkFunctionsEnum.Sphere => (-10, 10),
                BenchmarkFunctionsEnum.Schwefel => (-10, 10),
                BenchmarkFunctionsEnum.Rosenbrock => (-2.048, 2.048),
                BenchmarkFunctionsEnum.Step => (-30, 30),
                BenchmarkFunctionsEnum.QuarticWithNoise => (-1.28, 1.28),
                BenchmarkFunctionsEnum.Schwefel226 => (-500, 500),
                BenchmarkFunctionsEnum.Rastrigin => (-5.12, 5.12),
                BenchmarkFunctionsEnum.Ackley => (-32, 32),
                BenchmarkFunctionsEnum.Griewank => (-600, 600),
                //BenchmarkFunctionsEnum.Penalized1 => (-50, 50),
                //BenchmarkFunctionsEnum.Penalized2 => (-50, 50),

                _ => throw new ArgumentOutOfRangeException(
                    nameof(benchmark),
                    benchmark,
                    "Benchmark function not supported.")
            };
        }
    }
}