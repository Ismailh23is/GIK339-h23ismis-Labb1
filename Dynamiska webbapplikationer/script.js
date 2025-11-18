
//Uppgift 2


//console.log("Före blocket:");
//console.log("userVar:", userVar);  // Funkar(men blir undefined)
//console.log("userLet:", userLet); // Funkar inte
//console.log("userConst:", userConst); //Funkar inte 



{
    var userVar = "testar var";
    let userLet = "testar let";
    const userConst = "testar const";

    console.log("Inuti blocket:");
    console.log("userVar:", userVar);
    console.log("userLet:", userLet);
    console.log("userConst:", userConst);
}



console.log("Efter blocket:");
console.log("userVar:", userVar);   // var fungerar
//console.log("userLet:", userLet); // Let fungerar inte 
//console.log("userConst:", userConst); // Const fungerar inte



/* 

1. Beskriver hur var, let och const skiljer sig gällande block. 

svar: Jag ser att var inte har blockscope och kan användas både inuti och utanför blocket. 
let och const finns bara i blocket där de deklareras, och const kan inte ändras efter tilldelning.

2. Reflekterar över vad som händer vid olika placering av console.log() (före 
blocket, i blocket, efter blocket). 

svar: Om jag loggar före blocket fungerar "var" men är "undefined",
medan "let" och "const" ger fel. Inuti blocket fungerar alla, 
och efter blocket fungerar bara var.

*/





// Uppgift 3 – Jämförelser och specialvärden

console.log("\nUppgift 3 == och === tester:");
console.log("'3' == 3:", '3' == 3);     // true
console.log("'3' === 3:", '3' === 3);   // false

console.log("NaN === NaN:", NaN === NaN); // false
console.log("null == undefined:", null == undefined); // true
console.log("null === undefined:", null === undefined); // false

console.log("\nTernary operator test:");
let value = undefined;
let result = value ? "truthy" : "falsy";
console.log("undefined är:", result); // falsy



/*

1. Förklarar output för de olika värdena som du testade med == och === och på 
vilket sätt de skiljer sig åt.

svar:
== betyder lika med med typkonvertering. Det jämför värdena och om typerna är olika försöker JavaScript omvandla dem till samma typ innan jämförelse.
=== betyder strikt lika med. Det jämför både värde och typ, och om typen skiljer sig blir resultatet alltid false.

2. Förklarar vad som händer när ett uttryck står för sig självt i exempelvis en 
tenerary operator eller inom parenteserna hos en if-sats. 

svar:   
- När ett uttryck står för sig självt, exempelvis i en ternary operator, utvärderas det som truthy eller falsy.
- undefined är falsy, så uttrycket value ? "truthy" : "falsy" returnerar "falsy".

3. Förklarar vad NaN, undefined och null representerar. 

svar:
- NaN betyder "Not a Number", och är då ett speciellt tal som visar att en beräkning misslyckats.
- undefined betyder att en variabel har deklarerats men inte fått något värde.
- null betyder avsiktligt "inget värde", det används för att visa att variabeln är tom.


*/



console.log("\nUppgift 4")

// Skapat greet som arrowfunktion
const greet = (name) => {
    return "Hej " + name;
};
console.log(greet("Ismail"));

// Anropar funktionen greet 
let greeting = greet("Itachi");
console.log(greeting);  

// global variabel utanför funktionen
let name = "Hussein";  

console.log(greet(name));
console.log("Globala variabeln name:", name); 


/*
1. Beskriver skillnaden mellan de olika sätten att skapa en funktion
(funktionsdeklaration, funktionsuttryck och arrowfunktion), samt varför du valde 
den varianten som du valde. 

Svar: Funktionsdeklaration kan anropas före eller efter deklarationen, 
funktionsuttryck och arrowfunktioner måste deklareras först.
Jag valde arrowfunktion eftersom den är kort och enkel.

2. Reflekterar över vad du behöver tänka på gällande varifrån du kan anropa dina 
funktioner (innan/efter funktionerna har skapats).

svar: Jag måste alltid se till att funktionen är definierad i koden innan jag anropar
den om det är en arrowfunktion eller ett funktionsuttryck. 
För en funktionsdeklaration spelar ordningen ingen roll.

3. Förklararar vad som händer om du ändrar variabeln/parametern name i de olika 
situationerna och hur det påverkar utskrifterna på de olika ställena i koden. 

Svar:Parametern name är lokal för funktionen och påverkar inte den globala variabeln name.
Den globala variabeln kan ändras utan att påverka funktionsparametern.

4.Förklarar skillnaden mellan parameter, variabel och argument. 

Svar: - Parameter: Variabeln som definieras i funktionshuvudet, t.ex. 'name' i greet(name). 
- Argument: Det faktiska värdet som skickas in vid funktionsanrop, t.ex. "Ismail" eller name.
- Variabel: Ett namn som lagrar ett värde,(t.ex. let name = "Hussein") eller lokal i ett block/funktion.

*/
