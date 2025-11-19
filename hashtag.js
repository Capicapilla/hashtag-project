//1º Exercise: Hashtag Generator

const phrase = "aprender javascript es divertido";

const p1 = "aprender";
const p2 = "javascript";
const p3 = "es";
const p4 = "divertido";

let camelCasePhrase = `#${p1.charAt(0).toUpperCase() + p1.slice(1).toLowerCase()}${p2.charAt(0).toUpperCase() + p2.slice(1).toLowerCase()}${p3.charAt(0).toUpperCase() + p3.slice(1).toLowerCase()}${p4.charAt(0).toUpperCase() + p4.slice(1).toLowerCase()}`;

console.log(camelCasePhrase)

/*Write a function that converts a given sentence into a properly formatted CamelCase Hashtag.

Requirements:

The output must begin with a # symbol. : DONE

Each word in the sentence must start with a capital letter.

All words should be concatenated without spaces.

Convert the rest of each word to lowercase.

If the input sentence is empty or contains only spaces, return false.

If the final hashtag is longer than 140 characters, return false. */


const phraseExercise = "aprender javascript es divertido";
    let phraseExerciseHashtag = phraseExercise.split(" ");

    //Extraemos las palabras:
    
    let firstWord = phraseExerciseHashtag[0];
    let secondWord = phraseExerciseHashtag [1];
    let thirdWord = phraseExerciseHashtag [2];
    let fourthWord = phraseExerciseHashtag [3];

    let phraseCamelCase = `${firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase()}${secondWord.charAt(0).toUpperCase() + secondWord.slice(1).toLowerCase()}${thirdWord.charAt(0).toUpperCase() + thirdWord.slice(1).toLowerCase()}${fourthWord.charAt(0).toUpperCase() + fourthWord.slice(1).toLowerCase()}`;

    let hashtagPhrase = "#" + phraseCamelCase;



console.log(phraseExercise);
console.log(phraseCamelCase);
console.log(hashtagPhrase)

