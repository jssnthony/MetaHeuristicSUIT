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
        public class Schwefel226Function : BenchmarkFunctionBase
        {
            public Schwefel226Function()
            {
                Name = "Schwefel226";
                Type = BenchmarkFunctionsEnum.Schwefel226;
                LowerBound = -500;
                UpperBound = 500;
                EvaluationType = BenchmarkFunctionsEvaluationTypeEnum.Minimization;
            }

            public override double Evaluate(double[] values)
            {
                return 418.9829 * values.Length -
                       values.Sum(x => x * System.Math.Sin(System.Math.Sqrt(System.Math.Abs(x))));
            }
        }
    }
}
