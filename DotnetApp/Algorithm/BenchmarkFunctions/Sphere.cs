using Models.Base;
using Models.Enums;
using System;
using System.Collections.Generic;
using System.Text;
using System.Xml.Linq;

namespace Algorithm.BenchmarkFunctions
{
    public class SphereFunction : BenchmarkFunctionBase
    {
        public SphereFunction()
        {
            Name = "Sphere";
            Type = BenchmarkFunctionsEnum.Sphere;
            LowerBound = -100;
            UpperBound = 100;
            EvaluationType = BenchmarkFunctionsEvaluationTypeEnum.Minimization;
        }

        public override double Evaluate(double[] values)
        {
            return values.Sum(x => x * x);
        }
    }
}
