using Models.Enums;

namespace Executable.Results
{
    public class HarmonySearchRunResult
    {
        public BenchmarkFunctionsEnum BenchmarkFunction { get; set; }
        public AlgorithmsEnum Algorithm { get; set; }
        public int RunNumber { get; set; }
        public double BestFitness { get; set; }
        public double ActiveSearchRangeMin { get; set; }
        public double ActiveSearchRangeMax { get; set; }

        /// <summary>
        /// Used to generate an exponentially graph of the mean fitness over iterations.
        /// </summary>
        public List<double> MeanFitness { get; set; }
    }
}