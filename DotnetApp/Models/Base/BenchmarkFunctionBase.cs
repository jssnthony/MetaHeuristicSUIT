using Models.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace Models.Base
{
    public abstract class BenchmarkFunctionBase
    {
        public string Name { get; set; }
        public BenchmarkFunctionsEnum Type { get; set; }
        public double LowerBound { get; set; }
        public double UpperBound { get; set; }
        public BenchmarkFunctionsEvaluationTypeEnum EvaluationType { get; set; }

        public abstract double Evaluate(double[] values);
    }
}
