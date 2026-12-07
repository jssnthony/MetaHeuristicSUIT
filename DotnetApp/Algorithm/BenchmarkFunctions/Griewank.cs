using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.BenchmarkFunctions
{
    using Models.Base;
    using Models.Enums;

    namespace Algorithm.BenchmarkFunctions
    {
        public class GriewankFunction : BenchmarkFunctionBase
        {
            public GriewankFunction()
            {
                Name = "Griewank";
                Type = BenchmarkFunctionsEnum.Griewank;
                LowerBound = -600;
                UpperBound = 600;
                EvaluationType = BenchmarkFunctionsEvaluationTypeEnum.Minimization;
            }

            public override double Evaluate(double[] values)
            {
                double sum = 0;
                double product = 1;

                for (int i = 0; i < values.Length; i++)
                {
                    sum += (values[i] * values[i]) / 4000.0;
                    product *= System.Math.Cos(values[i] / System.Math.Sqrt(i + 1));
                }

                return sum - product + 1;
            }
        }
    }
}
