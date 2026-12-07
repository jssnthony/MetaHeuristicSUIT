using System;
using System.Collections.Generic;
using System.Text;

namespace Models.DataTransferObjects
{
    public class HarmonySearchContext
    {
        public HarmonySearchParameters BaseParameters { get; set; }

        public object? AlgorithmParameters { get; set; }

        public int CurrentIteration { get; set; }

        public double ActiveSearchRangeMin { get; set; }
        public double ActiveSearchRangeMax { get; set; }
    }
}
