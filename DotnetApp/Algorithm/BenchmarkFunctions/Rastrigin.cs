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
        public class RastriginFunction : BenchmarkFunctionBase
        {
            public RastriginFunction()
            {
                Name = "Rastrigin";
                Type = BenchmarkFunctionsEnum.Rastrigin;
                LowerBound = -5.12;
                UpperBound = 5.12;
                EvaluationType = BenchmarkFunctionsEvaluationTypeEnum.Minimization;
            }

            public override double Evaluate(double[] values)
            {
                return 10 * values.Length +
                       values.Sum(x => x * x - 10 * System.Math.Cos(2 * System.Math.PI * x));
            }
        }
    }
}
