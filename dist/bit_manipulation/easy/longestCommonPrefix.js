"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function longestCommonPrefix(strs) {
    let nextCommon = strs[0];
    for (let i = 1; i < strs.length; i++) {
        let j = 0;
        let currCommon = "";
        while (j < strs[i].length && j < nextCommon.length) {
            if (j == 0 && nextCommon[j] != strs[i][j])
                return "";
            if (nextCommon[j] == strs[i][j]) {
                currCommon += strs[i][j];
                j++;
            }
            else {
                break;
            }
        }
        nextCommon = currCommon;
    }
    return nextCommon;
}
;
console.log(longestCommonPrefix(["flower", "flow", "flying"]));
//# sourceMappingURL=longestCommonPrefix.js.map