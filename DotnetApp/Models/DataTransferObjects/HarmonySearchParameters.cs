using Models.Base;
using Models.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace Models.DataTransferObjects
{
    public class HarmonySearchParameters
    {
        public int Dimensions { get; set; }

        public double SearchRangeMin { get; set; }
        public double SearchRangeMax { get; set; }

        public double AcceptanceRate { get; set; } // HMCR
        public double AdjustmentRate { get; set; } // PAR
    }
}
