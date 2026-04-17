//výpis hodnot proměnných
console.log("můj první javasript");

//proměnné
//datové typy umí JS sám rozeznat protože, má dynamický typový systém

let number = 5;  //celé číslo
let floatNumber =5.5; //desetiné číslo
let massage = "Těšíme se na výlet do Dukovan"; //řetězec
let isAdmin = true; //pravdivostní typ

//pole je datová struktura, která umí uložit více hodnot
let fruits = ["mango", "pineapple", "banna", "kiwi" ,"apple"];
let numbers = [1, 2, 3, 5, 6, 7];
let mix = [true, 3.59, "chleba", 1458, "bambus"];

//výpis do konzole
console.log("Number:" + number);
console.log("Float Number:" + floatNumber);
console.log("String:" + massage);
console.log("Bool:" + isAdmin);
console.log("Fruits:" + fruits);
console.log("Numbers:" + numbers);
console.log("Mix:" + mix);

//načtení hodnoty od uživatele
let numberA =Number( prompt("First number?"));
let numberB =Number(prompt("Second number?"));
//výchozí číslo, které načteme od uživatele je řetězec, proto musíme hodnotu konvertovat na číslo
let result= numberA + numberB;
console.log("A + B = " + result);