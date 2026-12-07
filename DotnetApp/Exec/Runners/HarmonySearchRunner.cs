using Algorithm.Algorithms;
using Algorithm.BenchmarkFunctions;
using Algorithm.HarmonyGenerator;
using Executable.AlgorithmExecutions;
using Executable.Results;
using Models.DataTransferObjects;
using Models.Enums;
using Models.HSConcepts;

namespace Executable.Runners
{
    public class HarmonySearchRunner
    {
        public HarmonySearchRunResult Run(
            IAlgorithmExecutionConfig selectedExecution,
            int runNumber,
            BenchmarkFunctionsEnum benchmarkType,
            int dimensions,
            int harmonyMemorySize,
            int iterations,
            double searchRangeMin,
            double searchRangeMax,
            double acceptanceRate,
            double adjustmentRate)
        {
            var benchmark =
                BenchmarkFunctionFactory.Create(benchmarkType);

            var baseParameters = new HarmonySearchParameters
            {
                Dimensions = dimensions,
                SearchRangeMin = searchRangeMin,
                SearchRangeMax = searchRangeMax,
                AcceptanceRate = acceptanceRate,
                AdjustmentRate = adjustmentRate
            };

            var context = new HarmonySearchContext
            {
                BaseParameters = baseParameters,
                AlgorithmParameters = selectedExecution.CreateAlgorithmParameters(),
                ActiveSearchRangeMin = baseParameters.SearchRangeMin,
                ActiveSearchRangeMax = baseParameters.SearchRangeMax
            };

            var algorithmStrategies =
                AlgorithmStrategyFactory.Create(selectedExecution.Algorithm);

            var harmonyGenerator =
                new HarmonyGenerator(algorithmStrategies.AdjustmentStrategy);

            var harmonyMemory = new HarmonyMemory();

            InitializeHarmonyMemory(
                harmonyMemory,
                harmonyMemorySize,
                context,
                benchmark);

            var listOfMeanFitnesses = new List<double>();

            for (int iteration = 0; iteration < iterations; iteration++)
            {
                context.CurrentIteration = iteration;

                algorithmStrategies.ExecutionStrategy.Execute(
                    harmonyMemory,
                    context);

                double[] newHarmony =
                    harmonyGenerator.GenerateNewHarmony(
                        harmonyMemory,
                        context);

                double newFitness =
                    benchmark.Evaluate(newHarmony);

                int worstIndex =
                    harmonyMemory.HarmonyMemoryFitness.IndexOf(
                        harmonyMemory.HarmonyMemoryFitness.Max());

                if (newFitness < harmonyMemory.HarmonyMemoryFitness[worstIndex])
                {
                    harmonyMemory.HarmonyMemoryValues[worstIndex] = newHarmony;
                    harmonyMemory.HarmonyMemoryFitness[worstIndex] = newFitness;
                }
                listOfMeanFitnesses.Add(harmonyMemory.HarmonyMemoryFitness.Average());
            }

            return new HarmonySearchRunResult
            {
                Algorithm = selectedExecution.Algorithm,
                RunNumber = runNumber,
                BestFitness = harmonyMemory.HarmonyMemoryFitness.Min(),
                ActiveSearchRangeMin = context.ActiveSearchRangeMin,
                ActiveSearchRangeMax = context.ActiveSearchRangeMax,
                MeanFitness = listOfMeanFitnesses,
                BenchmarkFunction = benchmarkType
            };
        }

        private static void InitializeHarmonyMemory(
            HarmonyMemory harmonyMemory,
            int harmonyMemorySize,
            HarmonySearchContext context,
            dynamic benchmark)
        {
            var randomStrategy =
                HarmonyGenerationFactory.Create(
                    HarmonyGenerationEnum.Random);

            for (int i = 0; i < harmonyMemorySize; i++)
            {
                double[] harmony =
                    new double[context.BaseParameters.Dimensions];

                for (int dim = 0;
                     dim < context.BaseParameters.Dimensions;
                     dim++)
                {
                    harmony[dim] = randomStrategy.Generate(
                        dim,
                        harmonyMemory,
                        context);
                }

                harmonyMemory.HarmonyMemoryValues.Add(harmony);

                harmonyMemory.HarmonyMemoryFitness.Add(
                    benchmark.Evaluate(harmony));
            }
        }
    }
}