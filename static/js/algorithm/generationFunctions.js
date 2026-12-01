class GENERIC_GENERATION_METHODS {
    
    randomGeneration = {
        name: "randomGeneration",
        description: "Generate a random harmony between search range min and max",
        fxn: function(min, max){
            min + (max - min) * Math.random();
        }
    }

    generate(fxnName, params){
        switch(fxnName){
            case "randomGeneration":
                this.randomGeneration.fxn(params);
                break;
        }
    }
}

var SHARED_GenerationMethods = new GENERIC_GENERATION_METHODS();

var SHARED_GenerationMethodsEnum = {
    randomGeneration: "randomGeneration"
}