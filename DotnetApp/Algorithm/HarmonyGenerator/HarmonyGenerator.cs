using Algorithm.Algorithms;
using Models.Algorithms;
using Models.DataTransferObjects;
using Models.Enums;
using Models.HSConcepts;

namespace Algorithm.HarmonyGenerator
{
    public class HarmonyGenerator
    {
        private readonly IAlgorithmAdjustmentStrategy _algorithmAdjustment;

        public HarmonyGenerator(IAlgorithmAdjustmentStrategy algorithmAdjustment)
        {
            _algorithmAdjustment = algorithmAdjustment;
        }

        public double[] GenerateNewHarmony(
            HarmonyMemory harmonyMemory,
            HarmonySearchContext context)
        {
            double[] newHarmony =
                new double[context.BaseParameters.Dimensions];

            for (int dimension = 0;
                 dimension < context.BaseParameters.Dimensions;
                 dimension++)
            {
                HarmonyGenerationEnum generationType =
                    HarmonyGenerationSelector.Select(context.BaseParameters);

                IHarmonyGenerationStrategy generationStrategy =
                    HarmonyGenerationFactory.Create(generationType);

                double value = generationStrategy.Generate(
                    dimension,
                    harmonyMemory,
                    context);

                value = _algorithmAdjustment.Adjust(value, context);

                newHarmony[dimension] = value;
            }

            return newHarmony;
        }
    }
}
