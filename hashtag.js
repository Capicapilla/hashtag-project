//1º Exercise: Hashtag Generator

const phrase = "aprender javascript es divertido";

const p1 = "aprender";
const p2 = "javascript";
const p3 = "es";
const p4 = "divertido";

let camelCasePhrase = `#${p1.charAt(0).toUpperCase() + p1.slice(1).toLowerCase()}${p2.charAt(0).toUpperCase() + p2.slice(1).toLowerCase()}${p3.charAt(0).toUpperCase() + p3.slice(1).toLowerCase()}${p4.charAt(0).toUpperCase() + p4.slice(1).toLowerCase()}`;

console.log(camelCasePhrase)