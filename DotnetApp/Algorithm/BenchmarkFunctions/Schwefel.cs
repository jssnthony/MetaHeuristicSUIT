using Models.Base;
using Models.Enums;

namespace Algorithm.BenchmarkFunctions
{
    public class SchwefelFunction : BenchmarkFunctionBase
    {
        public SchwefelFunction()
        {
            Name = "Schwefel";
            Type = BenchmarkFunctionsEnum.Schwefel;
            LowerBound = -10;
            UpperBound = 10;
            EvaluationType = BenchmarkFunctionsEvaluationTypeEnum.Minimization;
        }

        public override double Evaluate(double[] values)
        {
            return values.Sum(x => System.Math.Abs(x)) +
                   values.Aggregate(1.0, (acc, x) => acc * System.Math.Abs(x));
        }
    }
}