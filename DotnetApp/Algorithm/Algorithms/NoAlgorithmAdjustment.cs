using Models.DataTransferObjects;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.Algorithms
{
    public class NoAlgorithmAdjustment : IAlgorithmAdjustmentStrategy
    {
        public double Adjust(double value, HarmonySearchContext context)
        {
            return value;
        }
    }
}
