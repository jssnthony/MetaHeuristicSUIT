using Models.DataTransferObjects;
using Models.HSConcepts;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.Algorithms
{
    public class NoExecutionStrategy : IAlgorithmExecutionStrategy
    {
        public void Execute(
            HarmonyMemory harmonyMemory,
            HarmonySearchContext context)
        {
        }
    }
}
