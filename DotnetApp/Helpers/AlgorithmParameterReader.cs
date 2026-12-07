using System;
using System.Collections.Generic;
using System.Text;

namespace Helpers
{
    public static class AlgorithmParameterReader
    {
        public static T Get<T>(object? parameters)
        {
            if (parameters is not T typedParameters)
            {
                throw new InvalidOperationException(
                    $"Expected algorithm parameters of type {typeof(T).Name}");
            }

            return typedParameters;
        }
    }
}
