using Models.Algorithms;
using Models.DataTransferObjects;
using Models.Enums;

namespace Executable.AlgorithmExecutions
{
    public class PotentiometerHarmonySearchExecution : IAlgorithmExecutionConfig
    {
        public AlgorithmsEnum Algorithm =>
            AlgorithmsEnum.PotenciometerHarmonySearch;

        public object? CreateAlgorithmParameters()
        {
            return new PotentiometerParameters
            {
                Gain = 0.5
            };
        }
    }
}