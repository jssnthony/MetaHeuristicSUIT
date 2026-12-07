using Models.Algorithms;
using Models.DataTransferObjects;
using Models.Enums;

namespace Executable.AlgorithmExecutions
{
    public class OctavesReductorHarmonySearchExecution : IAlgorithmExecutionConfig
    {
        public AlgorithmsEnum Algorithm =>
            AlgorithmsEnum.OctavesReductorHarmonySearch;

        public object? CreateAlgorithmParameters()
        {
            return new OctavesReductorParameters
            {
                NumberOfOctaves = 10,
                PruneStartIteration = 50,
                PruneFrequency = 25
            };
        }
    }
}