
  console.log("well done")
  console.warn("pot oare creea mai multe comezi?")

/*3 moduri de a declara variabile var, let, const*/
/* 3 pasi pentru a lucra cu variabilele 1. am declarat variabila my name, am initializat-o si cu = i-am dat valoare*/
var myName= "Olga";
let secondname="Raluca"
const age= 44;
/*Variabila const nu isi schimba valoarea*/
/*ex1*/
{
 var myName= "Olga";   
}
console.log(myName);
/*afiseaza olga*/
/*let sau const daca sunt introduse in acolada nu ofera acelas rezultat*/
/*e recomandat sa se foloseasca let si const, pentru ca var e o variabila globala, care daca e introdusa si in afara si in acolada da rezultate ambele astfel poate creea probleme, const si let sunt mai rigide*/
/*Hoisting JavaScript desi citeste cod si il executa rand dupa rand, el cauta codul scris in mijloc si la linia 1*/
/*2 variabile primitive si obiecte, din care 5 foarte des intalnite boolean=true+false*/
/*boolean*/
let boolean = true;
/*null*/
let n = null;
/*undefined*/
let undf= undefined;
/*number*/
let num = 123;
/*string*/
let str = 'Acesta este un string'
console.log(str);/*afiseaza acesta este un string*/
console.log(typeof(str));/*afiseaza tipul de variabila si anume string*/
/*Obiect=o inglobare a mai multor variabile*/
let person1 = {
    age: 44,
    name: "Olga"
};
let person2 = {
    age: 42,
    name: "Vio"
};
console.log(person1);
/*Array=siruri de date sau caractere*/
const hobbies = ["Reading", "Biking", "Swimming"];
const prices = [12.5, 13.3, 25.7, 30.1];
console.log(hobbies);
console.log(prices);
const biking = hobbies[1];
console.log(biking);
const persons = [person1, person2];
console.log(persons);

const people = [{id: 1, age: 35, email: "person@email.com"},
    {id: 2, age: 25, email: "anotherperson@email.com"}];

    console.log(people);
 /*operatori =*/
 /*declaram o variabila const name = "Mihai" si ii atribuim o valoare Mihai  */
 /*Operatori aritmetici sum+,difference-,division/, multiplication*, ++, --*/
 const sum = 1 + 1; console.log(sum);
 const difference = 2 - 1; console.log(difference);
 const division = 10 / 5; console.log(division);
 const multiplication = 10 * 8; console.log(multiplication);

