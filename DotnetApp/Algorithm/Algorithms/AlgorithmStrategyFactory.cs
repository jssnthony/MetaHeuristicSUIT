using Models.Algorithms;
using Models.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.Algorithms
{
    public static class AlgorithmStrategyFactory
    {
        public static AlgorithmStrategies Create(AlgorithmsEnum algorithm)
        {
            return algorithm switch
            {
                AlgorithmsEnum.OriginalHarmonySearch =>
                    new AlgorithmStrategies
                    {
                        AdjustmentStrategy = new HarmonySearchOriginalAdjustment(),
                        ExecutionStrategy = new NoExecutionStrategy()
                    },

                AlgorithmsEnum.EquilizerHarmonySearch =>
                    new AlgorithmStrategies
                    {
                        AdjustmentStrategy = new EqualizerAdjustment(),
                        ExecutionStrategy = new NoExecutionStrategy()
                    },

                AlgorithmsEnum.OctavesReductorHarmonySearch =>
                    new AlgorithmStrategies
                    {
                        AdjustmentStrategy = new HarmonySearchOriginalAdjustment(),
                        ExecutionStrategy = new OctavesReductor()
                    },

                AlgorithmsEnum.PotenciometerHarmonySearch =>
                    new AlgorithmStrategies
                    {
                        AdjustmentStrategy = new Potentiometer(),
                        ExecutionStrategy = new NoExecutionStrategy()
                    },

                _ => throw new ArgumentException("Invalid algorithm")
            };
        }
    }
}
