using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.BenchmarkFunctions
{
    using Models.Base;
    using Models.Enums;
    using System.Linq;

    namespace Algorithm.BenchmarkFunctions
    {
        public class StepFunction : BenchmarkFunctionBase
        {
            public StepFunction()
            {
                Name = "Step";
                Type = BenchmarkFunctionsEnum.Step;
                LowerBound = -100;
                UpperBound = 100;
                EvaluationType = BenchmarkFunctionsEvaluationTypeEnum.Minimization;
            }

            public override double Evaluate(double[] values)
            {
                return values.Sum(x => System.Math.Pow(System.Math.Floor(x + 0.5), 2));
            }
        }
    }
}
