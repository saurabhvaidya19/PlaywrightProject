// // let ag =  37
// // var fullname= "Saurabh Vaidya"
// // console.log(ag)
// // console.log(fullname)
// // let xyz
// // console.log(xyz)
// // let abc = null
// // console.log(abc)

// // var b:number = 30;


// // Hosting

// // console.log(ci);
// // var ci:number  = 90


// // console.log(ai);
// // let ai:number  = 90 //ReferenceError: Cannot access 'ai' before initialization


// // console.log(bi);
// // const bi:number  = 90

// // import { add } from "./JavaScriptDataType.js";
// // // OR: import * as helpers from "./helpers.js";

// // console.log(add(140, 10));

// // import { multiply } from "./JavaScriptDataType.js";

// // console.log(multiply(10, 20));


// // let clr:string[];
// // clr = [];
 

// //  Primitive Data Types
 
// let name3: string = "Saurabh Vaidya";   // string  //Used for text.
// let name4:string = 'Bandu'              // string //Used for text.
// var age: number = 26;                  // number integer  //Used for numbers, including integers and decimals.
// let price: number = 25.3               // number float  //Used for numbers, including integers and decimals.
// let active: boolean = true;            //boolean  //Used for true or false values.
// let nothg:null = null;                 // null // null means intentionally empty/no value.
// let saur: undefined = undefined;       // undefined // A variable is undefined when it has been declared but hasn't been given a value.
// let pets:string[]=  ['Bandu', 'Gatli', 'Fiona'];  // array // array to store multiple data with same value 
// let data:{id:number, role:string} = {id: 1, role: 'QA'}  //object // Objects can contain multiple values: 
// let id: symbol = Symbol("id");   // Symbol very less used in automation 


// console.log(name3); //Used for text.
// console.log(name4); //Used for text.
// console.log(age); //Used for numbers, including integers and decimals.
// console.log(price); //Used for numbers, including integers and decimals.
// console.log(active); //Used for true or false values.
// console.log(nothg);  // null means intentionally empty/no value.
// console.log(saur); // A variable is undefined when it has been declared but hasn't been given a value.
// console.log(pets); // array to store multiple data 
// console.log(data); // Objects can contain multiple values:
// console.log(id); // to print symbol


// //  Non-Primitive Data Types

// // These data types store collections of values or more complex entities.

// //  Array 
// let color: string[] = ['Saurabh', 'Bandu', 'Fiona', 'Gatli']
// const numb: number[] = [12, 10, 78];


// // void
// // Represents no return value from a function.

// function greet(): void {
//   console.log("Hello");
// }

// //  Tuples
 
// // A tuple stores a fixed number of elements with specific types.
// //  Tuple is used to store multiple type of data


// let person : [string , number] = ["saura", 20];
// console.log(person);

// let tuple = [1, "Bandu", true];
// console.log(tuple);



// //  Enum
// //  Collection of named constant

// enum calar {Red, Yellow, White}

// console.log(calar.Red); //0
// console.log(calar.Yellow); //1
// console.log(calar.White); // 2

// //  Void--> function which does not Returns any value  

// function test(): void{
//   console.log("This function does not return any value");


// }

// test();

// // Any
// //  can hold any type of data.Data type checking is disabled

// let b:any = 10;
// b = "Saura";
// b = "Bandu";
// console.log(b); // Use any sparingly because it removes TypeScript's type safety.

// // unknown type 
// //  is a typesafe counterpart of any. It means you can assign any value to variable type unknown 

// let unkval:unknown = 10;
// console.log("Value of Unknown " + unkval);

// Never
//  to handles error function 




//  Primitive data Types --> number, string, boolean, null, symbol, undefined, bigint 
//  Special Data Types--> any, unknown, void, never 
//  Reference Data Type--> array, enum, tuple, object 



// Hosting 
 

// var a;
// console.log("Value of  a " + a);  //output: undefined

// let o; 
// console.log("Value of b " + o); //output: undefined

// const k;
// console.log("Value of C " + k); //output: undefined


// console.log(f);  // Output: ReferenceError: Cannot access 'f' before initialization
// let f: number = 10;

// console.log(g); // Output: undefined
// var g: number = 10;

// console.log(d)    // Output: ReferenceError: Cannot access 'd' before initialization
// cons = 10;