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
        public class AckleyFunction : BenchmarkFunctionBase
        {
            public AckleyFunction()
            {
                Name = "Ackley";
                Type = BenchmarkFunctionsEnum.Ackley;
                LowerBound = -32;
                UpperBound = 32;
                EvaluationType = BenchmarkFunctionsEvaluationTypeEnum.Minimization;
            }

            public override double Evaluate(double[] values)
            {
                int n = values.Length;

                double sum1 = values.Sum(x => x * x);
                double sum2 = values.Sum(x => System.Math.Cos(2 * System.Math.PI * x));

                return -20 * System.Math.Exp(-0.2 * System.Math.Sqrt(sum1 / n))
                       - System.Math.Exp(sum2 / n)
                       + 20
                       + System.Math.E;
            }
        }
    }
}
