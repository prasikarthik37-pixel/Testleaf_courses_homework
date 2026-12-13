function lengthofwords(s) {
    let words = s.split(" ");
    return words[words.length - 1].length;
}
console.log(lengthofwords("Hello World"));
console.log(lengthofwords("fly me to the moon"));
