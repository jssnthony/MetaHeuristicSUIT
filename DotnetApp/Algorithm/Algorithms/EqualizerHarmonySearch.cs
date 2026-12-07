using Helpers;
using Models.Algorithms;
using Models.DataTransferObjects;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.Algorithms
{
    public class EqualizerAdjustment : IAlgorithmAdjustmentStrategy
    {
        public double Adjust(double value, HarmonySearchContext context)
        {
            var equalizerParameters =
                AlgorithmParameterReader.Get<EqualizerParameters>(
                    context.AlgorithmParameters);

            double midpoint =
                (context.BaseParameters.SearchRangeMin +
                 context.BaseParameters.SearchRangeMax) / 2;

            double adjustedValue =
                value - equalizerParameters.Strength * (value - midpoint);

            return Math.Clamp(
                adjustedValue,
                context.BaseParameters.SearchRangeMin,
                context.BaseParameters.SearchRangeMax);
        }
    }
}
