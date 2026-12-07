using Models.Enums;

namespace Executable.AlgorithmExecutions
{
    public class OriginalHarmonySearchExecution : IAlgorithmExecutionConfig
    {
        public AlgorithmsEnum Algorithm =>
            AlgorithmsEnum.OriginalHarmonySearch;

        public object? CreateAlgorithmParameters()
        {
            return null;
        }
    }
}