"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function singleNumber(nums) {
    let res = nums[0];
    for (let i = 1; i < nums.length; i++) {
        res ^= nums[i];
    }
    return res;
}
;
//# sourceMappingURL=OneNumber.js.map