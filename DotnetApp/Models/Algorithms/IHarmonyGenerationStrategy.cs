using Models.DataTransferObjects;
using Models.HSConcepts;
using System;
using System.Collections.Generic;
using System.Text;

namespace Models.Algorithms
{
    public interface IHarmonyGenerationStrategy
    {
        /// <summary>
        /// Dimension, used only AdjustedHarmonyGenerationStrategy, because it needs to know
        /// </summary>
        /// <param name="dimension"></param>
        /// <param name="harmony"></param>
        /// <param name="parameters"></param>
        /// <returns></returns>
        double Generate(
            int dimension,
            HarmonyMemory harmonyMemory,
            HarmonySearchContext context);
    }
}
