using Executable.AlgorithmExecutions;
using Executable.Results;
using Executable.Runners;
using Helpers;
using Models.Enums;

namespace Executable
{
    public class Exec
    {
        public static void Main(string[] args)
        {
            var executions = new List<IAlgorithmExecutionConfig>
            {
                new OriginalHarmonySearchExecution(),
                new EqualizerHarmonySearchExecution(),
                new OctavesReductorHarmonySearchExecution(),
                new PotentiometerHarmonySearchExecution()
            };

            var runner = new HarmonySearchRunner();
            var allResults = new List<HarmonySearchRunResult>();

            int totalRunsPerAlgorithm = 30;
            int dimensions = 1;

            foreach (BenchmarkFunctionsEnum benchmarkType in Enum.GetValues(typeof(BenchmarkFunctionsEnum)))
            {
                var range = BenchmarkRangeProvider.GetRange(benchmarkType);

                Console.WriteLine("####################################");
                Console.WriteLine($"Benchmark: {benchmarkType}");
                Console.WriteLine($"Range: [{range.Min}, {range.Max}]");
                Console.WriteLine("####################################");
                Console.WriteLine();

                foreach (var execution in executions)
                {
                    Console.WriteLine("====================================");
                    Console.WriteLine($"Running: {execution.Algorithm}");
                    Console.WriteLine("====================================");

                    for (int run = 1; run <= totalRunsPerAlgorithm; run++)
                    {
                        var result = runner.Run(
                            selectedExecution: execution,
                            runNumber: run,
                            benchmarkType: benchmarkType,
                            dimensions: dimensions,
                            harmonyMemorySize: 20,
                            iterations: 1000,
                            searchRangeMin: range.Min,
                            searchRangeMax: range.Max,
                            acceptanceRate: 0.95,
                            adjustmentRate: 0.3);

                        allResults.Add(result);

                        Console.WriteLine(
                            $"Run {run}: BestFitness = {result.BestFitness}");

                        Console.WriteLine("List of mean fitness");

                        if (run == 1)
                        {
                            var tmpResults = Writter.WriteResultsToCsv(
                                result.BenchmarkFunction.ToString(),
                                result.MeanFitness);
                            Writter.SubmitChangesToFile($"results_{execution}_{dimensions}_{result.BenchmarkFunction.ToString()}.csv", tmpResults);
                        }
                    }

                    Console.WriteLine();
                }

                
            }

            Console.WriteLine("All executions finished.");
            Console.WriteLine();

            

            PrintSummary(allResults);
        }

        private static void PrintSummary(List<HarmonySearchRunResult> results)
        {
            var groupedResults =
                results.GroupBy(r => new
                {
                    r.BenchmarkFunction,
                    r.Algorithm
                });

            Console.WriteLine("========== SUMMARY ==========");

            foreach (var group in groupedResults)
            {
                double average = group.Average(r => r.BestFitness);
                double min = group.Min(r => r.BestFitness);
                double max = group.Max(r => r.BestFitness);

                Console.WriteLine($"Benchmark: {group.Key.BenchmarkFunction}");
                Console.WriteLine($"Algorithm: {group.Key.Algorithm}");
                Console.WriteLine($"Average: {average}");
                Console.WriteLine($"Best: {min}");
                Console.WriteLine($"Worst: {max}");
                Console.WriteLine();
            }
        }
    }
}