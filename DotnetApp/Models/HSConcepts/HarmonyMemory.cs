using System;
using System.Collections.Generic;
using System.Text;

namespace Models.HSConcepts
{
    public class HarmonyMemory
    {
        public List<double[]> HarmonyMemoryValues { get; set; } = new();
        public List<double> HarmonyMemoryFitness { get; set; } = new();

        public double[] GetRandomHarmony()
        {
            int index = Random.Shared.Next(HarmonyMemoryValues.Count);
            return HarmonyMemoryValues[index];
        }
    }
}
