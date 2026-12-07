using Models.Algorithms;
using Models.DataTransferObjects;
using Models.HSConcepts;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.HarmonyGenerator
{
    public class MemoryHarmonyGeneration : IHarmonyGenerationStrategy
    {
        public double Generate(
            int dimension,
            HarmonyMemory harmonyMemory,
            HarmonySearchContext context)
        {
            double[] selectedHarmony = harmonyMemory.GetRandomHarmony();

            return selectedHarmony[dimension];
        }
    }
}
