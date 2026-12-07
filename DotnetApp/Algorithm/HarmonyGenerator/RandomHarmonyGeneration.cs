using Models.Algorithms;
using Models.DataTransferObjects;
using Models.HSConcepts;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.HarmonyGenerator
{
    public class RandomHarmonyGeneration : IHarmonyGenerationStrategy
    {
        public double Generate(
            int dimension,
            HarmonyMemory harmonyMemory,
            HarmonySearchContext context)
        {
            return context.ActiveSearchRangeMin +
                   (context.ActiveSearchRangeMax - context.ActiveSearchRangeMin)
                   * Random.Shared.NextDouble();
        }
    }
}
