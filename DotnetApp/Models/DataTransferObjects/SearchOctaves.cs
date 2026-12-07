using System;
using System.Collections.Generic;
using System.Text;

namespace Models.DataTransferObjects
{
    public class SearchOctave
    {
        public double Start { get; set; }
        public double End { get; set; }
        public bool IsActive { get; set; } = true;
    }
}
