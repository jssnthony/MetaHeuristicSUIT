using Models.Enums;

namespace Executable.AlgorithmExecutions
{
    public interface IAlgorithmExecutionConfig
    {
        AlgorithmsEnum Algorithm { get; }
        object? CreateAlgorithmParameters();
    }
}