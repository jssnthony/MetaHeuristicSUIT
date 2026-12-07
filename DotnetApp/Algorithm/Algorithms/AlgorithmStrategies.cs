using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.Algorithms
{
    public class AlgorithmStrategies
    {
        public IAlgorithmAdjustmentStrategy AdjustmentStrategy { get; set; }
        public IAlgorithmExecutionStrategy ExecutionStrategy { get; set; }
    }
}
