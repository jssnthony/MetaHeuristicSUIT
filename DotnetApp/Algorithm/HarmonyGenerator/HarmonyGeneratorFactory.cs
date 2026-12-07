using Models.Algorithms;
using Models.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.HarmonyGenerator
{
    public static class HarmonyGenerationFactory
    {
        public static IHarmonyGenerationStrategy Create(HarmonyGenerationEnum type)
        {
            return type switch
            {
                HarmonyGenerationEnum.Random => new RandomHarmonyGeneration(),
                HarmonyGenerationEnum.Memory => new MemoryHarmonyGeneration(),
                HarmonyGenerationEnum.AdjustedMemory => new AdjustedMemoryHarmonyGeneration(),
                _ => throw new ArgumentOutOfRangeException(nameof(type), type, null)
            };
        }
    }
}
