"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function convert(s, numRows) {
    let colIndex = 1;
    let charIndex = 0;
    let res = "";
    let i = 1;
    while (res.length != s.length) {
        charIndex = i - 1;
        let isZigzagPath = false;
        if (i == numRows && numRows != 1)
            isZigzagPath = true;
        while (charIndex < s.length) {
            res += s.charAt(charIndex);
            if (res.length == s.length)
                break;
            let skipCount = 0;
            if (isZigzagPath) {
                let temp = numRows - i;
                skipCount = (numRows - temp - 1) + (numRows - temp - 2);
            }
            else {
                skipCount = (numRows - i) + (numRows - 1 - i);
            }
            if (skipCount < 1)
                skipCount = 0;
            charIndex += skipCount + 1;
            if (i != 1 && i != numRows) {
                isZigzagPath = !isZigzagPath;
            }
        }
        i++;
    }
    return res;
}
;
console.log(convert("PAYPALISHIRING", 4));
//# sourceMappingURL=ZigzagConversion.js.map