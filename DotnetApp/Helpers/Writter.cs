using System;
using System.Collections.Generic;
using System.Text;

namespace Helpers
{
    public static class Writter
    {

        public static List<string> WriteResultsToCsv(string benchmarkFunction, List<double> results)
        {
            var csvLines = new List<string>
            {
                benchmarkFunction + "-----------------------------"
            };
            foreach (var result in results)
            {
                var line = result.ToString();
                csvLines.Add(line);
            }
            return csvLines;
        }

        public static void SubmitChangesToFile(string filePath, List<string> results) {
            System.IO.File.WriteAllLines(filePath, results);
        }
    }
}
