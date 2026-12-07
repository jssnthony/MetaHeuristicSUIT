using Models.Algorithms;
using Models.DataTransferObjects;
using Models.HSConcepts;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.HarmonyGenerator
{
    public class AdjustedMemoryHarmonyGeneration : IHarmonyGenerationStrategy
    {
        public double Generate(
            int dimension,
            HarmonyMemory harmonyMemory,
            HarmonySearchContext context)
        {
            double[] selectedHarmony = harmonyMemory.GetRandomHarmony();

            double value = selectedHarmony[dimension];

            double adjustment =
                (context.ActiveSearchRangeMax - context.ActiveSearchRangeMin)
                * context.BaseParameters.AdjustmentRate;

            value += adjustment * (Random.Shared.NextDouble() - 0.5);

            return Math.Clamp(
                value,
                context.ActiveSearchRangeMin,
                context.ActiveSearchRangeMax);
        }
    }
}
