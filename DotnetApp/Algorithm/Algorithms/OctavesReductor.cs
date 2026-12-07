using Helpers;
using Models.Algorithms;
using Models.DataTransferObjects;
using Models.HSConcepts;
using System;
using System.Collections.Generic;
using System.Text;

namespace Algorithm.Algorithms
{
    public class OctavesReductor : IAlgorithmExecutionStrategy
    {
        private readonly List<SearchOctave> _octaves = new();
        private bool _initialized = false;

        public void Execute(
            HarmonyMemory harmonyMemory,
            HarmonySearchContext context)
        {
            var parameters =
                AlgorithmParameterReader.Get<OctavesReductorParameters>(
                    context.AlgorithmParameters);

            if (!_initialized)
            {
                InitializeOctaves(context.BaseParameters, parameters);
                _initialized = true;
            }

            if (context.CurrentIteration < parameters.PruneStartIteration)
                return;

            if (context.CurrentIteration % parameters.PruneFrequency != 0)
                return;

            double currentMin =
                harmonyMemory.HarmonyMemoryValues
                    .SelectMany(h => h)
                    .Min();

            double currentMax =
                harmonyMemory.HarmonyMemoryValues
                    .SelectMany(h => h)
                    .Max();

            foreach (var octave in _octaves)
            {
                bool overlaps =
                    octave.End >= currentMin &&
                    octave.Start <= currentMax;

                octave.IsActive = overlaps;
            }

            var activeOctaves =
                _octaves.Where(o => o.IsActive).ToList();

            if (!activeOctaves.Any())
                return;

            context.ActiveSearchRangeMin =
                activeOctaves.Min(o => o.Start);

            context.ActiveSearchRangeMax =
                activeOctaves.Max(o => o.End);
        }

        private void InitializeOctaves(
            HarmonySearchParameters baseParameters,
            OctavesReductorParameters parameters)
        {
            _octaves.Clear();

            double octaveSize =
                (baseParameters.SearchRangeMax -
                 baseParameters.SearchRangeMin)
                / parameters.NumberOfOctaves;

            for (int i = 0; i < parameters.NumberOfOctaves; i++)
            {
                double start =
                    baseParameters.SearchRangeMin + i * octaveSize;

                double end = start + octaveSize;

                _octaves.Add(new SearchOctave
                {
                    Start = start,
                    End = end
                });
            }
        }
    }
}
