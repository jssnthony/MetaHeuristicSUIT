using System;
using System.Collections.Generic;
using System.Text;

namespace Models.DataTransferObjects
{
    public class OctavesReductorParameters
    {
        public int NumberOfOctaves { get; set; } = 10;
        public int PruneStartIteration { get; set; } = 50;
        public int PruneFrequency { get; set; } = 25;
    }
}
