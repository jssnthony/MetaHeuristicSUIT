using Models.Algorithms;
using Models.DataTransferObjects;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.Algorithms
{
    public class HarmonySearchOriginalAdjustment : IAlgorithmAdjustmentStrategy
    {
        public double Adjust(double value, HarmonySearchContext context)
        {
            return value;
        }
    }
}
