using Models.DataTransferObjects;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.Algorithms
{
    public interface IAlgorithmAdjustmentStrategy
    {
        double Adjust(double value, HarmonySearchContext context);
    }
}
