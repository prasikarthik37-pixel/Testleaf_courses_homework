function newPalindrome(intnumber) {
    let isPalindrome = true;
    for(let i=0;i<intnumber.length/2;i++) {
        if(intnumber[i]!==intnumber[intnumber.length-1-i]) {
            isPalindrome=false;
            break;
        }
    }
    if(isPalindrome) {
        console.log(intnumber + " is a palindrome.");
    } else {
        console.log(intnumber + " is not a palindrome.");
    }
    // return isPalindrome;
}
function palindromeFunction(intnumber) {
    let temp = intnumber;
    let reverse = 0;
    for (let number = intnumber;number > 0;number = Math.floor(number / 10)) {
        const digit = number % 10;
        // console.log("Before Reverse:","Digit: ",digit," Reverse: ",reverse,"Number", number);
        reverse = reverse * 10 + digit;
        // console.log("After Reverse:","Digit: ",digit," Reverse: ",reverse,"Number", number);
    }

    if (temp === reverse) {
        console.log(temp + " is a palindrome.");
    } else {
        console.log(temp + " is not a palindrome.");
    }

}

palindromeFunction(381);
palindromeFunction(1331);
palindromeFunction(121);
palindromeFunction(-121);
palindromeFunction(10);