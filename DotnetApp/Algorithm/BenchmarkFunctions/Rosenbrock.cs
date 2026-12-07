using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.BenchmarkFunctions
{
    using Models.Base;
    using Models.Enums;

    namespace Algorithm.BenchmarkFunctions
    {
        public class RosenbrockFunction : BenchmarkFunctionBase
        {
            public RosenbrockFunction()
            {
                Name = "Rosenbrock";
                Type = BenchmarkFunctionsEnum.Rosenbrock;
                LowerBound = -30;
                UpperBound = 30;
                EvaluationType = BenchmarkFunctionsEvaluationTypeEnum.Minimization;
            }

            public override double Evaluate(double[] values)
            {
                double sum = 0;

                for (int i = 0; i < values.Length - 1; i++)
                {
                    sum += 100 * System.Math.Pow(values[i + 1] - System.Math.Pow(values[i], 2), 2)
                         + System.Math.Pow(values[i] - 1, 2);
                }

                return sum;
            }
        }
    }
}
