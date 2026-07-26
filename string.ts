//  string  is non premetive data type

let city:string = "Pune";

console.log(" ------------ Length  ------------")

console.log(city.length); // to find length

console.log("################# Upper Case ###############")


console.log(city.toUpperCase()); // Convert string into uppercase

console.log("################# Lower Case ###############")

console.log(city.toLowerCase()); // convert string into lower case


console.log("############# CharAt ###############")

let nation:string = "I love india";


console.log(nation.charAt(11)); // to find character at the specific position to find index


console.log("############# Index Of ###############")


console.log(nation.indexOf('d')); // To find the index of specific character

console.log("############# Includes ###############")

console.log(nation.includes("india" || "India")); // to find the word which is present or not  it is case sensative

console.log("############# Start With ###############")

let job:string = "Industryarea";

console.log(job.startsWith("Industry")); //  to find thats start with char & alawys in boolean 


console.log(" ------------ Ends with  ------------")

console.log(job.endsWith("area")); // to find thats ends with & alawys in boolean 


console.log(" ------------ Replace  ------------")


let newtext:string = "Hello World"

console.log(newtext.replace("World", "Saurabh")); // To replace the string with new element used to replece 
console.log(newtext.replace("Hello","Good Day")); // also  replace first word


console.log(" ------------ Replace All  ------------")

let newtext1:string = "Hello World World"

console.log(newtext1.replaceAll("World", "Saurabh")); // is replace all releted word by different word

console.log(" ------------ Sub string  ------------")
 
let sub:string = "JavaScript";  // its validates by lengthwise

console.log(sub.substring(0,4)); //length-1 & its breaks substring

console.log("----------- Trim ------------")

let citi:string = "       Pune    ";

console.log(citi.trim()); //only trim white spaces
console.log(citi.trimStart()); //only trim white spaces from starting
console.log(citi.trimEnd()); //only trim white spaces from starting
console.log(citi.length); // give length count

