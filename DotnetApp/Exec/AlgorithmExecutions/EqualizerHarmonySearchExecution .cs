using Models.Algorithms;
using Models.DataTransferObjects;
using Models.Enums;

namespace Executable.AlgorithmExecutions
{
    public class EqualizerHarmonySearchExecution : IAlgorithmExecutionConfig
    {
        public AlgorithmsEnum Algorithm =>
            AlgorithmsEnum.EquilizerHarmonySearch;

        public object? CreateAlgorithmParameters()
        {
            return new EqualizerParameters
            {
                Strength = 0.2
            };
        }
    }
}