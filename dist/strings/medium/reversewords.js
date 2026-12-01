"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function reverseWords(s) {
    let result = "";
    let l = 0, r = 0;
    let nextWord = "";
    s = s.trim();
    for (let i = 0; i < s.length; i++) {
        if (s.charAt(i) == ' ') {
            if (nextWord.length != 0) {
                result = " " + nextWord + result;
                nextWord = "";
            }
            l++;
            r++;
        }
        else {
            nextWord += s.charAt(r);
            r++;
        }
    }
    return nextWord + result;
}
;
console.log(reverseWords(" "));
//# sourceMappingURL=reversewords.js.map