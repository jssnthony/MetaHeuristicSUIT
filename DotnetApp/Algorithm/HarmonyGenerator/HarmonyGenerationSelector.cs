using Models.DataTransferObjects;
using Models.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.HarmonyGenerator
{
    public static class HarmonyGenerationSelector
    {
        public static HarmonyGenerationEnum Select(HarmonySearchParameters parameters)
        {
            bool useMemory = Random.Shared.NextDouble() <= parameters.AcceptanceRate;

            if (!useMemory)
                return HarmonyGenerationEnum.Random;

            bool useAdjustment = Random.Shared.NextDouble() <= parameters.AdjustmentRate;

            return useAdjustment
                ? HarmonyGenerationEnum.AdjustedMemory
                : HarmonyGenerationEnum.Memory;
        }
    }
}
