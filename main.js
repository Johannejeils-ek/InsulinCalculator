const button = document.querySelector("button");
button.addEventListener("click", async () => {

    const carbohydrateValue = document.querySelector(".carbohydrate").value;
    const bloodSugarValue = document.querySelector(".Bloodsugar").value;
    const quickValue = document.querySelector(".hurtig").value;

    console.log(carbohydrateValue)

    const Carbohydrate_ratio = 500/quickValue
    const Insulin_sensitivity = 100/quickValue
    const carbohydrate_dose = carbohydrateValue/Carbohydrate_ratio
    const correction_dose = (bloodSugarValue-7)/Insulin_sensitivity
    const Læg_doserne_sammen = correction_dose+carbohydrate_dose


    const outputDiv = document.getElementById("OutputDiv");

    const output = `
       Samlet insulin der skal tages er ${Læg_doserne_sammen}
    
    Udregning:
    1. Kulhydratratio (500-reglen):
       500/${quickValue}mmol/l. = ${Carbohydrate_ratio} antal gram kulhydrat pr. enhed insulin 
   
    2. Insulinfølsomhed (100-reglen)
       100/${quickValue}mmol/l. = ${Insulin_sensitivity} antal mmol/l, som 1 enhed insulin sænker dit blodsukker med
    
    
    Beregn kulhydratdosis:
    ${carbohydrateValue}g/${Carbohydrate_ratio} = ${carbohydrate_dose}
    
    Beregn korrektionsdosis:
    (${bloodSugarValue}-7)/${Insulin_sensitivity} = ${correction_dose}
    
    Læg doserne sammen: ${carbohydrate_dose}+${correction_dose}=${Læg_doserne_sammen}`;

    outputDiv.textContent = output;

    outputDiv.classList.add("visible");

});


