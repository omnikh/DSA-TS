"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isPalindrome(s) {
    let snew = s.toLowerCase().split('')
        .filter((char) => { return (char <= 'z' && char >= 'a') || (char >= '0' && char <= '9'); })
        .join("");
    let j = snew.length - 1;
    let i = 0;
    while (i < j) {
        if (!(snew.charAt(i) === snew.charAt(j))) {
            return false;
        }
        else {
            i++;
            j--;
        }
        ;
    }
    return true;
}
;
console.log(isPalindrome("A man, a plan, a canal: Panama"));
//# sourceMappingURL=IsPalindrome.js.map