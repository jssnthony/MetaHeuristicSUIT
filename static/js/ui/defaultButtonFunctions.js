var harmonyMemorySizeDefaultButton = document.getElementById("default-value-hms");

harmonyMemorySizeDefaultButton.addEventListener("click", function() {
    var defaultValue = harmonyMemorySizeDefaultButton.getAttribute("data-value");
    document.getElementById(attributesFormElement_harmonyMemorySize).value = defaultValue;
    updateHarmonyMemorySize(defaultValue);
});