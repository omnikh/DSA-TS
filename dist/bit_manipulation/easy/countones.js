"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function hammingWeight(n) {
    const binaryString = n.toString();
    let count = 0;
    for (let i = 0; i < binaryString.length; i++) {
        if (binaryString.charAt(i) == '1')
            count++;
    }
    return count;
}
;
let x = 128;
console.log(x.toString());
//# sourceMappingURL=countones.js.map