using Helpers;
using Models.Algorithms;
using Models.DataTransferObjects;
using Models.HSConcepts;

namespace Algorithm.Algorithms
{
    public class Potentiometer : IAlgorithmAdjustmentStrategy
    {
        public double Adjust(
            double value,
            HarmonySearchContext context)
        {
            var parameters =
                AlgorithmParameterReader.Get<PotentiometerParameters>(
                    context.AlgorithmParameters);

            double midpoint =
                (context.ActiveSearchRangeMin +
                 context.ActiveSearchRangeMax) / 2.0;

            double adjustedValue =
                midpoint + (value - midpoint) * parameters.Gain;

            return Math.Clamp(
                adjustedValue,
                context.ActiveSearchRangeMin,
                context.ActiveSearchRangeMax);
        }
    }
}