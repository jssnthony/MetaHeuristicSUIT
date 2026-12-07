using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.BenchmarkFunctions
{
    using Models.Base;
    using Models.Enums;
    using System;

    namespace Algorithm.BenchmarkFunctions
    {
        public class QuarticWithNoiseFunction : BenchmarkFunctionBase
        {
            private readonly Random _random = new();

            public QuarticWithNoiseFunction()
            {
                Name = "QuarticWithNoise";
                Type = BenchmarkFunctionsEnum.QuarticWithNoise;
                LowerBound = -1.28;
                UpperBound = 1.28;
                EvaluationType = BenchmarkFunctionsEvaluationTypeEnum.Minimization;
            }

            public override double Evaluate(double[] values)
            {
                double sum = 0;

                for (int i = 0; i < values.Length; i++)
                {
                    sum += (i + 1) * System.Math.Pow(values[i], 4);
                }

                return sum + _random.NextDouble();
            }
        }
    }
}
